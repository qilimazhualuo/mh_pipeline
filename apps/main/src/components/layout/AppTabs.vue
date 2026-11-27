<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { useLayoutStore } from '@/stores/layout'

const layout = useLayoutStore()
const route = useRoute()
const router = useRouter()

function close(path: string) {
  const idx = layout.tabs.findIndex((t) => t.path === path)
  layout.closeTab(path)
  if (route.path === path) {
    const next = layout.tabs[idx] || layout.tabs[idx - 1]
    router.push(next ? next.path : '/dashboards/saas')
  }
}
</script>

<template>
  <div
    v-if="layout.tabs.length"
    class="flex h-11 shrink-0 items-center gap-1 overflow-x-auto px-4 md:px-6"
  >
    <router-link
      v-for="tab in layout.tabs"
      :key="tab.path"
      :to="tab.path"
      class="group flex h-[27px] shrink-0 items-center gap-1.5 rounded-[7px] border px-2.5 text-[12.5px] transition-colors"
      :class="route.path === tab.path ? 'font-semibold shadow-sm' : 'hover:bg-white/70'"
      :style="
        route.path === tab.path
          ? { background: 'var(--card-bg)', borderColor: 'var(--card-border)', color: 'var(--text-strong)' }
          : { borderColor: 'transparent', color: 'var(--text-muted)' }
      "
    >
      <span class="h-1.5 w-1.5 rounded-full" :class="route.path === tab.path ? 'bg-emerald-500' : 'bg-slate-300'" />
      <span class="max-w-[150px] truncate">{{ tab.title }}</span>
      <button
        class="ml-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full opacity-0 transition-opacity hover:bg-slate-200 group-hover:opacity-100"
        :class="route.path === tab.path ? 'opacity-60' : ''"
        @click.prevent.stop="close(tab.path)"
      >
        <i class="pi pi-times text-[9px]" />
      </button>
    </router-link>

    <button
      v-if="layout.tabs.length > 1"
      class="ml-auto flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-[12px] transition-colors hover:bg-white"
      style="color: var(--text-muted)"
      @click="layout.closeAll(); router.push('/dashboards/saas')"
    >
      <i class="pi pi-times-circle text-[11px]" /> 清除
    </button>
  </div>
</template>
