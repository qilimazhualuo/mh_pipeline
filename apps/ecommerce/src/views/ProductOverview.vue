<script setup lang="ts">
import { computed } from 'vue'
import { Bar } from 'vue-chartjs'
import { useLayoutStore } from 'shared/stores/layout'
import type { ChartData, ChartOptions } from 'chart.js'
import PageHeader from 'shared/components/common/PageHeader.vue'
import StatCard from 'shared/components/dashboard/StatCard.vue'

const layout = useLayoutStore()
const isDark = computed(() => layout.dark)
const kpis = [
  { label: 'Gross Revenue', value: '$412,880', icon: 'pi pi-dollar', tone: 'emerald' as const, delta: '+14.2%', series: [24, 30, 28, 40, 36, 48, 44, 58, 52, 66] },
  { label: 'Orders', value: '3,842', icon: 'pi pi-shopping-bag', tone: 'sky' as const, delta: '+6.8%', series: [18, 24, 22, 30, 26, 34, 30, 40, 36, 46] },
  { label: 'Avg. Order Value', value: '$107.40', icon: 'pi pi-chart-line', tone: 'violet' as const, delta: '+2.3%', series: [30, 28, 34, 32, 38, 35, 42, 39, 46, 43] },
  { label: 'Return Rate', value: '2.8%', icon: 'pi pi-replay', tone: 'amber' as const, delta: '-0.4%', series: [40, 36, 38, 32, 34, 30, 32, 28, 30, 26] }
]

const salesData: ChartData<'bar'> = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
  datasets: [
    { label: 'Revenue', data: [42, 48, 44, 58, 54, 66, 72], backgroundColor: '#10b981', borderRadius: 4, barThickness: 14 },
    { label: 'Last year', data: [34, 38, 36, 42, 40, 48, 52], backgroundColor: () => (isDark.value ? '#334155' : '#e2e8f0'), borderRadius: 4, barThickness: 14 }
  ]
}
const salesOptions = computed<ChartOptions<'bar'>>(() => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { position: 'bottom', align: 'end', labels: { boxWidth: 8, boxHeight: 8, usePointStyle: true, pointStyle: 'rectRounded', padding: 14 } },
    tooltip: { backgroundColor: '#0f172a', cornerRadius: 8, padding: 10 }
  },
  scales: {
    x: { grid: { display: false }, border: { display: false } },
    y: { beginAtZero: true, grid: { color: isDark.value ? '#22304a' : '#eef2f7', drawTicks: false }, border: { display: false }, ticks: { stepSize: 20, callback: (v) => `$${v}k`, padding: 6 } }
  }
}))

const products = [
  { n: 'Aero Wireless Headphones', c: 'Audio', p: 249, stock: 128, sold: 842, img: 'https://picsum.photos/seed/prod1/120/120' },
  { n: 'Meridian Desk Lamp', c: 'Lighting', p: 89, stock: 42, sold: 618, img: 'https://picsum.photos/seed/prod2/120/120' },
  { n: 'Kraft Travel Backpack', c: 'Bags', p: 159, stock: 8, sold: 512, img: 'https://picsum.photos/seed/prod3/120/120' },
  { n: 'Slate Mechanical Keyboard', c: 'Peripherals', p: 179, stock: 64, sold: 486, img: 'https://picsum.photos/seed/prod4/120/120' }
]

const orders = [
  { id: '#ORD-8842', c: 'Amelia Hart', t: '2 min ago', v: 348, s: 'Processing' },
  { id: '#ORD-8841', c: 'Marcus Lee', t: '18 min ago', v: 89, s: 'Shipped' },
  { id: '#ORD-8840', c: 'Priya Nair', t: '1h ago', v: 428, s: 'Delivered' },
  { id: '#ORD-8839', c: 'Tom Mathias', t: '3h ago', v: 179, s: 'Delivered' },
  { id: '#ORD-8838', c: 'Sofia Alvarez', t: '5h ago', v: 96, s: 'Refunded' }
]

const badge = (s: string) =>
  s === 'Delivered' ? 'bg-emerald-50 text-emerald-700' : s === 'Shipped' ? 'bg-sky-50 text-sky-700' : s === 'Processing' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'
</script>

<template>
  <div>
    <PageHeader title="Product Overview" subtitle="Store performance for the last 30 days." eyebrow="E-commerce">
      <template #actions>
        <button class="btn-ghost h-9 text-[13.5px]"><i class="pi pi-calendar text-[12px]" /> Last 30 days</button>
        <button class="btn-brand h-9 text-[13.5px]"><i class="pi pi-download text-[12px]" /> Export</button>
      </template>
    </PageHeader>

    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard v-for="k in kpis" :key="k.label" v-bind="k" />
    </div>

    <div class="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
      <section class="app-card p-4 xl:col-span-8">
        <div class="mb-3 flex items-center justify-between">
          <div>
            <h2 class="card-title">Revenue</h2>
            <p class="card-sub">Compared with the same period last year</p>
          </div>
          <span class="pill bg-emerald-50 text-emerald-700">+14.2%</span>
        </div>
        <div class="h-[276px]"><Bar :data="salesData" :options="salesOptions" /></div>
      </section>

      <section class="app-card p-4 xl:col-span-4">
        <h2 class="card-title mb-2">Low stock</h2>
        <div v-for="p in [
          { n: 'Kraft Travel Backpack', s: 8, max: 100, img: 'prod3' },
          { n: 'Linen Notebook A5', s: 14, max: 100, img: 'prod5' },
          { n: 'Copper Pendant Light', s: 21, max: 100, img: 'prod6' }
        ]" :key="p.n" class="mb-2.5 rounded-lg border p-2" :style="{ borderColor: 'var(--card-border)' }">
          <div class="flex items-center gap-2">
            <img :src="`https://picsum.photos/seed/${p.img}/60/60`" class="h-8 w-8 rounded-md object-cover" alt="" />
            <p class="flex-1 truncate text-[12.5px] font-medium" style="color: var(--text-strong)">{{ p.n }}</p>
            <span class="text-[11.5px] font-semibold text-rose-500">{{ p.s }} left</span>
          </div>
          <div class="mt-1.5 h-1 overflow-hidden rounded-full" style="background: var(--app-bg)">
            <div class="h-full rounded-full bg-rose-400" :style="{ width: p.s + '%' }" />
          </div>
        </div>
        <router-link to="/products" class="mt-1 flex items-center gap-1 text-[12px] font-semibold text-emerald-600">Manage inventory <i class="pi pi-arrow-right text-[9px]" /></router-link>
      </section>
    </div>

    <div class="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
      <section class="app-card overflow-hidden xl:col-span-7">
        <div class="flex items-center justify-between p-4 pb-2">
          <h2 class="card-title">Best sellers</h2>
          <span class="text-[11.5px]" style="color: var(--text-muted)">By units sold</span>
        </div>
        <table class="w-full text-left text-[13px]">
          <thead>
            <tr class="border-b text-[10.5px] uppercase tracking-wide" :style="{ borderColor: 'var(--divider)', color: 'var(--text-muted)' }">
              <th class="px-4 py-2 font-bold">Product</th>
              <th class="px-2 py-2 font-bold">Stock</th>
              <th class="px-2 py-2 text-right font-bold">Sold</th>
              <th class="px-4 py-2 text-right font-bold">Price</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in products" :key="p.n" class="border-b last:border-0" :style="{ borderColor: 'var(--divider)' }">
              <td class="px-4 py-2">
                <div class="flex items-center gap-2">
                  <img :src="p.img" class="h-8 w-8 rounded-md object-cover" alt="" />
                  <div class="min-w-0">
                    <p class="truncate font-medium" style="color: var(--text-strong)">{{ p.n }}</p>
                    <p class="text-[10.5px]" style="color: var(--text-muted)">{{ p.c }}</p>
                  </div>
                </div>
              </td>
              <td class="px-2 py-2">
                <span class="text-[12px]" :class="p.stock < 20 ? 'text-rose-500 font-semibold' : ''" :style="p.stock < 20 ? {} : { color: 'var(--text-body)' }">{{ p.stock }}</span>
              </td>
              <td class="px-2 py-2 text-right" style="color: var(--text-body)">{{ p.sold }}</td>
              <td class="px-4 py-2 text-right font-semibold" style="color: var(--text-strong)">${{ p.p }}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section class="app-card p-4 xl:col-span-5">
        <div class="mb-2 flex items-center justify-between">
          <h2 class="card-title">Recent orders</h2>
          <router-link to="/orders" class="text-[11.5px] font-semibold text-emerald-600">View all</router-link>
        </div>
        <div v-for="o in orders" :key="o.id" class="flex items-center gap-2 border-b py-2 last:border-0" :style="{ borderColor: 'var(--divider)' }">
          <div class="min-w-0 flex-1">
            <p class="text-[12.5px] font-semibold" style="color: var(--text-strong)">{{ o.id }}</p>
            <p class="truncate text-[11px]" style="color: var(--text-muted)">{{ o.c }} · {{ o.t }}</p>
          </div>
          <span class="text-[12.5px] font-semibold" style="color: var(--text-body)">${{ o.v }}</span>
          <span class="pill w-[74px] justify-center" :class="badge(o.s)">{{ o.s }}</span>
        </div>
      </section>
    </div>
  </div>
</template>
