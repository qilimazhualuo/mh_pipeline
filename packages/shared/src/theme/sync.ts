import type { AccentId, FontId, LayoutTheme, PresetId, SurfaceId } from './appearance'
import { accents, fonts, layoutThemes, presets, surfaces } from './appearance'

/** 无界 bus 事件名：主应用切换主题后通知子应用（对齐 monoRepo wc-theme） */
export const THEME_CHANGE_EVENT = 'mh-theme-change'

/** 跨应用传递的主题快照 */
export interface ThemeSnapshot {
  dark: boolean
  accent: AccentId
  font: FontId
  surface: SurfaceId
  preset: PresetId
  layoutTheme: LayoutTheme
}

const accentIds = accents.map((item) => item.id) as AccentId[]
const fontIds = fonts.map((item) => item.id) as FontId[]
const surfaceIds = surfaces.map((item) => item.id) as SurfaceId[]
const presetIds = presets.map((item) => item.id) as PresetId[]
const layoutThemeIds = layoutThemes.map((item) => item.id) as LayoutTheme[]

function isOneOf<T extends string>(value: unknown, allowed: readonly T[]): value is T {
  return typeof value === 'string' && (allowed as readonly string[]).includes(value)
}

export function isThemeSnapshot(value: unknown): value is ThemeSnapshot {
  if (!value || typeof value !== 'object') return false
  const snapshot = value as Record<string, unknown>
  return (
    typeof snapshot.dark === 'boolean'
    && isOneOf(snapshot.accent, accentIds)
    && isOneOf(snapshot.font, fontIds)
    && isOneOf(snapshot.surface, surfaceIds)
    && isOneOf(snapshot.preset, presetIds)
    && isOneOf(snapshot.layoutTheme, layoutThemeIds)
  )
}
