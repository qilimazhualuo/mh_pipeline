<script setup lang="ts">
withDefaults(defineProps<{ size?: number; variant?: 'dark' | 'light' }>(), {
  size: 34,
  variant: 'dark'
})
</script>

<template>
  <span
    class="inline-flex items-center justify-center rounded-full shrink-0"
    :class="variant === 'dark' ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'"
    :style="{ width: size + 'px', height: size + 'px' }"
  >
    <svg :width="size * 0.52" :height="size * 0.52" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 5.5 12 19l8-13.5" :stroke="variant === 'dark' ? '#fff' : '#0f172a'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </span>
</template>
