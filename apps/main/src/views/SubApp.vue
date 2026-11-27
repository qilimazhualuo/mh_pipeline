<script setup lang="ts">
defineOptions({ name: 'sub-app' })

import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { bus, startApp } from 'wujie'
import { THEME_CHANGE_EVENT } from 'shared/theme/sync'
import { useLayoutStore } from '@/stores/layout'

const route = useRoute()
const layout = useLayoutStore()
const containerRef = ref<HTMLDivElement>()
const loading = ref(true)
const ready = ref(false)
const frameHeight = ref(640)

const pathSegments = computed(() => route.path.split('/').filter(Boolean))
const appName = computed(() => pathSegments.value[0] ?? '')
const childPath = computed(() => {
  const rest = pathSegments.value.slice(1)
  return rest.length ? `/${rest.join('/')}` : '/'
})
const appUrl = computed(() => `/${appName.value}/`)

const emitRoute = (path: string) => {
  if (!appName.value) return
  bus.$emit(`${appName.value}-route-change`, path)
}

const onHeight = (height: unknown) => {
  if (typeof height === 'number' && height > 0) {
    frameHeight.value = Math.ceil(height)
  }
}

const start = async () => {
  if (!containerRef.value || !appName.value) {
    loading.value = false
    return
  }
  loading.value = true
  bus.$on(`${appName.value}-height`, onHeight)
  try {
    await startApp({
      name: appName.value,
      url: appUrl.value,
      el: containerRef.value,
      sync: false,
      alive: true,
      fiber: false,
      props: {
        initialPath: childPath.value,
        // 对齐 monoRepo themeKey：这里传完整主题快照
        theme: { ...layout.themeSnapshot }
      }
    })
    ready.value = true
    emitRoute(childPath.value)
    bus.$emit(THEME_CHANGE_EVENT, { ...layout.themeSnapshot })
  } finally {
    loading.value = false
  }
}

watch(childPath, (path) => {
  if (ready.value) emitRoute(path)
})

onMounted(() => {
  void start()
})

onUnmounted(() => {
  if (appName.value) {
    bus.$off(`${appName.value}-height`, onHeight)
  }
})
</script>

<template>
  <div class="sub-app relative w-full" :style="{ minHeight: frameHeight + 'px' }">
    <div
      v-if="loading"
      class="absolute inset-0 z-10 flex items-center justify-center text-sm"
      style="color: var(--text-muted); background: transparent"
    >
      正在接入应用 · {{ appName }}
    </div>
    <div
      ref="containerRef"
      class="sub-app__host w-full"
      :style="{ height: frameHeight + 'px' }"
    />
  </div>
</template>

<style scoped>
.sub-app__host :deep(wujie-app),
.sub-app__host :deep(iframe) {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  background: transparent;
}
</style>
