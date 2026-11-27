import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, resolve } from "node:path";
import { normalizeVueDistExportName } from "./patchChunkExports.js";
import { parseChunkKeyFromSharedUrl } from "./sharedBuildManifest.js";

export const SHARED_SURFACE_VIRTUAL_ID = "virtual:shared-chunks-consumer-surface";
export const SHARED_SURFACE_RESOLVED_ID = "\x00virtual:shared-chunks-consumer-surface";
export const SHARED_SURFACE_ENTRY_NAME = "shared-chunks-surface";

/**
 * 需要整包 star-import 保活的库（侧效 / 命名空间用法）。
 * 其余公共包按各应用实际 named/default import 动态保活。
 */
const FULL_REEXPORT_PACKAGES = new Set([
    "pinia"
]);

/** chunk 相对路径别名 → 真实 package name（defaultResolveChunkName 会把 @ 与 / 压成 -） */
const CHUNK_KEY_ALIASES = {
    "chart-js": "chart.js",
    "primevue-themes": "@primevue/themes",
    "vueuse-core": "@vueuse/core"
};

export const DEFAULT_VUE_COMPILER_EXPORTS = [
    "createElementVNode",
    "createElementBlock",
    "createVNode",
    "createBlock",
    "createCommentVNode",
    "createTextVNode",
    "createStaticVNode",
    "openBlock",
    "defineComponent",
    "resolveComponent",
    "resolveDynamicComponent",
    "renderList",
    "renderSlot",
    "withCtx",
    "withDirectives",
    "withModifiers",
    "toDisplayString",
    "normalizeClass",
    "normalizeStyle",
    "normalizeProps",
    "guardReactiveProps",
    "mergeProps",
    "unref",
    "isRef",
    "toRef",
    "toRefs",
    "ref",
    "computed",
    "watch",
    "watchEffect",
    "onMounted",
    "onBeforeMount",
    "onUnmounted",
    "onBeforeUnmount",
    "onUpdated",
    "onBeforeUpdate",
    "Fragment",
    "Teleport",
    "Suspense",
    "KeepAlive",
    "cloneVNode",
    "isVNode",
    "getCurrentInstance",
    "inject",
    "provide",
    "nextTick",
    "h",
    "createApp",
    "shallowRef",
    "shallowReactive",
    "reactive",
    "isReactive",
    "markRaw",
    "toRaw",
    "effectScope",
    "onScopeDispose",
    "getCurrentScope",
    "useId"
];

const DEFAULT_VUE_ROUTER_EXPORTS = [
    "RouterView",
    "RouterLink",
    "useRoute",
    "useRouter",
    "createRouter",
    "createWebHashHistory",
    "createWebHistory",
    "createMemoryHistory"
];

const SOURCE_FILE_PATTERN = /\.(vue|[cm]?[jt]sx?)$/;
const SKIP_DIR_NAMES = new Set(["node_modules", "dist", ".git"]);

const parseEnvConsumerApps = (envMap) => {
    const consumerAppsText = envMap.CONSUMER_APPS ?? "";
    return consumerAppsText.split(",").map((appName) => appName.trim()).filter(Boolean);
};

export const resolveConsumerRoots = (producerRoot, options, envConsumerApps = []) => {
    if (options.consumerRoots?.length) {
        return options.consumerRoots.map((consumerRoot) => resolve(producerRoot, consumerRoot)).filter((consumerRoot) => existsSync(consumerRoot));
    }
    const appsParentDir = resolve(producerRoot, "..");
    const producerAppName = basename(producerRoot);
    const configuredAppNames = options.consumerApps ?? envConsumerApps;
    if (configuredAppNames.length > 0) {
        return configuredAppNames.map((appName) => resolve(appsParentDir, appName)).filter((consumerRoot) => existsSync(consumerRoot));
    }
    if (!existsSync(appsParentDir)) {
        return [];
    }
    return readdirSync(appsParentDir).filter((entryName) => {
        if (entryName === producerAppName) {
            return false;
        }
        const entryPath = resolve(appsParentDir, entryName);
        return existsSync(resolve(entryPath, "package.json"));
    }).map((entryName) => resolve(appsParentDir, entryName));
};

const collectSourceFiles = (scanRoot) => {
    const sourceFiles = [];
    const walkDirectory = (currentDir) => {
        if (!existsSync(currentDir)) {
            return;
        }
        for (const entryName of readdirSync(currentDir)) {
            const entryPath = resolve(currentDir, entryName);
            const entryStat = statSync(entryPath);
            if (entryStat.isDirectory()) {
                if (SKIP_DIR_NAMES.has(entryName)) {
                    continue;
                }
                walkDirectory(entryPath);
                continue;
            }
            if (SOURCE_FILE_PATTERN.test(entryName)) {
                sourceFiles.push(entryPath);
            }
        }
    };
    walkDirectory(resolve(scanRoot, "src"));
    return sourceFiles;
};

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const parseNamedImportClause = (importClause) => {
    return importClause.split(",").map((part) => {
        const trimmed = part.trim();
        if (!trimmed || trimmed.startsWith("type ")) {
            return null;
        }
        const aliasMatch = trimmed.match(/^([\w$]+)\s+as\s+([\w$]+)$/);
        if (aliasMatch) {
            return aliasMatch[1];
        }
        return trimmed;
    }).filter((exportName) => Boolean(exportName));
};

const parseNamedImportsFromPackage = (code, packageName) => {
    const exportNames = new Set;
    const importPattern = new RegExp(`import\\s+(?!type\\s)\\{([^}]+)\\}\\s*from\\s*['"]${escapeRegExp(packageName)}['"]`, "g");
    for (const match of code.matchAll(importPattern)) {
        for (const exportName of parseNamedImportClause(match[1])) {
            exportNames.add(exportName);
        }
    }
    return exportNames;
};

/** 解析深路径 import：import X from 'primevue/button' / import 'shared/styles/main.css' */
const parseDeepSpecifierImports = (code, packageName) => {
    const specifiers = new Set;
    const pattern = new RegExp(`import\\s+(?:(?:[\\w$*{}\\s,]+)\\s+from\\s+)?['"](${escapeRegExp(packageName)}(?:\\/[^'"]*)?)['"]`, "g");
    for (const match of code.matchAll(pattern)) {
        specifiers.add(match[1]);
    }
    return specifiers;
};

const kebabToPascalCase = (kebabName) => kebabName.split("-").map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1)).join("");

const normalizeAntdvComponentExportName = (exportName) => {
    if (exportName.endsWith("_default")) {
        return kebabToPascalCase(exportName.replace(/_default$/, ""));
    }
    if (/^[A-Z]/.test(exportName)) {
        return exportName;
    }
    return null;
};

const appendAntdvExportsFromDist = (antdvExportNames, distSharedImports) => {
    for (const [chunkKey, exportNames] of distSharedImports) {
        const relativeKey = chunkKey.replace(/^shared\//, "");
        if (!relativeKey.startsWith("antdv/")) {
            continue;
        }
        const segment = relativeKey.replace("antdv/", "");
        if (segment !== "core") {
            antdvExportNames.add(kebabToPascalCase(segment));
        }
        for (const exportName of exportNames) {
            const normalizedName = normalizeAntdvComponentExportName(exportName);
            if (normalizedName) {
                antdvExportNames.add(normalizedName);
            }
        }
    }
};

const sanitizeAntdvExportNames = (exportNames) => {
    const sanitizedNames = new Set;
    for (const exportName of exportNames) {
        const normalizedName = normalizeAntdvComponentExportName(exportName);
        if (normalizedName) {
            sanitizedNames.add(normalizedName);
        }
    }
    return sanitizedNames;
};

const parseAntdvTemplateComponents = (vueCode) => {
    const componentNames = new Set;
    const templateMatch = vueCode.match(/<template[\s\S]*?<\/template>/i);
    if (!templateMatch) {
        return componentNames;
    }
    const antdvTagPattern = /<a-([a-z][a-z0-9-]*)/gi;
    for (const match of templateMatch[0].matchAll(antdvTagPattern)) {
        componentNames.add(kebabToPascalCase(match[1]));
    }
    return componentNames;
};

const parseAntdvTypeReferences = (code) => {
    const componentNames = new Set;
    const typeRefPattern = /import\('antdv-next'\)\['(\w+)'\]/g;
    for (const match of code.matchAll(typeRefPattern)) {
        componentNames.add(match[1]);
    }
    return componentNames;
};

/** 从 rules 取出当前要共享的全部包名 */
export const listSharedPackageNamesFromRules = (rules) => {
    const packageNames = new Set;
    for (const rule of rules ?? []) {
        if (rule?.packageName) {
            packageNames.add(rule.packageName);
        }
    }
    if ([...packageNames].some((name) => name === "vue" || name.startsWith("@vue/"))) {
        packageNames.add("vue");
    }
    return [...packageNames].sort();
};

const toPackageSlug = (packageName) => packageName.replace(/^@/, "").replace(/\//g, "-");

/**
 * shared/vue → vue
 * shared/primevue/button → primevue
 * shared/shared/theme → shared
 * shared/chart-js → chart.js
 */
export const resolvePackageFromChunkKey = (chunkKey, rules = []) => {
    const relativeKey = String(chunkKey || "").replace(/^shared\//, "");
    if (!relativeKey) {
        return null;
    }
    if (CHUNK_KEY_ALIASES[relativeKey]) {
        return CHUNK_KEY_ALIASES[relativeKey];
    }
    const firstSegment = relativeKey.split("/")[0];
    if (CHUNK_KEY_ALIASES[firstSegment]) {
        return CHUNK_KEY_ALIASES[firstSegment];
    }

    const packageNames = listSharedPackageNamesFromRules(rules);
    for (const packageName of packageNames) {
        const slug = toPackageSlug(packageName);
        if (relativeKey === packageName || relativeKey === slug) {
            return packageName;
        }
        if (relativeKey.startsWith(`${packageName}/`) || relativeKey.startsWith(`${slug}/`)) {
            return packageName;
        }
    }

    if (packageNames.includes(firstSegment)) {
        return firstSegment;
    }
    return null;
};

export const scanConsumerSourceExports = (consumerRoots, sharedPackageNames = []) => {
    const exportsByPackage = new Map;
    const deepSpecifiersByPackage = new Map;
    const addExportName = (packageName, exportName) => {
        if (!exportsByPackage.has(packageName)) {
            exportsByPackage.set(packageName, new Set);
        }
        exportsByPackage.get(packageName)?.add(exportName);
    };
    const addDeepSpecifier = (packageName, specifier) => {
        if (!deepSpecifiersByPackage.has(packageName)) {
            deepSpecifiersByPackage.set(packageName, new Set);
        }
        deepSpecifiersByPackage.get(packageName)?.add(specifier);
    };

    const packageNames = sharedPackageNames.length > 0
        ? sharedPackageNames
        : ["vue", "vue-router", "pinia", "shared", "primevue", "@primevue/themes", "chart.js", "vue-chartjs", "@vueuse/core", "antdv-next"];

    for (const consumerRoot of consumerRoots) {
        for (const sourceFile of collectSourceFiles(consumerRoot)) {
            const sourceCode = readFileSync(sourceFile, "utf-8");
            for (const packageName of packageNames) {
                for (const exportName of parseNamedImportsFromPackage(sourceCode, packageName)) {
                    addExportName(packageName, exportName);
                }
                for (const specifier of parseDeepSpecifierImports(sourceCode, packageName)) {
                    addDeepSpecifier(packageName, specifier);
                }
            }
            if (packageNames.includes("antdv-next")) {
                for (const exportName of parseNamedImportsFromPackage(sourceCode, "antdv-next")) {
                    addExportName("antdv-next", exportName);
                }
                if (sourceFile.endsWith(".vue")) {
                    for (const exportName of parseAntdvTemplateComponents(sourceCode)) {
                        addExportName("antdv-next", exportName);
                    }
                }
                if (sourceFile.endsWith(".d.ts")) {
                    for (const exportName of parseAntdvTypeReferences(sourceCode)) {
                        addExportName("antdv-next", exportName);
                    }
                }
            }
        }
    }
    return { exportsByPackage, deepSpecifiersByPackage };
};

const collectDistAssetFiles = (distDir) => {
    const assetFiles = [];
    const walkDirectory = (currentDir) => {
        if (!existsSync(currentDir)) {
            return;
        }
        for (const entryName of readdirSync(currentDir)) {
            const entryPath = resolve(currentDir, entryName);
            const entryStat = statSync(entryPath);
            if (entryStat.isDirectory()) {
                walkDirectory(entryPath);
                continue;
            }
            if (entryName.endsWith(".js")) {
                assetFiles.push(entryPath);
            }
        }
    };
    walkDirectory(distDir);
    return assetFiles;
};

export const scanConsumerDistSharedImports = (consumerRoots) => {
    const exportsByChunk = new Map;
    const sharedImportPattern = /import\s*\{([^}]+)\}\s*from\s*["'](\/shared[^"']+)["']/g;
    const addExportName = (chunkKey, exportName) => {
        if (!exportsByChunk.has(chunkKey)) {
            exportsByChunk.set(chunkKey, new Set);
        }
        exportsByChunk.get(chunkKey)?.add(exportName);
    };
    for (const consumerRoot of consumerRoots) {
        const distDir = resolve(consumerRoot, "dist");
        for (const assetFile of collectDistAssetFiles(distDir)) {
            const assetCode = readFileSync(assetFile, "utf-8");
            for (const match of assetCode.matchAll(sharedImportPattern)) {
                const chunkKey = parseChunkKeyFromSharedUrl(match[2]) ?? `shared/${match[2].replace(/^\/shared(?:-[a-f0-9]{8})?\//i, "").replace(/\.js$/, "")}`;
                for (const exportName of parseNamedImportClause(match[1])) {
                    addExportName(chunkKey, exportName);
                }
            }
        }
    }
    return exportsByChunk;
};

const collectExplicitPackageExports = (rules, scanRoots, distScanRoots) => {
    const exportsByPackage = new Map;
    const deepSpecifiersByPackage = new Map;
    const sharedPackageNames = listSharedPackageNamesFromRules(rules);
    const addExportName = (packageName, exportName) => {
        if (!exportsByPackage.has(packageName)) {
            exportsByPackage.set(packageName, new Set);
        }
        exportsByPackage.get(packageName)?.add(exportName);
    };
    const mergeDeepSpecifiers = (packageName, specifiers) => {
        if (!deepSpecifiersByPackage.has(packageName)) {
            deepSpecifiersByPackage.set(packageName, new Set);
        }
        for (const specifier of specifiers) {
            deepSpecifiersByPackage.get(packageName)?.add(specifier);
        }
    };

    if (isPackageInRules("vue", rules)) {
        for (const exportName of DEFAULT_VUE_COMPILER_EXPORTS) {
            addExportName("vue", exportName);
        }
    }
    if (isPackageInRules("vue-router", rules)) {
        for (const exportName of DEFAULT_VUE_ROUTER_EXPORTS) {
            addExportName("vue-router", exportName);
        }
    }

    const scanned = scanConsumerSourceExports(scanRoots, sharedPackageNames);
    for (const [packageName, exportNames] of scanned.exportsByPackage) {
        if (!isPackageInRules(packageName, rules)) {
            continue;
        }
        for (const exportName of exportNames) {
            addExportName(packageName, exportName);
        }
    }
    for (const [packageName, specifiers] of scanned.deepSpecifiersByPackage) {
        if (!isPackageInRules(packageName, rules)) {
            continue;
        }
        mergeDeepSpecifiers(packageName, specifiers);
    }

    const distSharedImports = scanConsumerDistSharedImports(distScanRoots);
    for (const [chunkKey, exportNames] of distSharedImports) {
        const packageName = resolvePackageFromChunkKey(chunkKey, rules);
        if (!packageName || !isPackageInRules(packageName, rules)) {
            continue;
        }
        for (const exportName of exportNames) {
            const normalizedExportName = packageName === "vue" ? normalizeVueDistExportName(exportName) : exportName;
            addExportName(packageName, normalizedExportName);
        }
    }

    return { exportsByPackage, deepSpecifiersByPackage };
};

const appendExplicitPackagePreservation = (importLines, preservedBindings, packageName, exportNames) => {
    if (exportNames.size === 0) {
        return;
    }
    const sortedExports = [...exportNames].sort();
    importLines.push(`import { ${sortedExports.join(", ")} } from ${JSON.stringify(packageName)};`);
    preservedBindings.push(...sortedExports);
};

const appendDeepSpecifierPreservation = (importLines, packageName, specifiers) => {
    const sortedSpecifiers = [...specifiers].sort();
    for (const specifier of sortedSpecifiers) {
        // 深路径 / 样式：副作用 import，保证打进对应碎小 shared chunk
        if (specifier === packageName) {
            continue;
        }
        importLines.push(`import ${JSON.stringify(specifier)};`);
    }
};

const isPackageInRules = (packageName, rules) => {
    if (packageName === "vue") {
        return rules.some((rule) => rule.packageName === "vue" || rule.packageName.startsWith("@vue/"));
    }
    return rules.some((rule) => rule.packageName === packageName);
};

const resolveFullReexportPackages = (rules) => {
    return [...FULL_REEXPORT_PACKAGES].filter((packageName) => isPackageInRules(packageName, rules));
};

export const generateConsumerSurfaceModule = (rules, scanRoots, distScanRoots = scanRoots) => {
    const importLines = [
        "/** Generated by vite-plugin-shared-chunks: keep consumer-required shared exports in producer build. */"
    ];
    const preservedBindings = [];
    const sharedPackageNames = listSharedPackageNamesFromRules(rules);

    // 整包保活（如 pinia）
    for (const packageName of resolveFullReexportPackages(rules)) {
        const bindingName = `__shared_${packageName.replace(/[^\w]/g, "_")}`;
        importLines.push(`import * as ${bindingName} from ${JSON.stringify(packageName)};`);
        preservedBindings.push(bindingName);
    }

    const { exportsByPackage, deepSpecifiersByPackage } = collectExplicitPackageExports(rules, scanRoots, distScanRoots);

    // antdv 额外扫描（可选，当前项目通常无）
    if (isPackageInRules("antdv-next", rules)) {
        const antdvExportNames = new Set(exportsByPackage.get("antdv-next") ?? []);
        const sourceAntdvExports = scanConsumerSourceExports(scanRoots, ["antdv-next"]).exportsByPackage.get("antdv-next");
        if (sourceAntdvExports) {
            for (const exportName of sourceAntdvExports) {
                antdvExportNames.add(exportName);
            }
        }
        const distSharedImports = scanConsumerDistSharedImports(distScanRoots);
        appendAntdvExportsFromDist(antdvExportNames, distSharedImports);
        if (antdvExportNames.size > 0) {
            exportsByPackage.set("antdv-next", sanitizeAntdvExportNames(antdvExportNames));
        }
    }

    // 所有公共包：named export 保活
    for (const packageName of sharedPackageNames) {
        if (FULL_REEXPORT_PACKAGES.has(packageName)) {
            // 已 star-import，避免重复
            continue;
        }
        appendExplicitPackagePreservation(
            importLines,
            preservedBindings,
            packageName,
            exportsByPackage.get(packageName) ?? new Set
        );
        appendDeepSpecifierPreservation(
            importLines,
            packageName,
            deepSpecifiersByPackage.get(packageName) ?? new Set
        );
    }

    if (preservedBindings.length > 0) {
        importLines.push(`globalThis.__SHARED_CHUNK_SURFACE__ = { ${preservedBindings.join(", ")} };`);
    }
    return `${importLines.join(`
`)}
`;
};

export const loadConsumerAppsFromEnv = (envMap) => parseEnvConsumerApps(envMap);
