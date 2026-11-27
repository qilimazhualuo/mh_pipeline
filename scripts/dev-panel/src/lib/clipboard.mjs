import { getNativeClipboard } from '@earendil-works/pi-tui'

/** OSC 52：多数现代终端能吃；Windows Terminal / WezTerm 一般没问题 */
const copyViaOsc52 = (text, write) => {
    const base64Text = Buffer.from(text, 'utf8').toString('base64')
    write(`\x1b]52;c;${base64Text}\x07`)
    return true
}

/**
 * 优先原生剪贴板，失败再 OSC 52。
 * @returns {Promise<true | false | string>}
 */
export const copyTextToClipboard = async (text, write) => {
    if (!text) return '没有可复制的内容'

    const clipboard = getNativeClipboard()
    if (clipboard?.setText) {
        try {
            await clipboard.setText(text)
            return true
        } catch (error) {
            // 继续走 OSC 52
            if (!write) return error?.message || false
        }
    }

    if (!write) return false
    try {
        return copyViaOsc52(text, write)
    } catch (error) {
        return error?.message || false
    }
}

/** 给 TuiAltScreenOptions.copySelection 用 */
export const createCopySelectionHandler = (write) => async (text) => (
    copyTextToClipboard(text, write)
)
