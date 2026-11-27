<script setup lang="ts">
import ErrorState from 'shared/components/common/ErrorState.vue'
</script>

<template>
  <ErrorState
    code="403"
    icon="pi pi-lock"
    title="You don’t have access to this page"
    description="Your role does not include the permission required for this area. Ask a workspace administrator to grant access."
  />
</template>
