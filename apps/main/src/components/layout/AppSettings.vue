<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { useLayoutStore } from '@/stores/layout'
import { accents, layoutThemes, menuModes, presets, surfaces } from 'shared/theme/appearance'

const open = defineModel<boolean>({ default: false })
const layout = useLayoutStore()

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') open.value = false
}

onMounted(() => document.addEventListener('keydown', onKey))
onUnmounted(() => document.removeEventListener('keydown', onKey))
</script>

<template>
  <div v-if="open" class="fixed inset-0 z-50">
    <div class="absolute inset-0 bg-slate-900/25" @click="open = false" />
    <aside
      class="ink-reset absolute right-0 top-0 flex h-full w-[18rem] flex-col shadow-pop"
      :style="{ background: 'var(--card-bg)', color: 'var(--text-body)' }"
    >
      <div class="flex items-center justify-between px-5 pb-2 pt-5">
        <h2 class="text-[21px] font-semibold" style="color: var(--text-strong)">设置</h2>
        <button class="icon-hit flex h-8 w-8 items-center justify-center rounded-full" title="关闭" @click="open = false">
          <i class="pi pi-times text-[14px]" />
        </button>
      </div>

      <div class="flex-1 space-y-6 overflow-y-auto px-5 pb-8 pt-2">
        <section>
          <p class="mb-3 text-[16px]" style="color: var(--text-strong)">主色</p>
          <div class="flex flex-wrap gap-2.5">
            <button
              v-for="item in accents"
              :key="item.id"
              class="h-6 w-6 rounded-full ring-offset-2"
              :class="layout.accent === item.id ? 'ring-2 ring-slate-500' : ''"
              :style="{ background: item.color, '--tw-ring-offset-color': 'var(--card-bg)' }"
              :aria-label="item.id"
              @click="layout.setAccent(item.id)"
            />
          </div>
        </section>

        <section>
          <p class="mb-3 text-[16px]" style="color: var(--text-strong)">表面</p>
          <div class="flex flex-wrap gap-2.5">
            <button
              v-for="item in surfaces"
              :key="item.id"
              class="h-6 w-6 rounded-full ring-offset-2"
              :class="layout.surface === item.id ? 'ring-2 ring-slate-500' : ''"
              :style="{ background: item.color, '--tw-ring-offset-color': 'var(--card-bg)' }"
              :aria-label="item.id"
              @click="layout.setSurface(item.id)"
            />
          </div>
        </section>

        <section>
          <p class="mb-3 text-[16px]" style="color: var(--text-strong)">预设</p>
          <div class="inline-flex rounded-lg p-1" style="background: var(--app-bg)">
            <button
              v-for="item in presets"
              :key="item.id"
              class="rounded-md px-3 py-1 text-[15px]"
              :class="layout.preset === item.id ? 'font-semibold shadow-sm' : ''"
              :style="
                layout.preset === item.id
                  ? { background: 'var(--card-bg)', color: 'var(--text-strong)' }
                  : { color: 'var(--text-body)' }
              "
              @click="layout.setPreset(item.id)"
            >
              {{ item.label }}
            </button>
          </div>
        </section>

        <section>
          <p class="mb-3 text-[16px]" style="color: var(--text-strong)">配色</p>
          <div class="inline-flex rounded-lg p-1" style="background: var(--app-bg)">
            <button
              class="rounded-md px-3 py-1 text-[15px]"
              :class="!layout.dark ? 'font-semibold shadow-sm' : ''"
              :style="!layout.dark ? { background: 'var(--card-bg)', color: 'var(--text-strong)' } : { color: 'var(--text-body)' }"
              @click="layout.setDark(false)"
            >
              浅色
            </button>
            <button
              class="rounded-md px-3 py-1 text-[15px]"
              :class="layout.dark ? 'font-semibold shadow-sm' : ''"
              :style="layout.dark ? { background: 'var(--card-bg)', color: 'var(--text-strong)' } : { color: 'var(--text-body)' }"
              @click="layout.setDark(true)"
            >
              深色
            </button>
          </div>
        </section>

        <section>
          <p class="mb-3 text-[16px]" style="color: var(--text-strong)">菜单类型</p>
          <div class="grid grid-cols-2 gap-y-3">
            <button
              v-for="item in menuModes"
              :key="item.id"
              class="flex items-center gap-2 text-left text-[15px]"
              style="color: var(--text-body)"
              @click="layout.setMenuMode(item.id)"
            >
              <span
                class="flex h-[18px] w-[18px] items-center justify-center rounded-full border-2"
                :class="layout.menuMode === item.id ? 'border-emerald-500' : 'border-slate-300'"
              >
                <span v-if="layout.menuMode === item.id" class="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              {{ item.label }}
            </button>
          </div>
        </section>

        <section>
          <p class="mb-3 text-[16px]" style="color: var(--text-strong)">布局主题</p>
          <div class="space-y-3">
            <button
              v-for="item in layoutThemes"
              :key="item.id"
              class="flex items-center gap-2 text-left text-[15px]"
              style="color: var(--text-body)"
              @click="layout.setLayoutTheme(item.id)"
            >
              <span
                class="flex h-[18px] w-[18px] items-center justify-center rounded-full border-2"
                :class="layout.layoutTheme === item.id ? 'border-emerald-500' : 'border-slate-300'"
              >
                <span v-if="layout.layoutTheme === item.id" class="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              {{ item.label }}
            </button>
          </div>
        </section>
      </div>
    </aside>
  </div>
</template>
