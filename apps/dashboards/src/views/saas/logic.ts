import {
  acquisitionLabels,
  blogPager,
  organicCounts,
  profileCompletion,
  referralCounts,
  revenueDelta,
  revenueLabels,
  revenueSeries,
  saasCustomers,
  saasOnboarding,
  saasPosts,
  saasRange,
  saasRegions,
  saasRoles,
  saasStats,
  saasTimeline
} from '@/views/saas/data'
import { useLayoutStore } from 'shared/stores/layout'
import type { ChartData, ChartOptions, ScriptableContext } from 'chart.js'
import { computed } from 'vue'

const ringRadius = 52
const ringCircumference = 2 * Math.PI * ringRadius

function revenueFill(ctx: ScriptableContext<'line'>) {
  const { chart } = ctx
  const gradient = chart.ctx.createLinearGradient(0, 0, 0, chart.height)
  gradient.addColorStop(0, 'rgba(14,165,233,.28)')
  gradient.addColorStop(1, 'rgba(14,165,233,.02)')
  return gradient
}

/** 把 SaaS 数据整理成完成度、获客图和收入图。 */
export function useSaas() {
  const layout = useLayoutStore()
  const isDark = computed(() => layout.dark)

  const acquisitionData = computed(
    () =>
      ({
        labels: acquisitionLabels,
        datasets: [
          {
            type: 'bar' as const,
            label: 'Referral',
            data: referralCounts,
            backgroundColor: isDark.value ? '#334155' : '#e2e8f0',
            hoverBackgroundColor: isDark.value ? '#475569' : '#cbd5e1',
            borderRadius: 4,
            barThickness: 16
          },
          {
            type: 'line' as const,
            label: 'Organic',
            data: organicCounts,
            borderColor: '#10b981',
            backgroundColor: '#10b981',
            borderWidth: 2,
            pointRadius: 0,
            pointHoverRadius: 4,
            tension: 0.35,
            fill: false
          }
        ]
      }) as unknown as ChartData<'bar'>
  )

  const acquisitionOptions = computed<ChartOptions<'bar'>>(() => ({
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: {
        position: 'bottom',
        align: 'end',
        labels: { boxWidth: 8, boxHeight: 8, usePointStyle: true, pointStyle: 'rectRounded', padding: 14, color: isDark.value ? '#98a6ba' : '#8a95a5' }
      },
      tooltip: {
        backgroundColor: '#0f172a',
        padding: 10,
        cornerRadius: 8,
        titleFont: { size: 11 },
        bodyFont: { size: 11 }
      }
    },
    scales: {
      x: { grid: { display: false }, border: { display: false }, ticks: { font: { size: 10.5 } } },
      y: {
        beginAtZero: true,
        max: 7000,
        grid: { color: isDark.value ? '#22304a' : '#eef2f7', drawTicks: false },
        border: { display: false },
        ticks: { stepSize: 1000, callback: (value) => `${Number(value) / 1000}k`, font: { size: 10.5 }, padding: 6 }
      }
    }
  }))

  const revenueData = computed<ChartData<'line'>>(() => ({
    labels: revenueLabels,
    datasets: revenueSeries.map((series, index) => ({
      label: series.label,
      data: series.values,
      borderColor: series.color,
      backgroundColor: index === 0 ? revenueFill : series.color,
      fill: index === 0,
      tension: 0.4,
      borderWidth: 2,
      pointRadius: 0
    }))
  }))

  const revenueOptions = computed<ChartOptions<'line'>>(() => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { backgroundColor: '#0f172a', padding: 10, cornerRadius: 8 } },
    scales: {
      x: { grid: { display: false }, border: { display: false } },
      y: {
        beginAtZero: true,
        max: 100,
        grid: { color: isDark.value ? '#22304a' : '#eef2f7', drawTicks: false },
        border: { display: false },
        ticks: { stepSize: 10, padding: 6 }
      }
    }
  }))

  const ringDash = computed(() => `${(profileCompletion / 100) * ringCircumference} ${ringCircumference}`)

  return {
    range: saasRange,
    stats: saasStats,
    acquisitionData,
    acquisitionOptions,
    customers: saasCustomers,
    ringRadius,
    ringDash,
    completion: profileCompletion,
    onboarding: saasOnboarding,
    roles: saasRoles,
    regions: saasRegions,
    posts: saasPosts,
    blogPager,
    timeline: saasTimeline,
    revenueData,
    revenueOptions,
    revenueDelta
  }
}
