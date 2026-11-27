<script setup lang="ts">
defineProps<{ title: string; subtitle?: string; eyebrow?: string }>()
</script>

<template>
  <div class="mb-4 flex flex-wrap items-end justify-between gap-3">
    <div>
      <p v-if="eyebrow" class="mb-1 text-[11.5px] font-bold uppercase tracking-[0.1em] text-emerald-600">{{ eyebrow }}</p>
      <h1 class="text-[23px] font-bold tracking-[-0.02em]">{{ title }}</h1>
      <p v-if="subtitle" class="mt-0.5 text-[13.5px]" style="color: var(--text-muted)">{{ subtitle }}</p>
    </div>
    <div class="flex items-center gap-2">
      <slot name="actions" />
    </div>
  </div>
</template>
