<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import AppTopbar from '@/components/layout/AppTopbar.vue'
import AppTabs from '@/components/layout/AppTabs.vue'
import BrandLogo from '@/components/common/BrandLogo.vue'
import { siteConfig } from '@/config/site'
import { useLayoutStore } from '@/stores/layout'

const route = useRoute()
const router = useRouter()
const layout = useLayoutStore()
const scroller = ref<HTMLElement | null>(null)

for (const tab of layout.tabs) {
  const title = router.getRoutes().find((record) => record.path === tab.path)?.meta?.title
  if (title) tab.title = String(title)
}

watch(
  () => route.path,
  () => {
    if (route.meta.title) layout.addTab({ path: route.path, title: String(route.meta.title) })
    requestAnimationFrame(() => scroller.value?.scrollTo({ top: 0 }))
  },
  { immediate: true }
)
</script>

<template>
  <div
    class="flex h-screen w-full flex-col overflow-hidden"
    :class="{ 'layout-primary': layout.layoutTheme === 'primary' && !layout.dark }"
    style="background: var(--shell-bg)"
  >
    <header class="shell-header flex h-[68px] shrink-0 items-center">
      <div class="flex shrink-0 items-center justify-center" style="width: var(--rail)">
        <BrandLogo :size="36" />
      </div>
      <AppTopbar />
    </header>

    <div class="flex min-h-0 flex-1">
      <AppSidebar />
      <div class="sheet-frame">
        <div class="layout-sheet">
          <AppTabs />
          <main ref="scroller" class="min-h-0 flex-1 overflow-y-auto">
            <div class="px-4 pb-2 pt-4 md:px-6 md:pt-5" :class="{ 'micro-host': route.name === 'sub-app' }">
              <router-view v-slot="{ Component }">
                <transition name="fade" mode="out-in">
                  <!-- 微前端子应用：key 只跟应用名，避免子路由切换时销毁无界实例 -->
                  <component
                    :is="Component"
                    :key="route.name === 'sub-app' ? (route.path.split('/').filter(Boolean)[0] || 'sub-app') : route.path"
                  />
                </transition>
              </router-view>
            </div>
            <footer class="flex items-center justify-end px-4 pb-5 pt-3 text-[13.5px] md:px-6" style="color: var(--text-muted)">
              <span>{{ siteConfig.copyright }}</span>
            </footer>
          </main>
        </div>
      </div>
    </div>
  </div>
</template>
