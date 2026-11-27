<script setup lang="ts">
import { Bar, Line, Doughnut, Pie } from 'vue-chartjs'
import type { ChartData, ChartOptions } from 'chart.js'
import PageHeader from 'shared/components/common/PageHeader.vue'
import DemoBlock from 'shared/components/common/DemoBlock.vue'
import { chartGrid } from 'shared/charts'

const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']

const barData: ChartData<'bar'> = {
  labels,
  datasets: [
    { label: 'Revenue', data: [42, 48, 44, 58, 54, 66], backgroundColor: '#10b981', borderRadius: 4, barThickness: 16 },
    { label: 'Costs', data: [28, 30, 29, 34, 32, 38], backgroundColor: '#e2e8f0', borderRadius: 4, barThickness: 16 }
  ]
}
const barOptions: ChartOptions<'bar'> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { position: 'bottom', align: 'end', labels: { boxWidth: 8, boxHeight: 8, usePointStyle: true, pointStyle: 'rectRounded', padding: 12 } } },
  scales: { x: { grid: { display: false }, border: { display: false } }, y: { beginAtZero: true, grid: chartGrid, border: { display: false }, ticks: { stepSize: 20 } } }
}

const lineData: ChartData<'line'> = {
  labels,
  datasets: [
    {
      label: 'Sessions',
      data: [1200, 1680, 1420, 2100, 1860, 2480],
      borderColor: '#0ea5e9',
      backgroundColor: (ctx) => {
        const chart = ctx.chart
        const g = chart.ctx.createLinearGradient(0, 0, 0, chart.height)
        g.addColorStop(0, 'rgba(14,165,233,.3)')
        g.addColorStop(1, 'rgba(14,165,233,0)')
        return g
      },
      fill: true,
      tension: 0.4,
      borderWidth: 2,
      pointRadius: 0
    }
  ]
}
const lineOptions: ChartOptions<'line'> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: { x: { grid: { display: false }, border: { display: false } }, y: { beginAtZero: true, grid: chartGrid, border: { display: false } } }
}

const donutData: ChartData<'doughnut'> = {
  labels: ['Direct', 'Organic', 'Referral', 'Social'],
  datasets: [{ data: [38, 27, 21, 14], backgroundColor: ['#10b981', '#38bdf8', '#a78bfa', '#fbbf24'], borderWidth: 0 }]
}
const donutOptions: ChartOptions<'doughnut'> = { responsive: true, maintainAspectRatio: false, cutout: '70%', plugins: { legend: { position: 'bottom', labels: { boxWidth: 8, boxHeight: 8, usePointStyle: true, padding: 10 } } } }

const pieData: ChartData<'pie'> = {
  labels: ['Desktop', 'Mobile', 'Tablet'],
  datasets: [{ data: [58, 34, 8], backgroundColor: ['#0f766e', '#5eead4', '#a7f3d0'], borderWidth: 0 }]
}
const pieOptions: ChartOptions<'pie'> = { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { boxWidth: 8, boxHeight: 8, usePointStyle: true, padding: 10 } } } }
</script>

<template>
  <div>
    <PageHeader title="Chart" subtitle="Chart.js wrappers with the shared palette and grid." eyebrow="UI Kit" />
    <div class="grid grid-cols-1 gap-3 xl:grid-cols-2">
      <DemoBlock title="Bar" subtitle="Grouped columns, 16px thickness">
        <div class="h-[220px]"><Bar :data="barData" :options="barOptions" /></div>
      </DemoBlock>
      <DemoBlock title="Line / area" subtitle="Gradient fill with smooth tension">
        <div class="h-[220px]"><Line :data="lineData" :options="lineOptions" /></div>
      </DemoBlock>
      <DemoBlock title="Doughnut" subtitle="Centre label for the headline value">
        <div class="relative mx-auto h-[200px] w-[200px]">
          <Doughnut :data="donutData" :options="donutOptions" />
          <div class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span class="text-[19px] font-bold" style="color: var(--text-strong)">24.8k</span>
            <span class="text-[10.5px]" style="color: var(--text-muted)">sessions</span>
          </div>
        </div>
      </DemoBlock>
      <DemoBlock title="Pie" subtitle="Use sparingly — parts of a whole">
        <div class="h-[220px]"><Pie :data="pieData" :options="pieOptions" /></div>
      </DemoBlock>
    </div>
  </div>
</template>
