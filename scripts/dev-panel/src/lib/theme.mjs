import {
    getTerminalColorMode,
    parseColor,
    styleText,
    truncateToWidth,
    visibleWidth,
} from '@earendil-works/pi-tui'

/** 深色青绿主题：别整紫，别整奶油纸 */
export const theme = {
    bg: '#0b1220',
    panel: '#111827',
    panelAlt: '#0f172a',
    border: '#243044',
    borderFocus: '#2dd4bf',
    accent: '#2dd4bf',
    accentDim: '#0f766e',
    title: '#e2e8f0',
    muted: '#64748b',
    faint: '#475569',
    text: '#cbd5e1',
    bright: '#f8fafc',
    cursorBg: '#1e293b',
    selected: '#2dd4bf',
    running: '#34d399',
    starting: '#fbbf24',
    stopping: '#c084fc',
    crashed: '#fb7185',
    idle: '#94a3b8',
    warn: '#fb7185',
    ok: '#34d399',
    chipBg: '#134e4a',
    footerBg: '#0f172a',
}

export const stateTheme = {
    idle: theme.idle,
    starting: theme.starting,
    running: theme.running,
    restarting: theme.stopping,
    stopping: theme.stopping,
    stopped: theme.idle,
    crashed: theme.crashed,
}

export const getColorMode = () => getTerminalColorMode()

export const paint = (text, style = {}) => {
    const nextStyle = { ...style }
    if (typeof nextStyle.fg === 'string') nextStyle.fg = parseColor(nextStyle.fg)
    if (typeof nextStyle.bg === 'string') nextStyle.bg = parseColor(nextStyle.bg)
    return styleText(text, nextStyle, getColorMode())
}

export const fillWidth = (plainText, width) => {
    const safeWidth = Math.max(1, width)
    const clipped = plainText.length > safeWidth ? `${plainText.slice(0, safeWidth - 1)}…` : plainText
    return clipped.padEnd(safeWidth, ' ')
}

export const line = (plainText, width, style = {}) => (
    truncateToWidth(paint(fillWidth(plainText, width), style), width)
)

export const joinStyled = (...parts) => parts.filter(Boolean).join('')

export const padStyled = (styledText, width, padStyle = {}) => {
    const currentWidth = visibleWidth(styledText)
    if (currentWidth >= width) return truncateToWidth(styledText, width)
    const padding = paint(' '.repeat(width - currentWidth), padStyle)
    return `${styledText}${padding}`
}

export const drawTitleBar = (title, width, { badge = '', focused = false } = {}) => {
    const borderColor = focused ? theme.borderFocus : theme.border
    const left = `─ ${title}`
    const right = badge ? ` ${badge} ` : ''
    const middleLen = Math.max(0, width - visibleWidth(left) - visibleWidth(right) - 1)
    const plain = `${left}${'─'.repeat(middleLen)}${right}─`
    return line(plain, width, { fg: borderColor, bold: true })
}

export const drawRule = (width, color = theme.border) => (
    line('─'.repeat(Math.max(1, width)), width, { fg: color })
)

export const chip = (label, { fg = theme.bright, bg = theme.chipBg } = {}) => (
    paint(` ${label} `, { fg, bg, bold: true })
)

export const scrollbarStyles = () => ({
    scrollbarTrackStyle: (text) => paint(text, { fg: theme.border }),
    scrollbarThumbStyle: (text) => paint(text, { fg: theme.accent }),
})
