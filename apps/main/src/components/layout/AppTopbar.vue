<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useLayoutStore } from '@/stores/layout'
import { useMenuStore } from '@/stores/menu'
import AppSettings from '@/components/layout/AppSettings.vue'

const layout = useLayoutStore()
const menuStore = useMenuStore()
const router = useRouter()

const showSearch = ref(false)
const query = ref('')
const showBell = ref(false)
const showUser = ref(false)
const showSettings = ref(false)
const searchRef = ref<HTMLInputElement | null>(null)

const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  const all = menuStore.groups.flatMap((g) => g.items.map((i) => ({ ...i, group: g.label })))
  if (!q) return all.slice(0, 6)
  return all.filter((i) => i.label.toLowerCase().includes(q)).slice(0, 8)
})

const notifications = [
  { icon: 'pi pi-shopping-bag', tone: 'text-emerald-600 bg-emerald-50', title: '订单已打包', sub: '订单 #2148 · $860', time: '6分钟' },
  { icon: 'pi pi-user-plus', tone: 'text-sky-600 bg-sky-50', title: '新账户', sub: 'Maya Chen', time: '22分钟' },
  { icon: 'pi pi-exclamation-triangle', tone: 'text-amber-600 bg-amber-50', title: '打款需要核对', sub: '转账 TR-118', time: '1小时' },
  { icon: 'pi pi-check-circle', tone: 'text-violet-600 bg-violet-50', title: '周报已生成', sub: '销售 · 本周', time: '3小时' }
]

function openSearch() {
  showSearch.value = true
  setTimeout(() => searchRef.value?.focus(), 30)
}

function go(path?: string) {
  if (!path) return
  router.push(path)
  showSearch.value = false
  query.value = ''
}

function onKey(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    showSearch.value ? (showSearch.value = false) : openSearch()
  }
  if (e.key === 'Escape') showSearch.value = false
}

function closeAll() {
  showBell.value = false
  showUser.value = false
}

function openSettings() {
  closeAll()
  showSettings.value = true
}

onMounted(() => document.addEventListener('keydown', onKey))
onUnmounted(() => document.removeEventListener('keydown', onKey))
</script>

<template>
  <div class="flex min-w-0 flex-1 items-center gap-3 pr-4" @click.self="closeAll">
    <button
      v-if="layout.menuMode === 'overlay'"
      class="icon-hit flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
      title="菜单"
      @click.stop="layout.menuOpen = !layout.menuOpen"
    >
      <i class="pi pi-bars text-[17px]" />
    </button>
    <p class="hidden truncate text-[16px] sm:block" style="color: var(--text-body)">
      在左侧选择栏目，打开的页面会留在标签栏。
    </p>

    <div class="ml-auto flex items-center gap-2">
      <button
        class="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white shadow-[0_6px_14px_-6px_rgba(15,23,42,0.7)]"
        title="设置"
        @click.stop="openSettings"
      >
        <i class="pi pi-palette text-[15px]" />
      </button>

      <button class="icon-hit flex h-10 w-10 items-center justify-center rounded-full" title="搜索" @click="openSearch">
        <i class="pi pi-search text-[16px]" />
      </button>

      <div class="relative">
        <button class="icon-hit relative flex h-10 w-10 items-center justify-center rounded-full" @click.stop="showBell = !showBell; showUser = false">
          <i class="pi pi-bell text-[16px]" />
          <span class="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-[#121a28]" />
        </button>

        <div
          v-if="showBell"
          class="ink-reset absolute right-0 top-12 w-[330px] rounded-2xl border p-2 shadow-pop"
          :style="{ background: 'var(--card-bg)', borderColor: 'var(--card-border)' }"
          @click.stop
        >
          <div class="flex items-center justify-between px-2 py-1.5">
            <p class="text-[14px] font-semibold" style="color: var(--text-strong)">通知</p>
            <span class="pill bg-emerald-50 text-emerald-700">4 条新消息</span>
          </div>
          <button
            v-for="n in notifications"
            :key="n.title"
            class="flex w-full items-start gap-2.5 rounded-lg px-2 py-2 text-left transition-colors hover:bg-slate-50 dark:hover:bg-white/5"
          >
            <span class="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg" :class="n.tone">
              <i :class="n.icon" class="text-[12px]" />
            </span>
            <span class="min-w-0 flex-1">
              <span class="block truncate text-[13.5px] font-medium" style="color: var(--text-strong)">{{ n.title }}</span>
              <span class="block truncate text-[12.5px]" style="color: var(--text-muted)">{{ n.sub }}</span>
            </span>
            <span class="pt-0.5 text-[11.5px]" style="color: var(--text-muted)">{{ n.time }}</span>
          </button>
        </div>
      </div>

      <div class="relative">
        <button class="flex h-10 w-10 items-center justify-center rounded-full" @click.stop="showUser = !showUser; showBell = false">
          <span class="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-[13px] font-semibold text-white">GR</span>
        </button>

        <div
          v-if="showUser"
          class="ink-reset absolute right-0 top-12 w-[210px] rounded-2xl border p-1.5 shadow-pop"
          :style="{ background: 'var(--card-bg)', borderColor: 'var(--card-border)' }"
          @click.stop
        >
          <p class="px-2 py-1.5 text-[13.5px] font-semibold" style="color: var(--text-strong)">Gene Russell</p>
          <router-link to="/pages/profile" class="flex items-center gap-2 rounded-lg px-2 py-2 text-[14px] hover:bg-slate-50 dark:hover:bg-white/5" style="color: var(--text-body)">
            <i class="pi pi-user text-[13px] opacity-70" /> 个人资料
          </router-link>
          <router-link to="/pages/invoice" class="flex items-center gap-2 rounded-lg px-2 py-2 text-[14px] hover:bg-slate-50 dark:hover:bg-white/5" style="color: var(--text-body)">
            <i class="pi pi-file-edit text-[13px] opacity-70" /> 账单
          </router-link>
          <router-link to="/uikit/form-layout" class="flex items-center gap-2 rounded-lg px-2 py-2 text-[14px] hover:bg-slate-50 dark:hover:bg-white/5" style="color: var(--text-body)">
            <i class="pi pi-cog text-[13px] opacity-70" /> 设置
          </router-link>
          <div class="my-1 border-t" :style="{ borderColor: 'var(--divider)' }" />
          <router-link to="/auth/login" class="flex items-center gap-2 rounded-lg px-2 py-2 text-[14px] text-rose-600 hover:bg-rose-50">
            <i class="pi pi-sign-out text-[13px]" /> 退出登录
          </router-link>
        </div>
      </div>
    </div>

    <AppSettings v-model="showSettings" />

    <div v-if="showSearch" class="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/25 px-4 pt-[12vh] backdrop-blur-[2px]" @click.self="showSearch = false">
      <div class="ink-reset w-full max-w-[560px] overflow-hidden rounded-2xl border shadow-pop" :style="{ background: 'var(--card-bg)', borderColor: 'var(--card-border)' }">
        <div class="flex items-center gap-2.5 border-b px-4" :style="{ borderColor: 'var(--divider)' }">
          <i class="pi pi-search text-[14px]" style="color: var(--text-muted)" />
          <input
            ref="searchRef"
            v-model="query"
            placeholder="搜索页面和应用…"
            class="h-12 flex-1 bg-transparent text-[15px] outline-none"
            style="color: var(--text-strong)"
          />
          <kbd class="rounded border px-1.5 py-0.5 text-[11px]" :style="{ borderColor: 'var(--card-border)', color: 'var(--text-muted)' }">ESC</kbd>
        </div>
        <div class="max-h-[320px] overflow-y-auto p-1.5">
          <button
            v-for="r in results"
            :key="r.to"
            class="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[14px] hover:bg-slate-50 dark:hover:bg-white/5"
            style="color: var(--text-body)"
            @click="go(r.to)"
          >
            <i :class="r.icon" class="w-4 text-center text-[13px] opacity-60" />
            <span class="flex-1">{{ r.label }}</span>
            <span class="text-[11.5px]" style="color: var(--text-muted)">{{ r.group }}</span>
          </button>
          <p v-if="!results.length" class="px-3 py-6 text-center text-[13.5px]" style="color: var(--text-muted)">没有找到「{{ query }}」</p>
        </div>
      </div>
    </div>
  </div>
</template>
