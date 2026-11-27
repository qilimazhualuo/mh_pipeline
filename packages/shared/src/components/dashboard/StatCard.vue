<script setup lang="ts">
import Sparkline from './Sparkline.vue'

withDefaults(
  defineProps<{
    label: string
    value: string
    icon: string
    tone?: 'sky' | 'amber' | 'emerald' | 'violet'
    series: number[]
    delta?: string
  }>(),
  { tone: 'sky' }
)

const tones = {
  sky: { chip: 'text-sky-600 bg-sky-50', value: 'text-sky-500' },
  amber: { chip: 'text-amber-600 bg-amber-50', value: 'text-amber-500' },
  emerald: { chip: 'text-emerald-600 bg-emerald-50', value: 'text-emerald-500' },
  violet: { chip: 'text-violet-600 bg-violet-50', value: 'text-violet-500' }
}
</script>

<template>
  <div class="app-card overflow-hidden">
    <div class="flex items-start justify-between px-5 pb-2 pt-4">
      <div class="flex items-center gap-2">
        <span class="flex h-8 w-8 items-center justify-center rounded-[9px]" :class="tones[tone].chip">
          <i :class="icon" class="text-[14px]" />
        </span>
        <div>
          <p class="text-[11.5px] font-semibold uppercase tracking-[0.05em]" style="color: var(--text-muted)">{{ label }}</p>
          <p class="text-[23px] font-bold leading-tight tracking-[-0.02em]" :class="tones[tone].value">{{ value }}</p>
        </div>
      </div>
      <span v-if="delta" class="pill bg-emerald-50 text-emerald-700">{{ delta }}</span>
    </div>
    <Sparkline :series="series" :tone="tone" :height="54" />
  </div>
</template>
