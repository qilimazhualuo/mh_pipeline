import {
  analyticsKpis,
  countries,
  devices,
  liveVisitors,
  topPages,
  trafficDelta,
  trafficLabels,
  trafficPrevious,
  trafficSessions
} from '@/views/analytics/data'
import { useLayoutStore } from 'shared/stores/layout'
import type { ChartData, ChartOptions, ScriptableContext } from 'chart.js'
import { computed } from 'vue'

function sessionFill(ctx: ScriptableContext<'line'>) {
  const chart = ctx.chart
  const gradient = chart.ctx.createLinearGradient(0, 0, 0, chart.height)
  gradient.addColorStop(0, 'rgba(16,185,129,.28)')
  gradient.addColorStop(1, 'rgba(16,185,129,.01)')
  return gradient
}

/** 把分析数据整理成页面要用的图表配置。 */
export function useAnalytics() {
  const layout = useLayoutStore()
  const isDark = computed(() => layout.dark)

  const trafficData = computed<ChartData<'line'>>(() => ({
    labels: trafficLabels,
    datasets: [
      {
        label: 'Sessions',
        data: trafficSessions,
        borderColor: '#10b981',
        backgroundColor: sessionFill,
        fill: true,
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 0,
        pointHoverRadius: 4
      },
      {
        label: 'Previous week',
        data: trafficPrevious,
        borderColor: isDark.value ? '#475569' : '#cbd5e1',
        borderDash: [4, 4],
        fill: false,
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 0
      }
    ]
  }))

  const trafficOptions = computed<ChartOptions<'line'>>(() => ({
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: { position: 'bottom', align: 'end', labels: { boxWidth: 8, boxHeight: 8, usePointStyle: true, pointStyle: 'line', padding: 14 } },
      tooltip: { backgroundColor: '#0f172a', cornerRadius: 8, padding: 10 }
    },
    scales: {
      x: { grid: { display: false }, border: { display: false } },
      y: {
        beginAtZero: true,
        grid: { color: isDark.value ? '#22304a' : '#eef2f7', drawTicks: false },
        border: { display: false },
        ticks: { stepSize: 3000, callback: (value) => `${Number(value) / 1000}k`, padding: 6 }
      }
    }
  }))

  const deviceData = computed<ChartData<'doughnut'>>(() => ({
    labels: devices.map((item) => item.label),
    datasets: [
      {
        data: devices.map((item) => item.value),
        backgroundColor: devices.map((item) => item.color),
        borderWidth: 0,
        hoverOffset: 4
      }
    ]
  }))

  const deviceOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%',
    plugins: { legend: { display: false }, tooltip: { backgroundColor: '#0f172a', cornerRadius: 8 } }
  }

  const deviceSummary = computed(() => ({
    value: devices[0]?.value ?? 0,
    label: (devices[0]?.label ?? '').toLowerCase()
  }))

  return {
    kpis: analyticsKpis,
    trafficData,
    trafficOptions,
    trafficDelta,
    deviceData,
    deviceOptions,
    devices,
    deviceSummary,
    pages: topPages,
    countries,
    liveVisitors
  }
}
