<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    series: number[]
    tone?: 'sky' | 'amber' | 'emerald' | 'violet'
    height?: number
  }>(),
  { tone: 'sky', height: 56 }
)

const palette = {
  sky: { stroke: '#3b82f6', from: 'rgba(59,130,246,.45)', to: 'rgba(59,130,246,0)' },
  amber: { stroke: '#f59e0b', from: 'rgba(245,158,11,.45)', to: 'rgba(245,158,11,0)' },
  emerald: { stroke: '#10b981', from: 'rgba(16,185,129,.45)', to: 'rgba(16,185,129,0)' },
  violet: { stroke: '#8b5cf6', from: 'rgba(139,92,246,.45)', to: 'rgba(139,92,246,0)' }
}

const w = 320
const c = computed(() => palette[props.tone])
const uid = Math.random().toString(36).slice(2, 7)

const points = computed(() => {
  const s = props.series.length ? props.series : [0, 0]
  const min = Math.min(...s)
  const max = Math.max(...s)
  const span = max - min || 1
  const step = w / (s.length - 1)
  return s.map((v, i) => ({ x: i * step, y: props.height - 6 - ((v - min) / span) * (props.height - 16) }))
})

/** Smooth path with quadratic midpoints. */
const linePath = computed(() => {
  const p = points.value
  if (p.length < 2) return ''
  let d = `M ${p[0].x} ${p[0].y}`
  for (let i = 1; i < p.length; i++) {
    const prev = p[i - 1]
    const cur = p[i]
    const cx = (prev.x + cur.x) / 2
    d += ` Q ${cx} ${prev.y} ${cx} ${(prev.y + cur.y) / 2} Q ${cx} ${cur.y} ${cur.x} ${cur.y}`
  }
  return d
})

const areaPath = computed(() => `${linePath.value} L ${w} ${props.height} L 0 ${props.height} Z`)
</script>

<template>
  <svg :viewBox="`0 0 ${w} ${height}`" preserveAspectRatio="none" class="block w-full" :style="{ height: height + 'px' }">
    <defs>
      <linearGradient :id="`spark-${uid}`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" :stop-color="c.from" />
        <stop offset="100%" :stop-color="c.to" />
      </linearGradient>
    </defs>
    <path :d="areaPath" :fill="`url(#spark-${uid})`" />
    <path :d="linePath" fill="none" :stroke="c.stroke" stroke-width="2" stroke-linecap="round" />
  </svg>
</template>
