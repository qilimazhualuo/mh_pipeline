<script setup lang="ts">
import ErrorState from 'shared/components/common/ErrorState.vue'
</script>

<template>
  <ErrorState
    code="404"
    icon="pi pi-search"
    title="This page doesn’t exist"
    description="The link may be outdated, or the page may have moved. Check the address or return to the dashboard."
  />
</template>
