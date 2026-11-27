/** 微前端子应用嵌入宿主时的样式 / 主题 / 高度同步 */

export function setupMicroEmbed(appName: string) {
  if (!window.__POWERED_BY_WUJIE__) {
    return () => undefined
  }

  document.documentElement.classList.add('wujie-app')

  const applyDark = (value: unknown) => {
    document.documentElement.classList.toggle('dark', Boolean(value))
  }
  applyDark(window.$wujie?.props?.dark)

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

  const onThemeDark = (value: unknown) => applyDark(value)
  window.$wujie?.bus?.$on('theme-dark', onThemeDark)

  return () => {
    observer.disconnect()
    window.$wujie?.bus?.$off('theme-dark', onThemeDark)
  }
}
