<script setup lang="ts">
import { useSales } from '@/views/sales/logic'
import { Bar } from 'vue-chartjs'

const {
  hello,
  dateLabel,
  segments,
  periods,
  segment,
  period,
  shelf,
  shelfTabs,
  shelfItems,
  metrics,
  orders,
  messages,
  weekSeries,
  weekData,
  weekOptions,
  weekSummary,
  channels,
  packingNote,
  leaders,
  buyers,
  partners,
  jumpToNotes
} = useSales()
</script>

<template>
  <div class="relative">
    <nav class="mb-4 flex items-center gap-2 text-[14.5px]" style="color: var(--text-muted)">
      <router-link to="/saas" class="hover:text-slate-700" style="color: var(--text-body)">
        <i class="pi pi-home text-[14px]" />
      </router-link>
      <span>/</span>
      <span style="color: var(--text-body)">销售</span>
    </nav>

    <div class="mb-4 flex flex-wrap items-center gap-4">
      <span class="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-[19px] font-semibold text-emerald-800 ring-4 ring-[var(--sheet-bg)] dark:bg-emerald-950 dark:text-emerald-200">G</span>
      <div>
        <h1 class="text-[29px] font-semibold leading-none tracking-[-0.03em]">
          {{ hello }}, <span class="font-bold">Gene</span>
        </h1>
        <p class="mt-1 text-[15px]" style="color: var(--text-muted)">{{ dateLabel }}</p>
      </div>
    </div>

    <div class="mb-4 flex flex-wrap gap-3">
      <label class="sheet-field w-[180px]">
        <select v-model="segment">
          <option v-for="item in segments" :key="item">{{ item }}</option>
        </select>
        <i class="pi pi-chevron-down pointer-events-none absolute right-3 text-[12px]" style="color: var(--text-muted)" />
      </label>
      <label class="sheet-field w-[200px]">
        <select v-model="period">
          <option v-for="item in periods" :key="item">{{ item }}</option>
        </select>
        <i class="pi pi-calendar pointer-events-none absolute right-3 text-[14px]" style="color: var(--text-muted)" />
      </label>
    </div>

    <section class="app-card grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
      <div
        v-for="(m, i) in metrics"
        :key="m.label"
        class="flex items-center gap-3 px-5 py-4"
        :class="i > 0 ? 'xl:border-l' : ''"
        :style="i > 0 ? { borderColor: 'var(--divider)' } : {}"
      >
        <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full" :class="m.tint">
          <i :class="m.icon" class="text-[17px]" />
        </span>
        <div class="min-w-0">
          <p class="text-[14px]" style="color: var(--text-muted)">{{ m.label }}</p>
          <p class="text-[29px] font-semibold leading-none tracking-[-0.03em]" style="color: var(--text-strong)">{{ m.value }}</p>
        </div>
        <span class="ml-auto pill" :class="m.up ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-600'">
          <i :class="m.up ? 'pi pi-arrow-up' : 'pi pi-arrow-down'" class="text-[10px]" />
          {{ m.delta }}
        </span>
      </div>
    </section>

    <div class="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-12">
      <section class="app-card p-5 xl:col-span-7">
        <div class="mb-4 flex items-center justify-between gap-3">
          <h2 class="text-[19px] font-semibold">品类亮点</h2>
          <div class="flex gap-1 rounded-full p-1" style="background: var(--app-bg)">
            <button
              v-for="tab in shelfTabs"
              :key="tab.id"
              class="rounded-full px-3 py-1 text-[14px]"
              :class="shelf === tab.id ? 'font-semibold shadow-sm' : ''"
              :style="shelf === tab.id ? { background: 'var(--card-bg)', color: 'var(--text-strong)' } : { color: 'var(--text-muted)' }"
              @click="shelf = tab.id"
            >
              {{ tab.label }}
            </button>
          </div>
        </div>
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div v-for="item in shelfItems" :key="item.name" class="flex items-center gap-3 rounded-xl p-2">
            <span class="h-14 w-14 shrink-0 rounded-2xl" :style="{ background: item.swatch }" />
            <div class="min-w-0 flex-1">
              <p class="truncate text-[16px] font-semibold" style="color: var(--text-strong)">{{ item.name }}</p>
              <p class="text-[14px]" style="color: var(--text-muted)">{{ item.group }}</p>
            </div>
            <span class="text-[14px] font-semibold text-emerald-600">{{ item.delta }}</span>
          </div>
        </div>
      </section>

      <section class="app-card overflow-hidden xl:col-span-5">
        <div class="flex items-center justify-between px-5 pb-2 pt-5">
          <h2 class="text-[19px] font-semibold">最近订单</h2>
          <span class="text-[14px]" style="color: var(--text-muted)">{{ period }}</span>
        </div>
        <table class="w-full text-left">
          <thead>
            <tr class="text-[13px] uppercase tracking-wide" style="color: var(--text-muted)">
              <th class="px-5 py-2 font-semibold">商品</th>
              <th class="px-2 py-2 font-semibold">品类</th>
              <th class="px-5 py-2 text-right font-semibold">价格</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in orders" :key="row.name" class="border-t" :style="{ borderColor: 'var(--divider)' }">
              <td class="px-5 py-2.5">
                <span class="flex items-center gap-2.5">
                  <span class="h-8 w-8 shrink-0 rounded-lg" :style="{ background: row.swatch }" />
                  <span class="text-[15px] font-medium" style="color: var(--text-strong)">{{ row.name }}</span>
                </span>
              </td>
              <td class="px-2 text-[14.5px]" style="color: var(--text-body)">{{ row.group }}</td>
              <td class="px-5 text-right text-[15px] font-semibold" style="color: var(--text-strong)">{{ row.price }}</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>

    <div class="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-12">
      <section id="desk-notes" class="app-card flex flex-col p-5 xl:col-span-5">
        <h2 class="mb-3 text-[19px] font-semibold">工作备注</h2>
        <div class="space-y-3">
          <div v-for="note in messages" :key="note.name + note.ago" :class="note.side === 'right' ? 'ml-8' : 'mr-8'">
            <p class="mb-1 text-[13px]" style="color: var(--text-muted)">
              <span class="font-semibold" style="color: var(--text-strong)">{{ note.name }}</span>
              · {{ note.ago }}
            </p>
            <p class="rounded-2xl px-3 py-2 text-[14.5px] leading-snug" :style="{ background: 'var(--app-bg)', color: 'var(--text-body)' }">
              {{ note.text }}
            </p>
          </div>
        </div>
      </section>

      <section class="app-card p-5 xl:col-span-4">
        <h2 class="text-[19px] font-semibold">本周回顾</h2>
        <p class="mt-3 text-[14px]" style="color: var(--text-muted)">本周成交</p>
        <p class="text-[33px] font-semibold leading-none tracking-[-0.03em]" style="color: var(--text-strong)">{{ weekSummary.amount }}</p>
        <p class="mt-1 text-[14px] font-semibold text-emerald-600">{{ weekSummary.delta }}</p>
        <div class="mt-3 flex gap-3 text-[13px]" style="color: var(--text-muted)">
          <span v-for="series in weekSeries" :key="series.label" class="flex items-center gap-1.5">
            <i class="h-2 w-2 rounded-full" :style="{ background: series.color }" /> {{ series.label }}
          </span>
        </div>
        <div class="mt-3 h-[180px]"><Bar :data="weekData" :options="weekOptions" /></div>
      </section>

      <section class="app-card p-5 xl:col-span-3">
        <h2 class="mb-4 text-[19px] font-semibold">销售去向</h2>
        <div v-for="ch in channels" :key="ch.label" class="mb-3">
          <div class="mb-1 flex items-center justify-between text-[14px]">
            <span style="color: var(--text-body)">{{ ch.label }}</span>
            <span class="font-semibold" style="color: var(--text-strong)">{{ ch.pct }}%</span>
          </div>
          <div class="h-1.5 overflow-hidden rounded-full" style="background: var(--app-bg)">
            <div class="h-full rounded-full bg-emerald-500" :style="{ width: ch.pct + '%' }" />
          </div>
        </div>
        <div class="mt-4 rounded-2xl p-3" style="background: var(--app-bg)">
          <p class="text-[15px] font-semibold" style="color: var(--text-strong)">{{ packingNote.title }}</p>
          <p class="mt-1 text-[14px] leading-snug" style="color: var(--text-muted)">
            {{ packingNote.text }}
          </p>
        </div>
      </section>
    </div>

    <div class="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
      <section class="app-card p-5">
        <h2 class="mb-2 text-[19px] font-semibold">领先商品</h2>
        <div v-for="item in leaders" :key="item.name" class="flex items-center justify-between border-b py-2.5 last:border-0" :style="{ borderColor: 'var(--divider)' }">
          <div>
            <p class="text-[15px] font-medium" style="color: var(--text-strong)">{{ item.name }}</p>
            <p class="text-[13.5px]" style="color: var(--text-muted)">{{ item.group }}</p>
          </div>
        </div>
      </section>

      <section class="app-card p-5">
        <div class="mb-2 flex items-center justify-between">
          <h2 class="text-[19px] font-semibold">买家备注</h2>
          <button class="text-[14px] font-semibold text-emerald-600">添加</button>
        </div>
        <div v-for="person in buyers" :key="person.name" class="flex items-center gap-3 border-b py-2.5 last:border-0" :style="{ borderColor: 'var(--divider)' }">
          <span class="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-[13px] font-semibold" style="color: var(--text-strong)">
            {{ person.name.slice(0, 1) }}
          </span>
          <span class="flex-1 text-[15px]" style="color: var(--text-body)">{{ person.name }}</span>
          <span class="text-[13px]" style="color: var(--text-muted)">{{ person.ago }}</span>
        </div>
      </section>

      <section class="app-card p-5">
        <div class="mb-2 flex items-center justify-between">
          <h2 class="text-[19px] font-semibold">合作线索</h2>
          <button class="text-[14px] font-semibold text-emerald-600">添加</button>
        </div>
        <div v-for="person in partners" :key="person.name" class="flex items-center gap-3 border-b py-2.5 last:border-0" :style="{ borderColor: 'var(--divider)' }">
          <span class="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-[13px] font-semibold text-emerald-700">
            {{ person.name.slice(0, 1) }}
          </span>
          <span class="flex-1 text-[15px]" style="color: var(--text-body)">{{ person.name }}</span>
          <span class="text-[13px]" style="color: var(--text-muted)">{{ person.ago }}</span>
        </div>
      </section>
    </div>

    <button
      class="fixed bottom-6 right-6 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white shadow-pop"
      title="工作备注"
      @click="jumpToNotes"
    >
      <i class="pi pi-comments text-[19px]" />
    </button>
  </div>
</template>
