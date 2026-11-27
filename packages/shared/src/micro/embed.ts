import { useLayoutStore } from '../stores/layout'
import { isThemeSnapshot, THEME_CHANGE_EVENT, type ThemeSnapshot } from '../theme/sync'

/** 微前端子应用嵌入宿主时的样式 / 主题 / 高度同步（对齐 monoRepo wc-theme） */

export function setupMicroEmbed(appName: string) {
  if (!window.__POWERED_BY_WUJIE__) {
    return () => undefined
  }

  document.documentElement.classList.add('wujie-app')

  const layout = useLayoutStore()
  const initialTheme = window.$wujie?.props?.theme
  if (isThemeSnapshot(initialTheme)) {
    layout.applyThemeSnapshot(initialTheme)
  } else if (typeof window.$wujie?.props?.dark === 'boolean') {
    // 兼容旧 props
    layout.applyThemeSnapshot({
      ...layout.themeSnapshot,
      dark: window.$wujie.props.dark
    })
  }

  const reportHeight = () => {
    const appEl = document.getElementById('app')
    const height = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight,
      appEl?.scrollHeight ?? 0
    )
    window.$wujie?.bus?.$emit(`${appName}-height`, height)
  }

  const observer = new ResizeObserver(() => reportHeight())
  observer.observe(document.documentElement)
  if (document.body) observer.observe(document.body)
  const appEl = document.getElementById('app')
  if (appEl) observer.observe(appEl)

  requestAnimationFrame(reportHeight)
  window.setTimeout(reportHeight, 50)
  window.setTimeout(reportHeight, 300)

  const onThemeChange = (payload: unknown) => {
    if (isThemeSnapshot(payload)) {
      layout.applyThemeSnapshot(payload)
      window.setTimeout(reportHeight, 50)
      return
    }
    // 兼容旧事件 theme-dark
    if (typeof payload === 'boolean') {
      layout.applyThemeSnapshot({ ...layout.themeSnapshot, dark: payload })
      window.setTimeout(reportHeight, 50)
    }
  }

  window.$wujie?.bus?.$on(THEME_CHANGE_EVENT, onThemeChange)
  window.$wujie?.bus?.$on('theme-dark', onThemeChange)

  return () => {
    observer.disconnect()
    window.$wujie?.bus?.$off(THEME_CHANGE_EVENT, onThemeChange)
    window.$wujie?.bus?.$off('theme-dark', onThemeChange)
  }
}

export type { ThemeSnapshot }
export { THEME_CHANGE_EVENT, isThemeSnapshot }
