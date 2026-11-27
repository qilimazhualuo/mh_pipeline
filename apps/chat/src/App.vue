<script setup lang="ts">
import Toast from 'primevue/toast'
import ConfirmDialog from 'primevue/confirmdialog'
import Page from './views/ChatApp.vue'
</script>

<template>
  <Page />
  <Toast position="top-right" />
  <ConfirmDialog />
</template>
