<script setup lang="ts">
defineProps<{ title: string; subtitle?: string }>()
</script>

<template>
  <section class="app-card p-4">
    <div class="mb-3">
      <h2 class="card-title">{{ title }}</h2>
      <p v-if="subtitle" class="card-sub">{{ subtitle }}</p>
    </div>
    <slot />
  </section>
</template>
