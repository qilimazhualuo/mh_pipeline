<script setup lang="ts">
import PageHeader from 'shared/components/common/PageHeader.vue'
import StatCard from 'shared/components/dashboard/StatCard.vue'
import { useAnalytics } from '@/views/analytics/logic'
import { Doughnut, Line } from 'vue-chartjs'

const {
  kpis,
  trafficData,
  trafficOptions,
  trafficDelta,
  deviceData,
  deviceOptions,
  devices,
  deviceSummary,
  pages,
  countries,
  liveVisitors
} = useAnalytics()
</script>

<template>
  <div>
    <PageHeader title="Analytics" subtitle="Audience behaviour across acquisition, engagement and retention.">
      <template #actions>
        <button class="btn-ghost h-9 text-[13.5px]"><i class="pi pi-calendar text-[12px]" /> Last 7 days</button>
        <button class="btn-brand h-9 text-[13.5px]"><i class="pi pi-share-alt text-[12px]" /> Share</button>
      </template>
    </PageHeader>

    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard v-for="k in kpis" :key="k.label" v-bind="k" />
    </div>

    <div class="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
      <section class="app-card p-4 xl:col-span-8">
        <div class="mb-3 flex items-center justify-between">
          <div>
            <h2 class="card-title">Traffic Overview</h2>
            <p class="card-sub">Sessions versus previous period</p>
          </div>
          <span class="pill bg-emerald-50 text-emerald-700">{{ trafficDelta }}</span>
        </div>
        <div class="h-[300px]"><Line :data="trafficData" :options="trafficOptions" /></div>
      </section>

      <section class="app-card p-4 xl:col-span-4">
        <h2 class="card-title">Devices</h2>
        <p class="card-sub mb-2">Session share by device type</p>
        <div class="relative mx-auto h-[170px] w-[170px]">
          <Doughnut :data="deviceData" :options="deviceOptions" />
          <div class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span class="text-[19px] font-bold" style="color: var(--text-strong)">{{ deviceSummary.value }}%</span>
            <span class="text-[11px]" style="color: var(--text-muted)">{{ deviceSummary.label }}</span>
          </div>
        </div>
        <div class="mt-3 space-y-2">
          <div v-for="item in devices" :key="item.label" class="flex items-center gap-2">
            <span class="h-2 w-2 rounded-full" :style="{ background: item.color }" />
            <span class="flex-1 text-[12.5px]" style="color: var(--text-body)">{{ item.label }}</span>
            <span class="text-[12.5px] font-semibold" style="color: var(--text-strong)">{{ item.value }}%</span>
          </div>
        </div>
      </section>
    </div>

    <div class="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
      <section class="app-card p-4 xl:col-span-8">
        <h2 class="card-title mb-2">Top Pages</h2>
        <div class="overflow-x-auto">
          <table class="w-full text-left">
            <thead>
              <tr class="text-[11px] uppercase tracking-wide" style="color: var(--text-muted)">
                <th class="pb-2 font-semibold">Page</th>
                <th class="pb-2 text-right font-semibold">Views</th>
                <th class="pb-2 text-right font-semibold">Avg. time</th>
                <th class="pb-2 text-right font-semibold">Bounce</th>
                <th class="pb-2 text-right font-semibold">Trend</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="p in pages" :key="p.path" class="border-t text-[13px]" :style="{ borderColor: 'var(--divider)' }">
                <td class="py-2 font-medium" style="color: var(--text-strong)">{{ p.path }}</td>
                <td class="py-2 text-right" style="color: var(--text-body)">{{ p.views.toLocaleString() }}</td>
                <td class="py-2 text-right" style="color: var(--text-body)">{{ p.avg }}</td>
                <td class="py-2 text-right" style="color: var(--text-body)">{{ p.bounce }}</td>
                <td class="py-2 text-right">
                  <span class="pill" :class="p.trend > 0 ? 'rise' : 'fall'">
                    <i :class="p.trend > 0 ? 'pi pi-arrow-up' : 'pi pi-arrow-down'" class="text-[8px]" />{{ Math.abs(p.trend) }}%
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="app-card p-4 xl:col-span-4">
        <h2 class="card-title mb-2">Top Countries</h2>
        <div v-for="c in countries" :key="c.name" class="mb-2.5">
          <div class="mb-1 flex items-center justify-between text-[12.5px]">
            <span style="color: var(--text-body)">{{ c.flag }} {{ c.name }}</span>
            <span class="font-semibold" style="color: var(--text-strong)">{{ c.sessions }}</span>
          </div>
          <div class="h-1.5 overflow-hidden rounded-full" style="background: var(--app-bg)">
            <div class="h-full rounded-full bg-emerald-500" :style="{ width: c.pct * 2.4 + '%' }" />
          </div>
        </div>
        <div class="mt-4 rounded-xl border p-3" :style="{ borderColor: 'var(--card-border)' }">
          <p class="mb-1 flex items-center gap-1.5 text-[12px] font-semibold" style="color: var(--text-strong)">
            <span class="relative flex h-1.5 w-1.5"><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" /><span class="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" /></span>
            Live now
          </p>
          <p class="text-[23px] font-bold" style="color: var(--text-strong)">{{ liveVisitors }} <span class="text-[12px] font-medium" style="color: var(--text-muted)">active visitors</span></p>
        </div>
      </section>
    </div>
  </div>
</template>
