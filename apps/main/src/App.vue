<script setup lang="ts">
import { onMounted, watch } from 'vue'
import Toast from 'primevue/toast'
import ConfirmDialog from 'primevue/confirmdialog'
import { bus } from 'wujie'
import { THEME_CHANGE_EVENT } from 'shared/theme/sync'
import { useLayoutStore } from '@/stores/layout'
import { useMenuStore } from '@/stores/menu'
import { useUserStore } from '@/stores/user'

const menuStore = useMenuStore()
const userStore = useUserStore()
const layout = useLayoutStore()

onMounted(() => {
  menuStore.load()
  userStore.load()
})

// 对齐 monoRepo：主题变更通过无界 bus 广播给所有子应用
watch(
  () => layout.themeSnapshot,
  (theme) => {
    bus.$emit(THEME_CHANGE_EVENT, theme)
  },
  { deep: true }
)
</script>

<template>
  <router-view />
  <Toast position="top-right" />
  <ConfirmDialog />
</template>
