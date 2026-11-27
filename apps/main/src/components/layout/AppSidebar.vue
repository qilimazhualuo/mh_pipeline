<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import type { MenuGroup } from '@/layouts/menu'
import { useLayoutStore } from '@/stores/layout'
import { useMenuStore } from '@/stores/menu'

const route = useRoute()
const layout = useLayoutStore()
const menuStore = useMenuStore()
const openKey = ref<string | null>(null)
const pinned = ref<string | null>(null)
const menu = computed(() => menuStore.groups)

const emptyGroup: MenuGroup = { key: '', label: '', icon: 'pi pi-circle', items: [] }
const activeGroup = computed(() => menu.value.find((g) => g.items.some((i) => i.to && route.path.startsWith(i.to))))
const slimPlusGroup = computed(() => menu.value.find((g) => g.key === pinned.value) || activeGroup.value || menu.value[0] || emptyGroup)

function isActive(to?: string) {
  return !!to && route.path === to
}

function onRail(key: string) {
  if (layout.menuMode === 'slim-plus') {
    pinned.value = key
    return
  }
  openKey.value = openKey.value === key ? null : key
}

function closeFlyout() {
  if (layout.menuMode === 'slim') openKey.value = null
}

watch(
  () => route.path,
  () => {
    openKey.value = null
    layout.menuOpen = false
  }
)

onMounted(() => document.addEventListener('click', closeFlyout))
onUnmounted(() => document.removeEventListener('click', closeFlyout))
</script>

<template>
  <template v-if="layout.menuMode === 'overlay'">
    <div v-if="layout.menuOpen" class="fixed inset-0 z-40 bg-slate-900/30" @click="layout.menuOpen = false" />
    <aside
      v-if="layout.menuOpen"
      class="layout-static fixed inset-y-0 left-0 z-50 w-[260px] overflow-y-auto py-4 shadow-pop"
      :style="{ background: 'var(--sidebar-bg)' }"
    >
      <nav class="flex flex-col gap-4 px-3">
        <div v-for="group in menu" :key="group.key">
          <p class="px-2 pb-1 text-[13px] font-semibold" style="color: var(--text-muted)">{{ group.label }}</p>
          <router-link
            v-for="item in group.items"
            :key="item.to"
            :to="item.to!"
            class="menu-link flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[15px]"
            :class="isActive(item.to) ? 'bg-emerald-50 font-semibold text-emerald-700' : 'hover:bg-slate-50 dark:hover:bg-white/5'"
            :style="isActive(item.to) ? {} : { color: 'var(--text-body)' }"
          >
            <i :class="item.icon" class="w-4 text-center text-[14px] opacity-70" />
            <span class="truncate">{{ item.label }}</span>
          </router-link>
        </div>
      </nav>
    </aside>
  </template>

  <aside
    v-else-if="layout.menuMode === 'static'"
    class="layout-static relative z-30 h-full w-[248px] shrink-0 overflow-y-auto border-r py-3"
    :style="{ background: 'var(--sidebar-bg)', borderColor: 'var(--card-border)' }"
  >
    <nav class="flex flex-col gap-4 px-3">
      <div v-for="group in menu" :key="group.key">
        <p class="px-2 pb-1 text-[13px] font-semibold" style="color: var(--text-muted)">{{ group.label }}</p>
        <router-link
          v-for="item in group.items"
          :key="item.to"
          :to="item.to!"
          class="menu-link flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[15px]"
          :class="isActive(item.to) ? 'bg-emerald-50 font-semibold text-emerald-700' : 'hover:bg-slate-50 dark:hover:bg-white/5'"
          :style="isActive(item.to) ? {} : { color: 'var(--text-body)' }"
        >
          <i :class="item.icon" class="w-4 text-center text-[14px] opacity-70" />
          <span class="truncate">{{ item.label }}</span>
        </router-link>
      </div>
    </nav>
  </aside>

  <div v-else class="relative z-30 flex h-full shrink-0">
    <aside class="layout-rail relative flex h-full shrink-0 flex-col" style="width: var(--rail); background: var(--sidebar-bg)" data-rail>
      <nav class="flex flex-1 flex-col items-center gap-1 px-2 py-3">
        <div v-for="group in menu" :key="group.key" class="relative flex w-full justify-center">
          <button
            class="rail-btn icon-hit relative flex h-11 w-11 items-center justify-center rounded-xl"
            :class="{ 'is-on': (layout.menuMode === 'slim-plus' ? slimPlusGroup.key : activeGroup?.key) === group.key }"
            :title="group.label"
            :aria-expanded="openKey === group.key"
            @click.stop="onRail(group.key)"
          >
            <i :class="group.icon" class="text-[19px]" />
          </button>

          <div
            v-if="layout.menuMode === 'slim' && openKey === group.key"
            class="ink-reset absolute left-[calc(100%+10px)] top-0 z-50 max-h-[70vh] w-[232px] overflow-y-auto rounded-2xl border p-2 shadow-pop"
            :style="{ background: 'var(--card-bg)', borderColor: 'var(--card-border)' }"
            @click.stop
          >
            <p class="px-2 pb-1.5 pt-1 text-[13px] font-semibold" style="color: var(--text-muted)">{{ group.label }}</p>
            <router-link
              v-for="item in group.items"
              :key="item.to"
              :to="item.to!"
              class="menu-link flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[14.5px]"
              :class="isActive(item.to) ? 'bg-emerald-50 font-semibold text-emerald-700' : 'hover:bg-slate-50 dark:hover:bg-white/5'"
              :style="isActive(item.to) ? {} : { color: 'var(--text-body)' }"
            >
              <i :class="item.icon" class="w-4 text-center text-[13px] opacity-70" />
              <span class="truncate">{{ item.label }}</span>
              <span
                v-if="item.badge"
                class="ml-auto rounded-full bg-emerald-500 px-1.5 py-0.5 text-[11px] font-bold leading-none text-white"
              >{{ item.badge }}</span>
            </router-link>
          </div>
        </div>
      </nav>
    </aside>

    <aside
      v-if="layout.menuMode === 'slim-plus'"
      class="layout-static flex h-full w-[200px] shrink-0 flex-col overflow-y-auto border-r py-3"
      :style="{ background: 'var(--sidebar-bg)', borderColor: 'var(--card-border)' }"
    >
      <p class="px-4 pb-2 text-[13px] font-semibold" style="color: var(--text-muted)">{{ slimPlusGroup.label }}</p>
      <router-link
        v-for="item in slimPlusGroup.items"
        :key="item.to"
        :to="item.to!"
        class="menu-link mx-2 flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[14.5px]"
        :class="isActive(item.to) ? 'bg-emerald-50 font-semibold text-emerald-700' : 'hover:bg-slate-50 dark:hover:bg-white/5'"
        :style="isActive(item.to) ? {} : { color: 'var(--text-body)' }"
      >
        <i :class="item.icon" class="w-4 text-center text-[13px] opacity-70" />
        <span class="truncate">{{ item.label }}</span>
      </router-link>
    </aside>
  </div>
</template>
