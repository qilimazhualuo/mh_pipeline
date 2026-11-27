import { spawn } from 'node:child_process'

import { loadLastSelection, saveLastSelection } from './select-targets.mjs'

const MAX_LOG_LINES = 4000
const ACTIVE_STATES = new Set(['starting', 'running', 'restarting', 'stopping'])
const isWindows = process.platform === 'win32'

export const STATE_GLYPHS = {
    idle: '○',
    starting: '◐',
    running: '●',
    restarting: '◑',
    stopping: '◒',
    stopped: '○',
    crashed: '✖',
}

export const STATE_COLORS = {
    idle: '#94a3b8',
    starting: '#facc15',
    running: '#4ade80',
    restarting: '#e879f9',
    stopping: '#e879f9',
    stopped: '#94a3b8',
    crashed: '#f87171',
}

const formatClock = (date = new Date()) => {
    const pad = (value) => String(value).padStart(2, '0')
    return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}

const buildChildEnv = () => ({
    ...process.env,
    PYTHONUTF8: '1',
    PYTHONIOENCODING: 'utf-8',
    LANG: process.env.LANG || 'C.UTF-8',
    LC_ALL: process.env.LC_ALL || 'C.UTF-8',
})

const killProcessTree = (processId) => new Promise((resolvePromise) => {
    if (isWindows) {
        const killer = spawn('taskkill', ['/pid', String(processId), '/T', '/F'], {
            windowsHide: true,
            stdio: 'ignore',
        })
        killer.once('exit', (exitCode) => resolvePromise(exitCode === 0))
        killer.once('error', () => resolvePromise(false))
        return
    }
    try {
        process.kill(-processId, 'SIGTERM')
        resolvePromise(true)
    } catch {
        try {
            process.kill(processId, 'SIGTERM')
            resolvePromise(true)
        } catch {
            resolvePromise(false)
        }
    }
})

const waitForExit = (service, timeoutMs = 5000) => new Promise((resolvePromise) => {
    const childProcess = service.childProcess
    if (!childProcess) {
        resolvePromise()
        return
    }
    if (childProcess.exitCode !== null || childProcess.signalCode !== null) {
        resolvePromise()
        return
    }
    const timer = setTimeout(() => {
        childProcess.off('exit', onExit)
        resolvePromise()
    }, timeoutMs)
    const onExit = () => {
        clearTimeout(timer)
        resolvePromise()
    }
    childProcess.once('exit', onExit)
})

const isProcessRunning = (processId) => new Promise((resolvePromise) => {
    if (!processId) {
        resolvePromise(false)
        return
    }
    if (!isWindows) {
        try {
            process.kill(processId, 0)
            resolvePromise(true)
        } catch {
            resolvePromise(false)
        }
        return
    }
    const checker = spawn('tasklist', ['/FI', `PID eq ${processId}`, '/NH', '/FO', 'CSV'], {
        windowsHide: true,
        stdio: ['ignore', 'pipe', 'ignore'],
    })
    let output = ''
    checker.stdout.on('data', (chunk) => {
        output += chunk.toString()
    })
    checker.once('error', () => resolvePromise(false))
    checker.once('exit', () => resolvePromise(output.includes(`,"${processId}",`)))
})

const waitForProcessGone = async (processId, timeoutMs, pollMs = 200) => {
    const deadline = Date.now() + timeoutMs
    while (Date.now() < deadline) {
        if (!(await isProcessRunning(processId))) return true
        await new Promise((resolvePromise) => setTimeout(resolvePromise, pollMs))
    }
    return !(await isProcessRunning(processId))
}

/**
 * 面板运行时：持有服务状态、日志缓冲与子进程管理。
 * 全部目标统一 yarn workspace <name> run <script>，勾选后并行启动。
 */
export const createRuntime = ({ targets, scriptName, monorepoRoot, selectionFilePath }) => {
    const services = targets.map((target) => ({
        ...target,
        state: 'idle',
        childProcess: null,
        runToken: 0,
        logs: [],
    }))
    const allLogs = []
    const availablePackageNames = new Set(targets.map((target) => target.packageName))
    const restoredNames = loadLastSelection(selectionFilePath)
        .filter((packageName) => availablePackageNames.has(packageName))
    const selectedNames = new Set(
        restoredNames.length
            ? restoredNames
            : targets.map((target) => target.packageName),
    )
    const listeners = new Set()

    let shuttingDown = false
    let shutdownProgress = null
    let booting = false
    let notifyTimer = null
    let version = 0

    const notify = () => {
        if (notifyTimer) return
        notifyTimer = setTimeout(() => {
            notifyTimer = null
            version += 1
            for (const listener of listeners) listener()
        }, 80)
    }

    const subscribe = (listener) => {
        listeners.add(listener)
        return () => {
            listeners.delete(listener)
        }
    }

    const getSnapshot = () => ({
        version,
        services: services.map(({ packageName, label, kind, state }) => ({
            packageName,
            label,
            kind,
            state,
        })),
        selectedNames: new Set(selectedNames),
        runningCount: services.filter((service) => ACTIVE_STATES.has(service.state)).length,
        stoppingCount: services.filter((service) => service.state === 'stopping').length,
        isShuttingDown: shuttingDown,
        shutdownProgress,
        allLogs,
    })

    const appendLog = (serviceIndex, text, tone = 'normal') => {
        const entry = { time: formatClock(), text, tone }
        allLogs.push({ ...entry, serviceIndex })
        if (allLogs.length > MAX_LOG_LINES * 2) {
            allLogs.splice(0, allLogs.length - MAX_LOG_LINES * 2)
        }
        const service = services[serviceIndex]
        if (service) {
            service.logs.push(entry)
            if (service.logs.length > MAX_LOG_LINES) {
                service.logs.splice(0, service.logs.length - MAX_LOG_LINES)
            }
        }
        notify()
    }

    const appendDev = (serviceIndex, message) => appendLog(serviceIndex, `[dev] ${message}`)
    const appendWarn = (serviceIndex, message) => appendLog(serviceIndex, `⚠ ${message}`, 'warn')

    const pipeIntoBuffer = (serviceIndex, runToken, readable) => {
        let pendingText = ''
        readable.on('data', (chunk) => {
            const service = services[serviceIndex]
            if (!service || service.runToken !== runToken) return
            pendingText += chunk.toString()
            const lines = pendingText.split(/\r?\n/)
            pendingText = lines.pop() ?? ''
            for (const line of lines) appendLog(serviceIndex, line)
        })
        readable.on('end', () => {
            if (!pendingText) return
            appendLog(serviceIndex, pendingText)
            pendingText = ''
        })
    }

    const attachProcess = (serviceIndex, childProcess) => {
        const service = services[serviceIndex]
        const runToken = service.runToken

        pipeIntoBuffer(serviceIndex, runToken, childProcess.stdout)
        pipeIntoBuffer(serviceIndex, runToken, childProcess.stderr)

        childProcess.on('exit', (exitCode, signalName) => {
            if (service.runToken !== runToken) return
            const exitText = signalName ? `signal=${signalName}` : `code=${exitCode ?? 0}`
            const wasRestarting = service.state === 'restarting'
            const intentionalStop = shuttingDown || wasRestarting || service.state === 'stopping'
            service.childProcess = null

            if (intentionalStop) {
                if (!wasRestarting) service.state = 'stopped'
                appendDev(serviceIndex, `已结束 (${exitText})`)
                notify()
                return
            }

            const crashed = exitCode !== 0 || Boolean(signalName)
            service.state = crashed ? 'crashed' : 'stopped'
            if (crashed) {
                appendWarn(serviceIndex, `${service.label} 意外挂掉 (${exitText})，按 Ctrl+R 可重启`)
            } else {
                appendDev(serviceIndex, `已退出 (${exitText})`)
            }
            notify()
        })

        childProcess.on('error', (error) => {
            if (service.runToken !== runToken) return
            service.childProcess = null
            service.state = 'crashed'
            appendWarn(serviceIndex, `${service.label} 启动失败: ${error.message}`)
            notify()
        })
    }

    const spawnService = async (serviceIndex) => {
        const service = services[serviceIndex]
        if (!service) return

        service.runToken += 1
        service.state = 'starting'
        notify()

        const childProcess = spawn(
            'yarn',
            ['workspace', service.packageName, 'run', scriptName],
            {
                cwd: monorepoRoot,
                shell: true,
                detached: !isWindows,
                windowsHide: true,
                stdio: ['ignore', 'pipe', 'pipe'],
                env: buildChildEnv(),
            },
        )
        service.childProcess = childProcess
        service.state = 'running'
        attachProcess(serviceIndex, childProcess)
        appendDev(
            serviceIndex,
            `已启动 (pid ${childProcess.pid}) · yarn workspace ${service.packageName} run ${scriptName}`,
        )
        notify()
    }

    const spawnServiceSafely = async (serviceIndex) => {
        const service = services[serviceIndex]
        if (!service) return
        if (ACTIVE_STATES.has(service.state)) {
            appendDev(serviceIndex, '已经在跑或正在处理，跳过')
            return
        }
        try {
            await spawnService(serviceIndex)
        } catch (error) {
            if (service.state === 'starting') service.state = 'crashed'
            appendWarn(serviceIndex, `${service.label} 启动失败: ${error.message}`)
            notify()
        }
    }

    const startOrRestartService = async (serviceIndex) => {
        const service = services[serviceIndex]
        if (!service) return
        if (service.state === 'restarting' || service.state === 'stopping') {
            appendDev(serviceIndex, '正在处理中，别催')
            return
        }
        const wasRunning = service.state === 'running' && service.childProcess
        service.state = 'restarting'
        notify()

        if (wasRunning) {
            appendDev(serviceIndex, `正在重启… 结束旧进程 (pid ${service.childProcess.pid})`)
            appendLog(serviceIndex, '────────── restart ──────────')
            await killProcessTree(service.childProcess.pid)
            await waitForExit(service)
        } else {
            appendDev(serviceIndex, '正在启动…')
            appendLog(serviceIndex, '────────── start ──────────')
        }

        if (shuttingDown) {
            service.state = 'stopped'
            return
        }
        await spawnService(serviceIndex)
    }

    const stopService = async (serviceIndex) => {
        const service = services[serviceIndex]
        if (!service) return
        if (service.state === 'restarting' || service.state === 'stopping') {
            appendDev(serviceIndex, '正在处理中，别催')
            return
        }
        if (service.state !== 'running' || !service.childProcess) {
            appendDev(serviceIndex, '当前没在跑，停不了')
            return
        }
        const processId = service.childProcess.pid
        service.state = 'stopping'
        notify()
        appendDev(serviceIndex, `正在停止 (pid ${processId})…`)
        appendLog(serviceIndex, '────────── stop ──────────')
        await killProcessTree(processId)
        await waitForExit(service)
        if (service.state === 'stopping') {
            service.state = 'stopped'
            service.childProcess = null
        }
        notify()
    }

    const persistSelection = ({ announce = false } = {}) => {
        const namesToSave = services
            .map((service) => service.packageName)
            .filter((packageName) => selectedNames.has(packageName))
        saveLastSelection(selectionFilePath, namesToSave)
        if (announce) {
            appendDev(-1, `已保存 ${namesToSave.length} 个目标，下次打开会沿用`)
        }
        return namesToSave
    }

    const startAllSelected = async () => {
        if (booting || shuttingDown) return
        const selectedIndices = []
        for (let serviceIndex = 0; serviceIndex < services.length; serviceIndex += 1) {
            if (selectedNames.has(services[serviceIndex].packageName)) {
                selectedIndices.push(serviceIndex)
            }
        }
        if (!selectedIndices.length) {
            appendDev(-1, '一个都没勾，先 Space 勾几个再按 Enter')
            return
        }
        persistSelection()
        const activeSelectedCount = selectedIndices.filter(
            (serviceIndex) => ACTIVE_STATES.has(services[serviceIndex].state),
        ).length
        if (activeSelectedCount === selectedIndices.length) {
            appendDev(-1, '勾选的目标都在跑或正在起，不用重复启动')
            return
        }
        booting = true
        appendDev(-1, `并行启动 ${selectedIndices.length} 个 workspace`)
        try {
            for (const serviceIndex of selectedIndices) {
                if (shuttingDown) break
                void spawnServiceSafely(serviceIndex)
            }
        } finally {
            booting = false
        }
    }

    const toggleSelected = (packageName) => {
        if (selectedNames.has(packageName)) selectedNames.delete(packageName)
        else selectedNames.add(packageName)
        notify()
    }

    const saveSelection = () => {
        persistSelection({ announce: true })
    }

    const clearLogs = (serviceIndex) => {
        if (serviceIndex < 0) {
            allLogs.length = 0
            for (const service of services) service.logs.length = 0
        } else {
            const service = services[serviceIndex]
            if (service) service.logs.length = 0
        }
        notify()
    }

    const getServiceLogs = (serviceIndex) => services[serviceIndex]?.logs ?? []

    const getPlainLogText = (serviceIndex) => {
        const entries = serviceIndex < 0
            ? allLogs
            : getServiceLogs(serviceIndex)
        return entries.map((entry) => {
            if (serviceIndex < 0 && entry.serviceIndex >= 0) {
                const label = services[entry.serviceIndex]?.label || 'dev'
                return `${entry.time} [${label}] ${entry.text}`
            }
            return `${entry.time} ${entry.text}`
        }).join('\n')
    }

    let shutdownPromise = null
    const shutdown = () => {
        if (shutdownPromise) return shutdownPromise
        shutdownPromise = (async () => {
            shuttingDown = true
            notify()
            const runningList = services
                .map((service, serviceIndex) => ({ service, serviceIndex }))
                .filter(({ service }) => ACTIVE_STATES.has(service.state) && service.childProcess)
            if (!runningList.length) {
                appendDev(-1, '本来就没在跑的东西，直接退')
                return
            }
            const total = runningList.length
            shutdownProgress = { total, done: 0, currentLabel: runningList[0].service.label }
            appendDev(-1, `开始关闭 ${total} 个服务，一个一个关，全关完才退`)
            notify()
            for (let order = 0; order < runningList.length; order += 1) {
                const { service, serviceIndex } = runningList[order]
                const processId = service.childProcess?.pid
                service.state = 'stopping'
                shutdownProgress = { total, done: order, currentLabel: service.label }
                appendDev(serviceIndex, `[${order + 1}/${total}] 正在关闭 ${service.label} (pid ${processId})，等它退…`)
                notify()
                if (processId) await killProcessTree(processId)
                let isGone = processId ? await waitForProcessGone(processId, 15000) : true
                if (!isGone) {
                    appendWarn(serviceIndex, `[${order + 1}/${total}] ${service.label} 还赖着不走，再硬清一次`)
                    if (processId) await killProcessTree(processId)
                    isGone = processId ? await waitForProcessGone(processId, 5000) : true
                }
                await waitForExit(service, 1000)
                service.childProcess = null
                service.state = isGone ? 'stopped' : 'crashed'
                shutdownProgress = { total, done: order + 1, currentLabel: null }
                appendDev(serviceIndex, isGone
                    ? `[${order + 1}/${total}] ${service.label} 已关闭`
                    : `[${order + 1}/${total}] ${service.label} 没关掉，pid ${processId} 你手动看一下`)
                notify()
            }
            shuttingDown = true
            shutdownProgress = { total, done: total, currentLabel: null, finished: true }
            appendDev(-1, `全部 ${total} 个都关干净了，主程序可以退了`)
            notify()
        })()
        return shutdownPromise
    }

    return {
        services,
        subscribe,
        getSnapshot,
        getServiceLogs,
        getPlainLogText,
        toggleSelected,
        saveSelection,
        clearLogs,
        startAllSelected,
        startOrRestartService,
        stopService,
        shutdown,
    }
}
