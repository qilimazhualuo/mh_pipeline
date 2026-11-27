<script setup lang="ts">
import { onMounted } from 'vue'
import Toast from 'primevue/toast'
import ConfirmDialog from 'primevue/confirmdialog'
import { useMenuStore } from '@/stores/menu'
import { useUserStore } from '@/stores/user'

const menuStore = useMenuStore()
const userStore = useUserStore()

onMounted(() => {
  menuStore.load()
  userStore.load()
})
</script>

<template>
  <router-view />
  <Toast position="top-right" />
  <ConfirmDialog />
</template>
