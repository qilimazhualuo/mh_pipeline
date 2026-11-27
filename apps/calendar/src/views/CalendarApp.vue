<script setup lang="ts">
import { computed, ref } from 'vue'
import PageHeader from 'shared/components/common/PageHeader.vue'
import Button from 'primevue/button'

const today = new Date()
const cursor = ref(new Date(today.getFullYear(), today.getMonth(), 1))
const selected = ref(today.getDate())

const monthLabel = computed(() => cursor.value.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }))

const cells = computed(() => {
  const y = cursor.value.getFullYear()
  const m = cursor.value.getMonth()
  const first = new Date(y, m, 1)
  const startPad = (first.getDay() + 6) % 7 // Monday-first
  const daysInMonth = new Date(y, m + 1, 0).getDate()
  const prevDays = new Date(y, m, 0).getDate()
  const list: { day: number; inMonth: boolean; isToday: boolean }[] = []
  for (let i = startPad - 1; i >= 0; i--) list.push({ day: prevDays - i, inMonth: false, isToday: false })
  for (let d = 1; d <= daysInMonth; d++) {
    list.push({ day: d, inMonth: true, isToday: d === today.getDate() && m === today.getMonth() && y === today.getFullYear() })
  }
  while (list.length % 7 !== 0) list.push({ day: list.length - startPad - daysInMonth + 1, inMonth: false, isToday: false })
  return list
})

const events = ref([
  { day: 4, title: 'Design review', time: '10:00', tone: 'bg-emerald-500', people: ['45', '33'] },
  { day: 8, title: 'Sprint planning', time: '09:30', tone: 'bg-sky-500', people: ['47', '53', '12'] },
  { day: 12, title: 'Client demo — Northwind', time: '14:00', tone: 'bg-violet-500', people: ['45', '32'] },
  { day: 12, title: 'Incident retro', time: '16:30', tone: 'bg-amber-500', people: ['53'] },
  { day: 18, title: 'Data migration window', time: '22:00', tone: 'bg-rose-500', people: ['33'] },
  { day: 22, title: 'Quarterly business review', time: '11:00', tone: 'bg-emerald-500', people: ['45', '47'] },
  { day: 25, title: 'Team offsite', time: 'All day', tone: 'bg-slate-500', people: ['45', '33', '47', '53'] }
])

const eventsFor = (day: number) => events.value.filter((e) => e.day === day)
const dayEvents = computed(() => eventsFor(selected.value))

const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

function shift(n: number) {
  cursor.value = new Date(cursor.value.getFullYear(), cursor.value.getMonth() + n, 1)
}

const monthShort = computed(() => cursor.value.toLocaleDateString('en-US', { month: 'short' }))
const upcoming = computed(() => [
  { title: 'Client demo — Northwind', date: `${monthShort.value} 12 · 14:00`, tone: 'border-violet-400' },
  { title: 'Data migration window', date: `${monthShort.value} 18 · 22:00`, tone: 'border-rose-400' },
  { title: 'Quarterly business review', date: `${monthShort.value} 22 · 11:00`, tone: 'border-emerald-400' }
])
</script>

<template>
  <div>
    <PageHeader title="Calendar" subtitle="Team schedule across demos, releases and reviews.">
      <template #actions>
        <Button label="New event" icon="pi pi-plus" size="small" />
      </template>
    </PageHeader>

    <div class="grid grid-cols-1 gap-3 xl:grid-cols-12">
      <section class="app-card overflow-hidden xl:col-span-9">
        <div class="flex flex-wrap items-center gap-2 border-b p-3" :style="{ borderColor: 'var(--divider)' }">
          <button class="flex h-7 w-7 items-center justify-center rounded-lg border hover:bg-slate-50" :style="{ borderColor: 'var(--card-border)' }" @click="shift(-1)"><i class="pi pi-angle-left text-[11px]" /></button>
          <button class="flex h-7 w-7 items-center justify-center rounded-lg border hover:bg-slate-50" :style="{ borderColor: 'var(--card-border)' }" @click="shift(1)"><i class="pi pi-angle-right text-[11px]" /></button>
          <h2 class="ml-1 text-[15px] font-bold" style="color: var(--text-strong)">{{ monthLabel }}</h2>
          <button class="rounded-lg border px-2 py-1 text-[11.5px] font-medium" :style="{ borderColor: 'var(--card-border)', color: 'var(--text-body)' }" @click="cursor = new Date(today.getFullYear(), today.getMonth(), 1)">Today</button>
          <div class="ml-auto flex gap-0.5 rounded-lg p-0.5" style="background: var(--app-bg)">
            <button v-for="v in ['Month', 'Week', 'Day']" :key="v" class="rounded-md px-2.5 py-1 text-[11.5px] font-medium" :class="v === 'Month' ? 'bg-white shadow-sm' : ''" :style="v === 'Month' ? { color: 'var(--text-strong)' } : { color: 'var(--text-muted)' }">{{ v }}</button>
          </div>
        </div>

        <div class="grid grid-cols-7 border-b" :style="{ borderColor: 'var(--divider)' }">
          <div v-for="w in weekdays" :key="w" class="px-2 py-1.5 text-center text-[10.5px] font-bold uppercase tracking-wide" style="color: var(--text-muted)">{{ w }}</div>
        </div>

        <div class="grid grid-cols-7">
          <button
            v-for="(c, i) in cells"
            :key="i"
            class="relative min-h-[92px] border-b border-r p-1.5 text-left transition-colors hover:bg-slate-50"
            :style="{ borderColor: 'var(--divider)' }"
            @click="c.inMonth && (selected = c.day)"
          >
            <span
              class="inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[12px]"
              :class="c.isToday ? 'bg-emerald-500 font-bold text-white' : selected === c.day && c.inMonth ? 'bg-slate-900 font-bold text-white' : ''"
              :style="!c.isToday && !(selected === c.day && c.inMonth) ? { color: c.inMonth ? 'var(--text-body)' : 'var(--text-muted)', opacity: c.inMonth ? 1 : 0.45 } : {}"
            >
              {{ c.day }}
            </span>
            <div v-if="c.inMonth" class="mt-1 space-y-0.5">
              <div
                v-for="e in eventsFor(c.day).slice(0, 2)"
                :key="e.title"
                class="flex items-center gap-1 truncate rounded px-1 py-[2px] text-[10px] font-medium text-white"
                :class="e.tone"
              >
                <span class="truncate">{{ e.title }}</span>
              </div>
              <p v-if="eventsFor(c.day).length > 2" class="pl-1 text-[10px]" style="color: var(--text-muted)">+{{ eventsFor(c.day).length - 2 }} more</p>
            </div>
          </button>
        </div>
      </section>

      <aside class="space-y-3 xl:col-span-3">
        <section class="app-card p-4">
          <p class="text-[11px] font-bold uppercase tracking-[0.09em]" style="color: var(--text-muted)">Selected day</p>
          <p class="mt-0.5 text-[17px] font-bold" style="color: var(--text-strong)">
            {{ cursor.toLocaleDateString('en-US', { month: 'long' }) }} {{ selected }}
          </p>
          <div v-if="dayEvents.length" class="mt-2 space-y-2">
            <div v-for="e in dayEvents" :key="e.title" class="rounded-lg border-l-[3px] bg-slate-50/70 px-2.5 py-2" :class="e.tone.replace('bg-', 'border-')">
              <p class="text-[12.5px] font-semibold" style="color: var(--text-strong)">{{ e.title }}</p>
              <p class="text-[11px]" style="color: var(--text-muted)">{{ e.time }}</p>
              <div class="mt-1 flex -space-x-1">
                <img v-for="a in e.people" :key="a" :src="`https://i.pravatar.cc/40?img=${a}`" class="h-4 w-4 rounded-full border border-white object-cover" alt="" />
              </div>
            </div>
          </div>
          <p v-else class="mt-3 rounded-lg border border-dashed py-5 text-center text-[11.5px]" :style="{ borderColor: 'var(--card-border)', color: 'var(--text-muted)' }">
            No events scheduled
          </p>
        </section>

        <section class="app-card p-4">
          <p class="mb-2 text-[11px] font-bold uppercase tracking-[0.09em]" style="color: var(--text-muted)">Upcoming</p>
          <div v-for="u in upcoming" :key="u.title" class="mb-2 rounded-lg border-l-[3px] px-2.5 py-1.5 last:mb-0" :class="u.tone" style="background: var(--app-bg)">
            <p class="text-[12px] font-medium" style="color: var(--text-strong)">{{ u.title }}</p>
            <p class="text-[10.5px]" style="color: var(--text-muted)">{{ u.date }}</p>
          </div>
        </section>

        <section class="app-card p-4">
          <p class="mb-2 text-[11px] font-bold uppercase tracking-[0.09em]" style="color: var(--text-muted)">Calendars</p>
          <div v-for="c in [
            { n: 'Team', c: '#10b981', on: true },
            { n: 'Personal', c: '#38bdf8', on: true },
            { n: 'Releases', c: '#a78bfa', on: false },
            { n: 'Support rota', c: '#fbbf24', on: true }
          ]" :key="c.n" class="flex items-center gap-2 py-1 text-[12.5px]" style="color: var(--text-body)">
            <span class="h-3 w-3 rounded-[3px]" :style="{ background: c.c, opacity: c.on ? 1 : 0.3 }" />
            {{ c.n }}
          </div>
        </section>
      </aside>
    </div>
  </div>
</template>
