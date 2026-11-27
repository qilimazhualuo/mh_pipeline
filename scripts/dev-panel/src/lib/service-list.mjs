import { STATE_GLYPHS } from './runtime.mjs'
import {
    drawTitleBar,
    joinStyled,
    line,
    padStyled,
    paint,
    stateTheme,
    theme,
} from './theme.mjs'

const shortLabel = (label, maxLength) => (
    label.length > maxLength ? `${label.slice(0, maxLength - 1)}…` : label
)

const kindTag = (kind) => {
    if (kind === 'server') return 'srv'
    if (kind === 'app') return 'app'
    if (kind === 'package') return 'pkg'
    if (kind === 'plugin') return 'plg'
    return 'ws'
}

/** 左侧服务列表标题：钉在滚动区外 */
export class ServiceTitlePanel {
    #runtime

    constructor(runtime) {
        this.#runtime = runtime
    }

    invalidate() {}

    render(width) {
        const snapshot = this.#runtime.getSnapshot()
        const badge = `${snapshot.selectedNames.size}/${snapshot.services.length} · ${snapshot.runningCount} run`
        return [
            drawTitleBar('SERVICES', width, { badge, focused: true }),
        ]
    }
}

/** 左侧服务列表：纯渲染组件，按键由 cli 全局监听处理 */
export class ServiceListPanel {
    #runtime
    #getCursor

    constructor(runtime, getCursor) {
        this.#runtime = runtime
        this.#getCursor = getCursor
    }

    invalidate() {}

    render(width) {
        const snapshot = this.#runtime.getSnapshot()
        const cursor = this.#getCursor()
        const lines = []

        lines.push(line(' ', width, { bg: theme.panel }))

        for (let serviceIndex = 0; serviceIndex < snapshot.services.length; serviceIndex += 1) {
            const service = snapshot.services[serviceIndex]
            const isCursor = serviceIndex === cursor
            const isSelected = snapshot.selectedNames.has(service.packageName)
            const stateColor = stateTheme[service.state] || theme.idle
            const glyph = STATE_GLYPHS[service.state] || STATE_GLYPHS.idle
            const check = isSelected ? '●' : '○'
            const pointer = isCursor ? '›' : ' '
            const tag = kindTag(service.kind)
            const nameBudget = Math.max(8, width - 14)
            const name = shortLabel(service.label, nameBudget)

            const rowBg = isCursor ? theme.cursorBg : theme.panel
            const pointerPart = paint(` ${pointer} `, {
                fg: isCursor ? theme.accent : theme.faint,
                bg: rowBg,
                bold: isCursor,
            })
            const checkPart = paint(`${check} `, {
                fg: isSelected ? theme.selected : theme.faint,
                bg: rowBg,
                bold: isSelected,
            })
            const statePart = paint(`${glyph} `, {
                fg: stateColor,
                bg: rowBg,
                bold: service.state === 'running' || service.state === 'crashed',
            })
            const tagPart = paint(`${tag} `, {
                fg: theme.muted,
                bg: rowBg,
            })
            const namePart = paint(name, {
                fg: isCursor ? theme.bright : theme.text,
                bg: rowBg,
                bold: isCursor,
            })

            lines.push(padStyled(
                joinStyled(pointerPart, checkPart, statePart, tagPart, namePart),
                width,
                { bg: rowBg },
            ))
        }

        if (snapshot.services.length === 0) {
            lines.push(line('  没有可启动目标', width, { fg: theme.muted, bg: theme.panel }))
        }

        lines.push(line(' ', width, { bg: theme.panel }))
        return lines
    }
}
