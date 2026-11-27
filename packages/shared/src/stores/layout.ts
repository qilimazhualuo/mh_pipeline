import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import {
  accents,
  applyAccent,
  applyFont,
  applyPreset,
  applySurface,
  layoutThemes,
  menuModes,
  presets,
  surfaces,
  type AccentId,
  type FontId,
  type LayoutTheme,
  type MenuMode,
  type PresetId,
  type SurfaceId
} from '../theme/appearance'

const storagePrefix = 'mh'

function readKey(name: string) {
  return localStorage.getItem(`${storagePrefix}.${name}`)
}

function writeKey(name: string, value: string) {
  localStorage.setItem(`${storagePrefix}.${name}`, value)
}

function stored<T extends string>(name: string, allowed: readonly T[], fallback: T): T {
  const value = readKey(name)
  return value && (allowed as readonly string[]).includes(value) ? (value as T) : fallback
}

export interface TabItem {
  path: string
  title: string
}

export const useLayoutStore = defineStore('layout', () => {
  const collapsed = ref<boolean>(readKey('sidebar') === 'collapsed')
  const dark = ref<boolean>(readKey('theme') === 'dark')
  const accent = ref<AccentId>(stored('accent', accents.map((item) => item.id), 'emerald'))
  const font = ref<FontId>(stored('font', ['source', 'inter', 'nunito'] as const, 'source'))
  const surface = ref<SurfaceId>(stored('surface', surfaces.map((item) => item.id), 'mist'))
  const preset = ref<PresetId>(stored('preset', presets.map((item) => item.id), 'aura'))
  const menuMode = ref<MenuMode>(stored('menu', menuModes.map((item) => item.id), 'slim'))
  const layoutTheme = ref<LayoutTheme>(stored('layoutTheme', layoutThemes.map((item) => item.id), 'scheme'))
  const menuOpen = ref(false)
  const tabs = ref<TabItem[]>(JSON.parse(readKey('tabs') || '[]'))

  watch(collapsed, (v) => writeKey('sidebar', v ? 'collapsed' : 'expanded'))
  watch(dark, (v) => writeKey('theme', v ? 'dark' : 'light'), { immediate: true })
  watch(accent, (v) => writeKey('accent', v), { immediate: true })
  watch(font, (v) => writeKey('font', v), { immediate: true })
  watch(surface, (v) => writeKey('surface', v), { immediate: true })
  watch(preset, (v) => writeKey('preset', v), { immediate: true })
  watch(menuMode, (v) => writeKey('menu', v), { immediate: true })
  watch(layoutTheme, (v) => writeKey('layoutTheme', v), { immediate: true })
  watch(tabs, (v) => writeKey('tabs', JSON.stringify(v)), { deep: true })

  watch(
    preset,
    (v) => {
      applyPreset(v)
      applyAccent(accent.value)
    },
    { immediate: true }
  )
  watch(accent, (v) => applyAccent(v), { immediate: true })
  watch(font, (v) => applyFont(v), { immediate: true })
  watch([surface, dark], () => applySurface(surface.value, dark.value), { immediate: true })

  watch(
    dark,
    (v) => {
      document.documentElement.classList.toggle('dark', v)
    },
    { immediate: true }
  )

  function toggleSidebar() {
    collapsed.value = !collapsed.value
  }

  function toggleTheme() {
    dark.value = !dark.value
  }

  function setDark(value: boolean) {
    dark.value = value
  }

  function setAccent(id: AccentId) {
    accent.value = id
  }

  function setFont(id: FontId) {
    font.value = id
  }

  function setSurface(id: SurfaceId) {
    surface.value = id
  }

  function setPreset(id: PresetId) {
    preset.value = id
  }

  function setMenuMode(id: MenuMode) {
    menuMode.value = id
    menuOpen.value = false
  }

  function setLayoutTheme(id: LayoutTheme) {
    layoutTheme.value = id
  }

  function addTab(tab: TabItem) {
    const existing = tabs.value.find((t) => t.path === tab.path)
    if (existing) existing.title = tab.title
    else tabs.value.push(tab)
  }

  function closeTab(path: string) {
    tabs.value = tabs.value.filter((t) => t.path !== path)
  }

  function closeOthers(path: string) {
    tabs.value = tabs.value.filter((t) => t.path === path)
  }

  function closeAll() {
    tabs.value = []
  }

  return {
    collapsed,
    dark,
    accent,
    font,
    surface,
    preset,
    menuMode,
    layoutTheme,
    menuOpen,
    tabs,
    toggleSidebar,
    toggleTheme,
    setDark,
    setAccent,
    setFont,
    setSurface,
    setPreset,
    setMenuMode,
    setLayoutTheme,
    addTab,
    closeTab,
    closeOthers,
    closeAll
  }
})
