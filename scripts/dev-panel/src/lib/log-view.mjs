import {
    chip,
    drawRule,
    drawTitleBar,
    fillWidth,
    joinStyled,
    line,
    padStyled,
    paint,
    theme,
} from './theme.mjs'

const shortLabel = (label, maxLength = 28) => (
    label.length > maxLength ? `${label.slice(0, maxLength - 1)}…` : label
)

/** 日志标题栏：按实际分配宽度画分隔线 */
export class LogTitlePanel {
    #getState

    constructor(getState) {
        this.#getState = getState
    }

    invalidate() {}

    render(width) {
        const { logScope, currentService, entryCount } = this.#getState()
        const scopeLabel = logScope === 'all' ? 'ALL' : 'FOCUS'
        const target = logScope === 'all'
            ? '全部服务'
            : (currentService ? shortLabel(currentService.label, Math.max(10, width - 26)) : '-')
        return [
            drawTitleBar(`LOGS · ${target}`, width, {
                badge: `${scopeLabel} ${entryCount}`,
                focused: true,
            }),
        ]
    }
}

/** 钉在滚动区外的底部分隔线，不进日志正文，拖选复制碰不到内容行 */
export class RuleBar {
    #focused

    constructor({ focused = false } = {}) {
        this.#focused = focused
    }

    invalidate() {}

    render(width) {
        const color = this.#focused ? theme.borderFocus : theme.border
        return [drawRule(width, color)]
    }
}

export class HeaderBar {
    #getState

    constructor(getState) {
        this.#getState = getState
    }

    invalidate() {}

    render(width) {
        const { scriptName, serviceCount } = this.#getState()
        const brand = chip('DEV', { fg: theme.bg, bg: theme.accent })
        const title = paint(' PANEL ', { fg: theme.bright, bg: theme.panel, bold: true })
        const metaPlain = ` yarn workspace · ${scriptName} · ${serviceCount} targets`
        const meta = paint(fillWidth(metaPlain, Math.max(1, width - 12)), {
            fg: theme.muted,
            bg: theme.panel,
        })
        return [padStyled(joinStyled(brand, title, meta), width, { bg: theme.panel })]
    }
}

export class FooterBar {
    #getState

    constructor(getState) {
        this.#getState = getState
    }

    invalidate() {}

    render(width) {
        const { snapshot, currentService, logScope, useAltScreen } = this.#getState()
        const hint = useAltScreen
            ? '↑↓选  Space勾  Enter启  Del停  ^R重启  ^L清  ^Y复制  拖选复制  Tab范围  ^C退'
            : '↑↓选  Space勾  Enter启  Del停  ^R重启  ^L清  ^Y复制  Tab范围  ^C退'

        if (snapshot.isShuttingDown) {
            const progress = snapshot.shutdownProgress
            let status = '正在关闭…'
            if (progress?.finished) status = `全部 ${progress.total} 个已关闭`
            else if (progress) {
                const label = progress.currentLabel ? ` · ${shortLabel(progress.currentLabel, 22)}` : ''
                status = `关闭中 ${Math.min(progress.done + 1, progress.total)}/${progress.total}${label}`
            }
            return [
                drawRule(width, theme.border),
                line(` ${hint}`, width, { fg: theme.faint, bg: theme.footerBg }),
                line(` ${status}`, width, { fg: theme.starting, bg: theme.footerBg, bold: true }),
            ]
        }

        const selected = `${snapshot.selectedNames.size}/${snapshot.services.length}`
        const running = `${snapshot.runningCount} run`
        const scope = logScope === 'all' ? 'ALL' : 'FOCUS'
        const focus = currentService
            ? `${shortLabel(currentService.label, 24)} · ${currentService.state}`
            : '-'

        const status = joinStyled(
            paint(' SEL ', { fg: theme.bg, bg: theme.accent, bold: true }),
            paint(` ${selected} `, { fg: theme.bright, bg: theme.panel }),
            paint(' RUN ', { fg: theme.bg, bg: theme.running, bold: true }),
            paint(` ${running} `, { fg: theme.bright, bg: theme.panel }),
            paint(` ${scope} `, { fg: theme.accent, bg: theme.panel }),
            paint(` ${focus} `, { fg: theme.muted, bg: theme.footerBg }),
        )

        return [
            drawRule(width, theme.border),
            line(` ${hint}`, width, { fg: theme.faint, bg: theme.footerBg }),
            padStyled(status, width, { bg: theme.footerBg }),
        ]
    }
}

export const formatLogEntries = (entries, services, logScope) => {
    if (!entries.length) {
        const tip = paint('  还没有日志', { fg: theme.muted })
        const help = paint('  Space 勾选 → Enter 启动 · 拖选复制 · Ctrl+Y 全拷', { fg: theme.faint })
        return `${tip}\n${help}`
    }

    return entries.map((entry) => {
        const timePart = paint(entry.time, { fg: theme.faint })
        const warnPart = entry.tone === 'warn'
            ? paint(' ERR ', { fg: theme.bright, bg: theme.crashed, bold: true })
            : ''
        const bodyColor = entry.tone === 'warn' ? theme.warn : theme.text
        const bodyPart = paint(` ${entry.text}`, { fg: bodyColor })

        if (logScope === 'all') {
            const label = entry.serviceIndex >= 0
                ? (services[entry.serviceIndex]?.label || 'dev')
                : 'dev'
            const tagPart = paint(` ${shortLabel(label, 18)} `, {
                fg: theme.accent,
                bg: theme.panel,
            })
            return joinStyled(timePart, ' ', tagPart, warnPart, bodyPart)
        }

        return joinStyled(timePart, warnPart, bodyPart)
    }).join('\n')
}
