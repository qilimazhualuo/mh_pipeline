import {
  packingNote,
  salesBuyers,
  salesChannels,
  salesLeaders,
  salesMetrics,
  salesNotes,
  salesOrders,
  salesPartners,
  salesPeriods,
  salesSegments,
  shelfTabs,
  shelves,
  weekLabels,
  weekSeries,
  weekSummary,
  type ShelfId
} from '@/views/sales/data'
import { useLayoutStore } from 'shared/stores/layout'
import type { ChartData, ChartOptions } from 'chart.js'
import { computed, ref } from 'vue'

/** 销售看板的筛选、问候和图表配置。 */
export function useSales() {
  const layout = useLayoutStore()
  const isDark = computed(() => layout.dark)
  const now = new Date()
  const hello = now.getHours() < 12 ? '早上好' : now.getHours() < 18 ? '下午好' : '晚上好'
  const dateLabel = now.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' })

  const segment = ref(salesSegments[0])
  const period = ref(salesPeriods[0])
  const shelf = ref<ShelfId>(shelfTabs[0].id)
  const shelfItems = computed(() => shelves[shelf.value])

  const weekData = computed<ChartData<'bar'>>(() => ({
    labels: weekLabels,
    datasets: weekSeries.map((series) => ({
      label: series.label,
      data: series.values,
      backgroundColor: series.color,
      borderRadius: 5,
      maxBarThickness: 10
    }))
  }))

  const weekOptions = computed<ChartOptions<'bar'>>(() => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { backgroundColor: '#0f172a', cornerRadius: 8, padding: 10 }
    },
    scales: {
      x: { stacked: true, grid: { display: false }, border: { display: false } },
      y: {
        stacked: true,
        beginAtZero: true,
        grid: { color: isDark.value ? '#22304a' : '#eef2f7', drawTicks: false },
        border: { display: false },
        ticks: { display: false }
      }
    }
  }))

  function jumpToNotes() {
    document.getElementById('desk-notes')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return {
    hello,
    dateLabel,
    segments: salesSegments,
    periods: salesPeriods,
    segment,
    period,
    shelf,
    shelfTabs,
    shelfItems,
    metrics: salesMetrics,
    orders: salesOrders,
    messages: salesNotes,
    weekSeries,
    weekData,
    weekOptions,
    weekSummary,
    channels: salesChannels,
    packingNote,
    leaders: salesLeaders,
    buyers: salesBuyers,
    partners: salesPartners,
    jumpToNotes
  }
}
