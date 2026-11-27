<script setup lang="ts">
import StatCard from 'shared/components/dashboard/StatCard.vue'
import { useSaas } from '@/views/saas/logic'
import { Bar, Line } from 'vue-chartjs'

const {
  range,
  stats,
  acquisitionData,
  acquisitionOptions,
  customers,
  ringRadius,
  ringDash,
  completion,
  onboarding,
  roles,
  regions,
  posts,
  blogPager,
  timeline,
  revenueData,
  revenueOptions,
  revenueDelta
} = useSaas()
</script>

<template>
  <div>
    <div class="mb-4 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 class="text-[23px] font-bold tracking-[-0.02em]">SaaS Dashboard</h1>
        <p class="mt-0.5 text-[13.5px]" style="color: var(--text-muted)">Subscription performance for the current billing cycle.</p>
      </div>
      <div class="flex items-center gap-2">
        <button class="btn-ghost h-9 text-[13.5px]"><i class="pi pi-calendar text-[12px]" /> {{ range }}</button>
        <button class="btn-brand h-9 text-[13.5px]"><i class="pi pi-download text-[12px]" /> Export</button>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard v-for="s in stats" :key="s.label" v-bind="s" />
    </div>

    <div class="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
      <section class="app-card p-4 xl:col-span-6">
        <div class="mb-3 flex items-center justify-between">
          <div>
            <h2 class="card-title">Acquisition Overview</h2>
            <p class="card-sub">Sessions by channel, last 7 days</p>
          </div>
          <button class="btn-ghost h-8 gap-1.5 px-2.5 text-[12.5px]">
            Last Week <i class="pi pi-angle-down text-[10px]" />
          </button>
        </div>
        <div class="h-[268px]"><Bar :data="acquisitionData" :options="acquisitionOptions" /></div>
      </section>

      <section class="app-card flex flex-col p-4 xl:col-span-3">
        <div class="mb-1 flex items-center justify-between">
          <h2 class="card-title">Latest Customers</h2>
          <i class="pi pi-ellipsis-v text-[12px]" style="color: var(--text-muted)" />
        </div>
        <div class="flex-1">
          <div v-for="c in customers" :key="c.name" class="flex items-center gap-2.5 border-b py-2 last:border-0" :style="{ borderColor: 'var(--divider)' }">
            <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[12px] font-bold" :class="c.tone">{{ c.initials }}</span>
            <div class="min-w-0">
              <p class="truncate text-[13.5px] font-semibold leading-tight" style="color: var(--text-strong)">{{ c.name }}</p>
              <p class="truncate text-[11.5px] leading-tight" style="color: var(--text-muted)">{{ c.role }}</p>
            </div>
          </div>
        </div>
        <button class="mt-3 flex w-full items-center justify-center gap-1.5 rounded-[9px] bg-emerald-500 py-2 text-[13px] font-semibold text-white hover:bg-emerald-600">
          View All <i class="pi pi-arrow-right text-[11px]" />
        </button>
      </section>

      <section class="app-card p-4 xl:col-span-3">
        <div class="mb-2 flex items-center justify-between">
          <h2 class="card-title">Profile Completion</h2>
          <i class="pi pi-question-circle text-[12px]" style="color: var(--text-muted)" />
        </div>
        <div class="relative mx-auto my-1 h-[126px] w-[126px]">
          <svg viewBox="0 0 126 126" class="h-full w-full -rotate-90">
            <circle cx="63" cy="63" :r="ringRadius" fill="none" stroke="#eef2f7" stroke-width="10" />
            <circle cx="63" cy="63" :r="ringRadius" fill="none" stroke="#10b981" stroke-width="10" stroke-linecap="round" :stroke-dasharray="ringDash" />
          </svg>
          <div class="absolute inset-0 flex flex-col items-center justify-center">
            <span class="text-[22px] font-bold" style="color: var(--text-strong)">{{ completion }}%</span>
            <span class="text-[10.5px]" style="color: var(--text-muted)">completed</span>
          </div>
        </div>
        <div class="flex justify-between px-1 text-[11px]" style="color: var(--text-muted)"><span>0%</span><span>100%</span></div>
        <div class="mt-2 space-y-0.5">
          <div v-for="o in onboarding" :key="o.title" class="flex items-start gap-2 rounded-lg px-1.5 py-1.5 hover:bg-slate-50">
            <i :class="o.icon" class="mt-0.5 text-[12px] text-amber-500" />
            <div class="min-w-0">
              <p class="truncate text-[12px] leading-tight" style="color: var(--text-body)">{{ o.title }}</p>
              <button class="text-[11.5px] font-semibold text-sky-600 hover:underline">{{ o.action }}</button>
            </div>
          </div>
        </div>
      </section>
    </div>

    <div class="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-3">
      <section class="app-card p-4">
        <h2 class="card-title mb-2">Trials Leads by Role</h2>
        <div class="mb-1 flex justify-between text-[11px] font-semibold uppercase tracking-wide" style="color: var(--text-muted)">
          <span>Role</span><span>Leads</span>
        </div>
        <div v-for="r in roles" :key="r.role" class="flex items-center justify-between border-b py-[7px] last:border-0" :style="{ borderColor: 'var(--divider)' }">
          <span class="text-[13px]" style="color: var(--text-body)">{{ r.role }}</span>
          <div class="flex items-center">
            <img
              v-for="(a, i) in r.avatars"
              :key="a"
              :src="`https://i.pravatar.cc/40?img=${a}`"
              class="h-[21px] w-[21px] rounded-full border-2 border-white object-cover"
              :style="{ marginLeft: i === 0 ? '0' : '-7px', zIndex: 10 - i }"
              alt=""
            />
            <span class="ml-1.5 text-[12.5px] font-semibold" style="color: var(--text-strong)">+{{ r.leads }}</span>
          </div>
        </div>
      </section>

      <section class="app-card p-4">
        <h2 class="card-title mb-2">Leads by Region</h2>
        <div class="mb-1 flex justify-between text-[11px] font-semibold uppercase tracking-wide" style="color: var(--text-muted)">
          <span>Region</span><span>Leads</span>
        </div>
        <div v-for="r in regions" :key="r.name" class="flex items-center gap-1.5 border-b py-[6px] text-[12.5px] last:border-0" :style="{ borderColor: 'var(--divider)' }">
          <span class="text-[13px]">{{ r.flag }}</span>
          <span class="flex-1 truncate" style="color: var(--text-body)">{{ r.name }}</span>
          <span class="w-7 text-right font-semibold" style="color: var(--text-strong)">{{ r.leads }}</span>
          <span class="flex w-10 items-center justify-end gap-0.5 text-[11px] font-semibold" :class="r.delta > 0 ? 'text-emerald-600' : 'text-rose-500'">
            <i :class="r.delta > 0 ? 'pi pi-arrow-up' : 'pi pi-arrow-down'" class="text-[9px]" />{{ Math.abs(r.delta) }}
          </span>
          <span class="pill w-11 justify-center" :class="r.heat === 'HIGH' ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-500'">{{ r.heat }}</span>
        </div>
      </section>

      <section class="app-card flex flex-col p-4">
        <h2 class="card-title mb-2">Recent Blog Posts</h2>
        <template v-for="(p, idx) in posts" :key="p.title">
          <span class="pill w-fit bg-emerald-50 text-emerald-700">{{ p.tag }}</span>
          <h3 class="mt-1.5 text-[14px] font-semibold leading-snug" style="color: var(--text-strong)">{{ p.title }}</h3>
          <p class="mt-1 text-[11.5px]" style="color: var(--text-muted)"><i class="pi pi-clock text-[10px]" /> {{ p.date }}</p>
          <p class="mt-2 text-[12.5px] leading-relaxed" style="color: var(--text-body)">{{ p.excerpt }}</p>
          <div v-if="idx === 0" class="my-2 border-t" :style="{ borderColor: 'var(--divider)' }" />
        </template>
        <div class="mt-auto flex items-center justify-between pt-2">
          <div class="flex gap-1">
            <button class="flex h-6 w-6 items-center justify-center rounded-full border text-[10px]" :style="{ borderColor: 'var(--card-border)', color: 'var(--text-muted)' }"><i class="pi pi-arrow-left" /></button>
            <button class="flex h-6 w-6 items-center justify-center rounded-full border text-[10px]" :style="{ borderColor: 'var(--card-border)', color: 'var(--text-muted)' }"><i class="pi pi-arrow-right" /></button>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-[11.5px]" style="color: var(--text-muted)">{{ blogPager.index }}</span>
            <div class="flex">
              <img v-for="a in blogPager.avatars" :key="a" :src="`https://i.pravatar.cc/40?img=${a}`" class="h-5 w-5 rounded-full border-2 border-white object-cover" style="margin-left: -6px" alt="" />
            </div>
          </div>
        </div>
      </section>
    </div>

    <div class="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-12">
      <section class="app-card p-4 lg:col-span-5">
        <h2 class="card-title mb-3">Timeline</h2>
        <div class="relative">
          <div class="absolute bottom-2 left-[13px] top-2 w-px" style="background: var(--divider)" />
          <div v-for="(t, i) in timeline" :key="i" class="relative flex gap-3 pb-4">
            <span class="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ring-4 ring-white" :class="t.tone" :style="{ '--tw-ring-color': 'var(--card-bg)' }">
              <i :class="t.icon" class="text-[11px]" />
            </span>
            <div class="min-w-0 flex-1">
              <div class="flex items-start justify-between gap-2">
                <p class="text-[13px] leading-snug" style="color: var(--text-body)">
                  <span class="font-semibold" style="color: var(--text-strong)">{{ t.who }}</span> {{ t.text }}
                </p>
                <span class="shrink-0 text-[11.5px]" style="color: var(--text-muted)">{{ t.time }}</span>
              </div>
              <div v-if="t.quote" class="mt-2 rounded-lg bg-sky-50/70 p-3">
                <div class="flex items-center gap-2">
                  <img :src="`https://i.pravatar.cc/40?img=${t.quote.avatar}`" class="h-6 w-6 rounded-full object-cover" alt="" />
                  <span class="text-[12.5px] font-semibold" style="color: var(--text-strong)">{{ t.quote.name }}</span>
                  <div class="ml-auto flex">
                    <img v-for="a in t.quote.faces" :key="a" :src="`https://i.pravatar.cc/40?img=${a}`" class="h-5 w-5 rounded-full border-2 border-white object-cover" style="margin-left: -6px" alt="" />
                  </div>
                </div>
                <p class="mt-1.5 text-[12.5px] leading-relaxed" style="color: var(--text-body)">{{ t.quote.text }}</p>
                <div class="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-200">
                  <div class="h-full rounded-full bg-emerald-500" :style="{ width: t.quote.progress + '%' }" />
                </div>
              </div>
              <div v-if="t.files" class="mt-1.5 space-y-1">
                <div v-for="f in t.files" :key="f" class="flex items-center gap-2">
                  <span class="flex h-6 w-6 items-center justify-center rounded bg-slate-900 text-[10px] font-bold text-white">F</span>
                  <span class="text-[12px]" style="color: var(--text-body)">{{ f }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button class="mx-auto flex items-center gap-1 text-[12.5px] font-semibold text-emerald-600">
          <i class="pi pi-angle-down text-[11px]" /> View More
        </button>
      </section>

      <section class="app-card p-4 lg:col-span-7">
        <div class="mb-3 flex items-center justify-between">
          <div>
            <h2 class="card-title">Monthly Recurring Revenue Growth</h2>
            <p class="card-sub">Net new MRR split by expansion and acquisition</p>
          </div>
          <span class="pill bg-emerald-50 text-emerald-700">{{ revenueDelta }}</span>
        </div>
        <div class="h-[290px]"><Line :data="revenueData" :options="revenueOptions" /></div>
      </section>
    </div>
  </div>
</template>
