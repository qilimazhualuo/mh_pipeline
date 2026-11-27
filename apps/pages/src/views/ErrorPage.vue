<script setup lang="ts">
import ErrorState from 'shared/components/common/ErrorState.vue'
</script>

<template>
  <ErrorState
    code="500"
    icon="pi pi-server"
    title="Something went wrong on our side"
    description="The request could not be completed. The error has been logged and the team has been notified. Try again in a moment."
  />
</template>
