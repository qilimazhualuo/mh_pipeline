/**
 * yarn dev —— pi-tui 开发面板（yarn workspace 进程管理 + 可复制日志）
 * 用法：
 *   yarn dev            打开面板（默认扫 apps + server 里有 dev 脚本的包）
 *   yarn dev --auto     打开面板并立即按勾选并行启动
 *   yarn dev --no-alt   主缓冲模式（无鼠标拖选复制）
 *   yarn dev --list     只列目标（非 TTY 时也自动走这条）
 *   yarn dev packages   扫 packages（有 build 的话请改 --script）
 *   yarn dev --names main,sub-app
 *   yarn dev apps server --script dev
 * 交互：
 *   ↑↓ 选服务，Space 勾选，Enter 并行启动全部勾选，
 *   Del/Backspace 停当前，Ctrl+R 重启，Ctrl+L 清空日志，
 *   Ctrl+S 保存勾选，Tab 切换 当前/全局 日志，
 *   鼠标拖选日志自动复制；Ctrl+Y 复制当前范围全部日志，
 *   滚轮/PgUp/PgDn 滚日志，Ctrl+C / q 停全部并退出。
 * 勾选集合记在 monorepo 根目录 .dev-selection.json。
 */
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import {
    Container,
    HStack,
    Key,
    ProcessTerminal,
    ScrollView,
    Text,
    TuiAltScreen,
    TuiMainScreen,
    VStack,
    matchesKey,
} from '@earendil-works/pi-tui'

import { copyTextToClipboard, createCopySelectionHandler } from './lib/clipboard.mjs'
import {
    FooterBar,
    HeaderBar,
    LogTitlePanel,
    RuleBar,
    formatLogEntries,
} from './lib/log-view.mjs'
import { createRuntime } from './lib/runtime.mjs'
import { ServiceListPanel, ServiceTitlePanel } from './lib/service-list.mjs'
import { paint, scrollbarStyles, theme } from './lib/theme.mjs'
import { scanWorkspaceTargets } from './lib/workspace-targets.mjs'

/** scripts/dev-panel/src → monorepo root */
const monorepoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../../..')
const SELECTION_FILE_PATH = resolve(monorepoRoot, '.dev-selection.json')
const EXIT_AFTER_SHUTDOWN_MS = 1200

const parseArgs = (argv) => {
    const dirScopes = []
    const packageNames = []
    let scriptName = 'dev'
    const flags = new Set()

    for (let argIndex = 0; argIndex < argv.length; argIndex += 1) {
        const argText = argv[argIndex]

        if (argText === '--script') {
            scriptName = argv[argIndex + 1] || 'dev'
            argIndex += 1
            continue
        }
        if (argText.startsWith('--script=')) {
            scriptName = argText.slice('--script='.length) || 'dev'
            continue
        }
        if (argText === '--names') {
            const nameList = argv[argIndex + 1] || ''
            packageNames.push(...nameList.split(',').map((name) => name.trim()).filter(Boolean))
            argIndex += 1
            continue
        }
        if (argText.startsWith('--names=')) {
            packageNames.push(
                ...argText.slice('--names='.length).split(',').map((name) => name.trim()).filter(Boolean),
            )
            continue
        }
        if (argText.startsWith('--')) {
            flags.add(argText)
            continue
        }
        dirScopes.push(argText)
    }

    return { dirScopes, packageNames, scriptName, flags }
}

const describeStartCommand = (target, scriptName) => (
    `yarn workspace ${target.workspaceName || target.packageName} run ${scriptName}`
)

const runPanel = async ({ targets, scriptName, flags }) => {
    const useAltScreen = !flags.has('--no-alt')
    const runtime = createRuntime({
        targets,
        scriptName,
        monorepoRoot,
        selectionFilePath: SELECTION_FILE_PATH,
    })

    const terminal = new ProcessTerminal()
    const copySelection = createCopySelectionHandler((chunk) => terminal.write(chunk))

    const tui = useAltScreen
        ? new TuiAltScreen(terminal, false, undefined, {
            mouse: true,
            copyOnSelect: true,
            copySelection,
            wheelScrollLines: 'auto',
            scrollToEndIndicator: () => paint(' ↓ 回到最新 ', {
                fg: theme.bg,
                bg: theme.accent,
                bold: true,
            }),
        })
        : new TuiMainScreen(terminal)

    let cursor = 0
    let logScope = 'current'
    let exiting = false
    const bars = scrollbarStyles()

    const header = new HeaderBar(() => ({
        scriptName,
        serviceCount: runtime.getSnapshot().services.length,
    }))
    const serviceTitle = new ServiceTitlePanel(runtime)
    const serviceList = new ServiceListPanel(runtime, () => cursor)
    const serviceScroll = new ScrollView(serviceList, {
        follow: 'none',
        scrollbar: 'auto',
        overscroll: 'contain',
        ...bars,
    })
    const serviceBottom = new RuleBar({ focused: true })
    const serviceColumn = new VStack([
        { component: serviceTitle, basis: 'auto', shrink: 0 },
        { component: serviceScroll, basis: 0, grow: 1, minSize: 3 },
        { component: serviceBottom, basis: 'auto', shrink: 0 },
    ], { gap: 0 })

    const logTitle = new LogTitlePanel(() => {
        const snapshot = runtime.getSnapshot()
        const currentService = snapshot.services[cursor]
        const entries = logScope === 'all'
            ? snapshot.allLogs
            : runtime.getServiceLogs(cursor)
        return {
            logScope,
            currentService,
            entryCount: entries.length,
        }
    })
    const logBody = new Text('', 0, 0)
    const logScroll = new ScrollView(logBody, {
        follow: 'end',
        primary: true,
        scrollbar: 'auto',
        overscroll: 'contain',
        ...bars,
    })
    const logBottom = new RuleBar({ focused: true })
    const logColumn = new VStack([
        { component: logTitle, basis: 'auto', shrink: 0 },
        { component: logScroll, basis: 0, grow: 1, minSize: 3 },
        { component: logBottom, basis: 'auto', shrink: 0 },
    ], { gap: 0 })

    const footer = new FooterBar(() => ({
        snapshot: runtime.getSnapshot(),
        currentService: runtime.getSnapshot().services[cursor],
        logScope,
        useAltScreen,
    }))

    const refreshUi = () => {
        const snapshot = runtime.getSnapshot()
        const serviceCount = snapshot.services.length
        if (cursor >= serviceCount) cursor = Math.max(0, serviceCount - 1)

        const entries = logScope === 'all'
            ? snapshot.allLogs
            : runtime.getServiceLogs(cursor)

        logBody.setText(formatLogEntries(entries, snapshot.services, logScope))

        if (useAltScreen) {
            // 列表首行是占位空行，光标行 = cursor + 1
            serviceScroll.scrollTo(Math.max(0, cursor + 1))
        }
        tui.requestRender()
    }

    if (useAltScreen) {
        tui.setLayoutRoot(new VStack([
            { component: header, basis: 'auto', shrink: 0 },
            {
                component: new HStack([
                    { component: serviceColumn, basis: 0, grow: 2, minSize: 30, maxSize: 46 },
                    { component: logColumn, basis: 0, grow: 5, minSize: 42 },
                ], { gap: 1 }),
                basis: 0,
                grow: 1,
                minSize: 8,
            },
            { component: footer, basis: 'auto', shrink: 0, minSize: 3 },
        ], { gap: 0 }))
    } else {
        // TuiMainScreen 不支持 VStack/ScrollView 约束布局，退回文档流
        const mainFallback = new Container()
        mainFallback.addChild(header)
        mainFallback.addChild(serviceTitle)
        mainFallback.addChild(serviceList)
        mainFallback.addChild(serviceBottom)
        mainFallback.addChild(new Text(''))
        mainFallback.addChild(logTitle)
        mainFallback.addChild(logBody)
        mainFallback.addChild(logBottom)
        mainFallback.addChild(new Text(''))
        mainFallback.addChild(footer)
        tui.addChild(mainFallback)
    }

    const flash = (message) => {
        if (typeof tui.flash === 'function') {
            tui.flash(message, 1800)
            return
        }
        // 主缓冲模式没有 flash，塞进日志提示
        const snapshot = runtime.getSnapshot()
        void snapshot
    }

    const requestExit = () => {
        if (exiting) return
        exiting = true
        void runtime.shutdown().then(() => {
            setTimeout(() => {
                tui.stop()
                process.exit(0)
            }, EXIT_AFTER_SHUTDOWN_MS)
        }).catch(() => {
            tui.stop()
            process.exit(1)
        })
    }

    const copyCurrentLogs = async () => {
        const plainText = runtime.getPlainLogText(logScope === 'all' ? -1 : cursor)
        if (!plainText) {
            flash('没有可复制的日志')
            return
        }
        const result = await copyTextToClipboard(plainText, (chunk) => terminal.write(chunk))
        if (result === true) {
            const lineCount = plainText.split('\n').length
            flash(`已复制 ${lineCount} 行日志`)
        } else {
            flash(typeof result === 'string' ? result : '复制失败')
        }
    }

    tui.addInputListener((data) => {
        const snapshot = runtime.getSnapshot()
        if (snapshot.isShuttingDown) {
            if (matchesKey(data, Key.ctrl('c')) || matchesKey(data, 'q')) {
                return { consume: true }
            }
            return undefined
        }

        if (matchesKey(data, Key.ctrl('c')) || matchesKey(data, 'q')) {
            requestExit()
            return { consume: true }
        }

        if (matchesKey(data, Key.up) || matchesKey(data, 'k')) {
            cursor = Math.max(0, cursor - 1)
            refreshUi()
            return { consume: true }
        }
        if (matchesKey(data, Key.down) || matchesKey(data, 'j')) {
            cursor = Math.min(snapshot.services.length - 1, cursor + 1)
            refreshUi()
            return { consume: true }
        }
        if (matchesKey(data, Key.space)) {
            const service = snapshot.services[cursor]
            if (service) runtime.toggleSelected(service.packageName)
            refreshUi()
            return { consume: true }
        }
        if (matchesKey(data, Key.enter) || matchesKey(data, 'a')) {
            void runtime.startAllSelected()
            return { consume: true }
        }
        if (
            matchesKey(data, Key.delete)
            || matchesKey(data, Key.backspace)
            || matchesKey(data, Key.ctrl('x'))
            || matchesKey(data, 'x')
        ) {
            void runtime.stopService(cursor)
            return { consume: true }
        }
        if (matchesKey(data, Key.ctrl('r')) || matchesKey(data, 'r')) {
            void runtime.startOrRestartService(cursor)
            return { consume: true }
        }
        if (matchesKey(data, Key.ctrl('l')) || matchesKey(data, 'c')) {
            if (useAltScreen && typeof tui.resetTextSelection === 'function') {
                tui.resetTextSelection()
            }
            runtime.clearLogs(logScope === 'all' ? -1 : cursor)
            return { consume: true }
        }
        if (matchesKey(data, Key.ctrl('s')) || matchesKey(data, 's')) {
            runtime.saveSelection()
            flash('已保存勾选')
            return { consume: true }
        }
        if (matchesKey(data, Key.ctrl('y')) || matchesKey(data, Key.ctrlShift('c'))) {
            void copyCurrentLogs()
            return { consume: true }
        }
        if (matchesKey(data, Key.tab)) {
            logScope = logScope === 'all' ? 'current' : 'all'
            if (useAltScreen && typeof tui.resetTextSelection === 'function') {
                tui.resetTextSelection()
            }
            refreshUi()
            return { consume: true }
        }
        if (useAltScreen && matchesKey(data, Key.home)) {
            logScroll.scrollToStart()
            tui.requestRender()
            return { consume: true }
        }
        if (useAltScreen && (matchesKey(data, Key.end) || matchesKey(data, 'G'))) {
            logScroll.scrollToEnd()
            tui.requestRender()
            return { consume: true }
        }

        return undefined
    })

    runtime.subscribe(() => {
        refreshUi()
    })

    process.on('SIGINT', () => {
        requestExit()
    })
    process.on('SIGTERM', () => {
        requestExit()
    })

    refreshUi()
    tui.start()

    if (flags.has('--auto')) {
        void runtime.startAllSelected()
    }
}

const main = async () => {
    const { dirScopes, packageNames, scriptName, flags } = parseArgs(process.argv.slice(2))
    let targets
    try {
        targets = scanWorkspaceTargets(monorepoRoot, { dirScopes, packageNames, scriptName })
    } catch (error) {
        console.error(error.message || error)
        process.exit(1)
    }
    if (!targets.length) {
        console.error(`没有可启动目标（script="${scriptName}"），检查 apps / server 的 package.json`)
        process.exit(1)
    }
    if (flags.has('--list') || !process.stdin.isTTY) {
        for (const target of targets) {
            console.log(`${target.kind.padEnd(8)} ${target.packageName.padEnd(28)} ${describeStartCommand(target, scriptName)}`)
        }
        return
    }

    await runPanel({ targets, scriptName, flags })
}

main().catch((error) => {
    console.error(error)
    process.exit(1)
})
