import { palette, updatePrimaryPalette, usePreset } from '@primevue/themes'
import Aura from '@primevue/themes/aura'
import Lara from '@primevue/themes/lara'
import Nora from '@primevue/themes/nora'
import { Chart } from 'chart.js'

export const accents = [
  { id: 'noir', color: '#1e293b' },
  { id: 'emerald', color: '#10b981' },
  { id: 'green', color: '#22c55e' },
  { id: 'lime', color: '#84cc16' },
  { id: 'yellow', color: '#eab308' },
  { id: 'amber', color: '#f59e0b' },
  { id: 'orange', color: '#f97316' },
  { id: 'teal', color: '#14b8a6' },
  { id: 'cyan', color: '#06b6d4' },
  { id: 'sky', color: '#0ea5e9' },
  { id: 'blue', color: '#3b82f6' },
  { id: 'indigo', color: '#6366f1' },
  { id: 'violet', color: '#8b5cf6' },
  { id: 'purple', color: '#a855f7' },
  { id: 'fuchsia', color: '#d946ef' },
  { id: 'pink', color: '#ec4899' },
  { id: 'rose', color: '#f43f5e' },
  { id: 'red', color: '#ef4444' }
] as const

export const fonts = [
  { id: 'source', label: 'Source Sans', stack: '"Source Sans 3", system-ui, sans-serif' },
  { id: 'inter', label: 'Inter', stack: 'Inter, system-ui, sans-serif' },
  { id: 'nunito', label: 'Nunito Sans', stack: '"Nunito Sans", system-ui, sans-serif' }
] as const

export const surfaces = [
  { id: 's0', color: '#334155', sheet: '#dbe3ee' },
  { id: 's1', color: '#475569', sheet: '#e2e8f0' },
  { id: 's2', color: '#64748b', sheet: '#e4ebf3' },
  { id: 'mist', color: '#94a3b8', sheet: '#e7eef6' },
  { id: 's4', color: '#cbd5e1', sheet: '#f1f5f9' },
  { id: 's5', color: '#e2e8f0', sheet: '#f5f7fa' },
  { id: 's6', color: '#e5e7eb', sheet: '#f7f8fa' },
  { id: 's7', color: '#f1f5f9', sheet: '#fbfcfd' }
] as const

export const presets = [
  { id: 'aura', label: 'Aura', preset: Aura },
  { id: 'lara', label: 'Lara', preset: Lara },
  { id: 'nora', label: 'Nora', preset: Nora }
] as const

export const menuModes = [
  { id: 'static', label: '固定' },
  { id: 'overlay', label: '悬浮' },
  { id: 'slim', label: '精简' },
  { id: 'slim-plus', label: '精简+' }
] as const

export const layoutThemes = [
  { id: 'scheme', label: '配色方案' },
  { id: 'primary', label: '主色（仅浅色）' }
] as const

export type AccentId = (typeof accents)[number]['id']
export type FontId = (typeof fonts)[number]['id']
export type SurfaceId = (typeof surfaces)[number]['id']
export type PresetId = (typeof presets)[number]['id']
export type MenuMode = (typeof menuModes)[number]['id']
export type LayoutTheme = (typeof layoutThemes)[number]['id']

const steps = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'] as const

function hexToRgb(hex: string) {
  const n = parseInt(hex.slice(1), 16)
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`
}

export function applyAccent(id: string) {
  const item = accents.find((a) => a.id === id) ?? accents[0]
  const scale = palette(item.color) as Record<string, string>
  const root = document.documentElement
  for (const step of steps) {
    const hex = scale[step]
    if (hex) root.style.setProperty(`--e-${step}`, hexToRgb(hex))
  }
  updatePrimaryPalette(scale)
}

export function applyFont(id: string) {
  const item = fonts.find((f) => f.id === id) ?? fonts[0]
  document.documentElement.style.setProperty('--app-font', item.stack)
  Chart.defaults.font.family = item.stack
}

export function applySurface(id: string, dark: boolean) {
  const root = document.documentElement
  if (dark) {
    root.style.removeProperty('--sheet-bg')
    root.style.removeProperty('--app-bg')
    return
  }
  const item = surfaces.find((s) => s.id === id) ?? surfaces.find((s) => s.id === 'mist') ?? surfaces[0]
  root.style.setProperty('--sheet-bg', item.sheet)
  root.style.setProperty('--app-bg', item.sheet)
}

export function applyPreset(id: string) {
  const item = presets.find((p) => p.id === id) ?? presets[0]
  usePreset(item.preset)
}
