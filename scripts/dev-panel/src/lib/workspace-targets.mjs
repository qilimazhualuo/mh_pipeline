import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { spawnSync } from 'node:child_process'

const DEFAULT_DIR_SCOPES = ['apps', 'server']

export const normalizeLocation = (locationPath) => locationPath.replace(/\\/g, '/')

export const matchesDirScope = (locationPath, scopeName) => {
    const normalizedLocation = normalizeLocation(locationPath)
    const scopePrefix = normalizeLocation(scopeName).replace(/\/+$/, '')
    return (
        normalizedLocation === scopePrefix
        || normalizedLocation.startsWith(`${scopePrefix}/`)
    )
}

const inferKind = (locationPath) => {
    const normalizedPath = normalizeLocation(locationPath)
    if (normalizedPath.startsWith('server/')) return 'server'
    if (normalizedPath.startsWith('apps/')) return 'app'
    if (normalizedPath.startsWith('packages/')) return 'package'
    if (normalizedPath.startsWith('plugins/')) return 'plugin'
    return 'workspace'
}

/** Yarn 1：`workspaces info` 输出 { 包名: { location, ... } }，不含根目录 */
export const listYarnWorkspaces = (monorepoRoot) => {
    const isWindows = process.platform === 'win32'
    const listResult = spawnSync(
        isWindows ? 'cmd.exe' : 'yarn',
        isWindows
            ? ['/d', '/c', 'yarn --silent workspaces info']
            : ['--silent', 'workspaces', 'info'],
        {
            cwd: monorepoRoot,
            encoding: 'utf-8',
            shell: false,
            windowsHide: true,
        },
    )
    if (listResult.status !== 0) {
        const errorText = (listResult.stderr || listResult.stdout || '').trim()
        throw new Error(
            `yarn workspaces info 失败 (exit=${listResult.status ?? 1})${errorText ? `: ${errorText}` : ''}`,
        )
    }

    const outputText = listResult.stdout || ''
    const jsonStart = outputText.indexOf('{')
    const jsonEnd = outputText.lastIndexOf('}')
    if (jsonStart < 0 || jsonEnd < jsonStart) return []

    let workspaceMap
    try {
        workspaceMap = JSON.parse(outputText.slice(jsonStart, jsonEnd + 1))
    } catch {
        return []
    }
    return Object.entries(workspaceMap)
        .filter(([, workspaceInfo]) => workspaceInfo?.location && workspaceInfo.location !== '.')
        .map(([name, workspaceInfo]) => ({
            name,
            location: workspaceInfo.location,
        }))
}

/**
 * 扫描 yarn workspaces。
 * @param {string} monorepoRoot
 * @param {string[] | { dirScopes?: string[], scriptName?: string, packageNames?: string[] }} [optionsOrScopes]
 */
export const scanWorkspaceTargets = (monorepoRoot, optionsOrScopes = DEFAULT_DIR_SCOPES) => {
    const options = Array.isArray(optionsOrScopes)
        ? { dirScopes: optionsOrScopes, scriptName: 'dev', packageNames: [] }
        : {
            dirScopes: optionsOrScopes.dirScopes ?? DEFAULT_DIR_SCOPES,
            scriptName: optionsOrScopes.scriptName ?? 'dev',
            packageNames: optionsOrScopes.packageNames ?? [],
        }
    const { dirScopes, scriptName, packageNames } = options
    const workspaceList = listYarnWorkspaces(monorepoRoot)
    const workspaceByName = new Map(workspaceList.map((workspace) => [workspace.name, workspace]))

    const pushTarget = (targets, seenNames, workspace) => {
        if (!workspace?.name || seenNames.has(workspace.name)) return
        const packageJsonPath = resolve(monorepoRoot, workspace.location, 'package.json')
        if (!existsSync(packageJsonPath)) return

        let packageJson
        try {
            packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf-8'))
        } catch {
            return
        }
        if (!packageJson?.scripts?.[scriptName]) return

        const locationPath = normalizeLocation(workspace.location)
        seenNames.add(workspace.name)
        targets.push({
            kind: inferKind(locationPath),
            packageName: workspace.name,
            label: locationPath,
            workspaceName: workspace.name,
            locationPath,
            cwd: monorepoRoot,
        })
    }

    const targets = []
    const seenNames = new Set()

    const effectiveScopes = dirScopes.length || packageNames.length
        ? dirScopes
        : DEFAULT_DIR_SCOPES

    for (const workspace of workspaceList) {
        if (normalizeLocation(workspace.location).includes('/internal/')) continue
        if (!effectiveScopes.some((scopeName) => matchesDirScope(workspace.location, scopeName))) {
            continue
        }
        pushTarget(targets, seenNames, workspace)
    }

    for (const packageName of packageNames) {
        const workspace = workspaceByName.get(packageName)
        if (!workspace) {
            throw new Error(`workspace not found: ${packageName}`)
        }
        const packageJsonPath = resolve(monorepoRoot, workspace.location, 'package.json')
        const packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf-8'))
        if (!packageJson?.scripts?.[scriptName]) {
            throw new Error(`${packageName} has no "${scriptName}" script`)
        }
        pushTarget(targets, seenNames, workspace)
    }

    return targets.sort((left, right) => left.label.localeCompare(right.label))
}
