<script setup lang="ts">
import { computed, ref } from 'vue'
import PageHeader from 'shared/components/common/PageHeader.vue'
import Button from 'primevue/button'

interface Task {
  id: number
  title: string
  desc: string
  priority: 'High' | 'Medium' | 'Low'
  due: string
  avatars: string[]
  tags: string[]
  done: boolean
  stage: 'todo' | 'progress' | 'done'
  comments: number
  checks: string
}

const projects = [
  { name: '煤航管网', color: '#10b981', count: 18 },
  { name: 'Data Migration', color: '#38bdf8', count: 7 },
  { name: 'Q1 Marketing', color: '#a78bfa', count: 5 },
  { name: 'Support Ops', color: '#fbbf24', count: 3 }
]
const activeProject = ref('煤航管网')

const tasks = ref<Task[]>([
  { id: 1, stage: 'todo', title: 'Round completion ring to whole percent', desc: 'Decimal adds noise; show 33% instead of 32.79%.', priority: 'Low', due: 'Jan 19', avatars: ['45'], tags: ['Design'], done: false, comments: 2, checks: '0/1' },
  { id: 2, stage: 'progress', title: 'Fix blank CSV on dashboard export', desc: 'Export serialises the filtered list but reads the unfiltered one.', priority: 'High', due: 'Jan 18', avatars: ['33', '12'], tags: ['Bug'], done: false, comments: 5, checks: '1/3' },
  { id: 3, stage: 'progress', title: 'Stable sort on leads column', desc: 'Sort must survive refetch and pagination.', priority: 'Medium', due: 'Jan 20', avatars: ['47'], tags: ['Table'], done: false, comments: 1, checks: '0/2' },
  { id: 4, stage: 'done', title: 'Move chart legend below axis', desc: 'Frees 24px so the KPI row stays above the fold at 900px.', priority: 'Medium', due: 'Jan 19', avatars: ['45', '32'], tags: ['Design'], done: true, comments: 3, checks: '2/2' },
  { id: 5, stage: 'todo', title: 'Replace mock dataset with staging', desc: 'Connect the staging read-replica before the client demo.', priority: 'High', due: 'Jan 21', avatars: ['53'], tags: ['Data'], done: false, comments: 0, checks: '0/2' },
  { id: 6, stage: 'done', title: 'Dark mode audit of data tables', desc: 'Header cells inherit surface-100 which is too light in dark.', priority: 'Low', due: 'Jan 24', avatars: ['33'], tags: ['Theme'], done: true, comments: 4, checks: '3/3' }
])

const filter = ref<'all' | 'open' | 'done'>('all')
const query = ref('')

const visible = computed(() =>
  tasks.value.filter((t) => {
    const okF = filter.value === 'all' || (filter.value === 'open' ? !t.done : t.done)
    const okQ = !query.value || (t.title + t.desc).toLowerCase().includes(query.value.toLowerCase())
    return okF && okQ
  })
)

const columns = computed(() => [
  { key: 'todo', title: 'To do', items: visible.value.filter((t) => t.stage === 'todo'), tone: 'bg-slate-400' },
  { key: 'progress', title: 'In progress', items: visible.value.filter((t) => t.stage === 'progress'), tone: 'bg-sky-500' },
  { key: 'done', title: 'Completed', items: visible.value.filter((t) => t.stage === 'done'), tone: 'bg-emerald-500' }
])

function toggleDone(t: Task) {
  t.stage = t.done ? 'done' : 'todo'
}

const priorityTone = (p: string) =>
  p === 'High' ? 'bg-rose-50 text-rose-600' : p === 'Medium' ? 'bg-amber-50 text-amber-600' : 'bg-slate-100 text-slate-500'

const doneCount = computed(() => tasks.value.filter((t) => t.stage === 'done').length)
</script>

<template>
  <div>
    <PageHeader title="Task List" subtitle="Sprint 24 · Jan 15 – Jan 28">
      <template #actions>
        <Button label="New task" icon="pi pi-plus" size="small" />
      </template>
    </PageHeader>

    <div class="grid grid-cols-1 gap-3 xl:grid-cols-12">
      <aside class="space-y-3 xl:col-span-3">
        <section class="app-card p-3">
          <p class="mb-2 px-1 text-[11px] font-bold uppercase tracking-[0.09em]" style="color: var(--text-muted)">Projects</p>
          <button
            v-for="p in projects"
            :key="p.name"
            class="flex w-full items-center gap-2 rounded-lg px-2 py-[7px] text-[13.5px] transition-colors"
            :class="activeProject === p.name ? 'bg-emerald-50 font-semibold text-emerald-700' : 'hover:bg-slate-50'"
            :style="activeProject === p.name ? {} : { color: 'var(--text-body)' }"
            @click="activeProject = p.name"
          >
            <span class="h-2 w-2 rounded-full" :style="{ background: p.color }" />
            <span class="flex-1 text-left">{{ p.name }}</span>
            <span class="text-[11px]" style="color: var(--text-muted)">{{ p.count }}</span>
          </button>
        </section>

        <section class="app-card p-4">
          <p class="text-[11px] font-bold uppercase tracking-[0.09em]" style="color: var(--text-muted)">Sprint progress</p>
          <div class="mt-2 flex items-end justify-between">
            <span class="text-[23px] font-bold" style="color: var(--text-strong)">{{ Math.round((doneCount / tasks.length) * 100) }}%</span>
            <span class="text-[11.5px]" style="color: var(--text-muted)">{{ doneCount }} of {{ tasks.length }} tasks</span>
          </div>
          <div class="mt-2 h-1.5 overflow-hidden rounded-full" style="background: var(--app-bg)">
            <div class="h-full rounded-full bg-emerald-500" :style="{ width: (doneCount / tasks.length) * 100 + '%' }" />
          </div>
          <div class="mt-3 space-y-1.5 text-[11.5px]">
            <div class="flex justify-between"><span style="color: var(--text-muted)">High priority</span><span style="color: var(--text-body)">2 open</span></div>
            <div class="flex justify-between"><span style="color: var(--text-muted)">Due this week</span><span style="color: var(--text-body)">4</span></div>
            <div class="flex justify-between"><span style="color: var(--text-muted)">Blocked</span><span class="text-rose-500">1</span></div>
          </div>
        </section>

        <section class="app-card p-4">
          <p class="mb-2 text-[11px] font-bold uppercase tracking-[0.09em]" style="color: var(--text-muted)">Team</p>
          <div v-for="m in [
            { n: 'Amelia Hart', r: 'Design', a: 45, load: 68 },
            { n: 'Marcus Lee', r: 'Frontend', a: 33, load: 82 },
            { n: 'Priya Nair', r: 'Product', a: 47, load: 45 },
            { n: 'Tom Mathias', r: 'Platform', a: 53, load: 91 }
          ]" :key="m.n" class="mb-2 last:mb-0">
            <div class="flex items-center gap-2">
              <img :src="`https://i.pravatar.cc/40?img=${m.a}`" class="h-6 w-6 rounded-full object-cover" alt="" />
              <div class="min-w-0 flex-1">
                <p class="truncate text-[12px] font-medium" style="color: var(--text-strong)">{{ m.n }}</p>
                <p class="text-[10px]" style="color: var(--text-muted)">{{ m.r }}</p>
              </div>
              <span class="text-[10.5px] font-semibold" :class="m.load > 85 ? 'text-rose-500' : 'text-emerald-600'">{{ m.load }}%</span>
            </div>
            <div class="mt-1 h-1 overflow-hidden rounded-full" style="background: var(--app-bg)">
              <div class="h-full rounded-full" :class="m.load > 85 ? 'bg-rose-400' : 'bg-emerald-500'" :style="{ width: m.load + '%' }" />
            </div>
          </div>
        </section>
      </aside>

      <div class="xl:col-span-9">
        <div class="app-card mb-3 flex flex-wrap items-center gap-2 p-2.5">
          <div class="flex gap-1 rounded-lg p-0.5" style="background: var(--app-bg)">
            <button v-for="f in (['all', 'open', 'done'] as const)" :key="f" class="rounded-md px-2.5 py-1 text-[12px] font-medium capitalize transition-colors" :class="filter === f ? 'bg-white shadow-sm' : ''" :style="filter === f ? { color: 'var(--text-strong)' } : { color: 'var(--text-muted)' }" @click="filter = f">
              {{ f }}
            </button>
          </div>
          <div class="relative">
            <i class="pi pi-search absolute left-2.5 top-1/2 -translate-y-1/2 text-[11px]" style="color: var(--text-muted)" />
            <input v-model="query" placeholder="Filter tasks" class="h-8 w-[190px] rounded-lg border pl-7 pr-2 text-[12.5px] outline-none" :style="{ borderColor: 'var(--card-border)', background: 'var(--card-bg)', color: 'var(--text-body)' }" />
          </div>
          <div class="ml-auto flex items-center gap-1.5">
            <div class="flex -space-x-1.5">
              <img v-for="a in [45, 33, 47, 53]" :key="a" :src="`https://i.pravatar.cc/40?img=${a}`" class="h-6 w-6 rounded-full border-2 border-white object-cover" alt="" />
            </div>
            <span class="text-[11.5px]" style="color: var(--text-muted)">{{ visible.length }} tasks</span>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-3 lg:grid-cols-3">
          <section v-for="col in columns" :key="col.key" class="rounded-xl p-2" style="background: color-mix(in srgb, var(--app-bg) 65%, transparent)">
            <div class="mb-2 flex items-center gap-1.5 px-1">
              <span class="h-2 w-2 rounded-full" :class="col.tone" />
              <span class="text-[13px] font-semibold" style="color: var(--text-strong)">{{ col.title }}</span>
              <span class="rounded-full px-1.5 text-[10.5px] font-bold" style="background: var(--card-bg); color: var(--text-muted)">{{ col.items.length }}</span>
              <i class="pi pi-plus ml-auto text-[10px]" style="color: var(--text-muted)" />
            </div>

            <div class="space-y-2">
              <article v-for="t in col.items" :key="t.id" class="app-card cursor-pointer p-3 transition-shadow hover:shadow-pop">
                <div class="flex items-start gap-2">
                  <input v-model="t.done" type="checkbox" class="mt-0.5 h-3.5 w-3.5 shrink-0 rounded border-slate-300 accent-emerald-500" @change="toggleDone(t)" />
                  <div class="min-w-0 flex-1">
                    <p class="text-[13px] font-semibold leading-snug" :class="t.done ? 'line-through opacity-60' : ''" style="color: var(--text-strong)">{{ t.title }}</p>
                    <p class="mt-1 line-clamp-2 text-[11.5px] leading-relaxed" style="color: var(--text-muted)">{{ t.desc }}</p>
                  </div>
                </div>

                <div class="mt-2 flex flex-wrap gap-1">
                  <span v-for="tag in t.tags" :key="tag" class="rounded px-1.5 py-[1px] text-[10px] font-medium" style="background: var(--app-bg); color: var(--text-body)">{{ tag }}</span>
                  <span class="rounded px-1.5 py-[1px] text-[10px] font-semibold" :class="priorityTone(t.priority)">{{ t.priority }}</span>
                </div>

                <div class="mt-2.5 flex items-center justify-between border-t pt-2" :style="{ borderColor: 'var(--divider)' }">
                  <div class="flex -space-x-1.5">
                    <img v-for="a in t.avatars" :key="a" :src="`https://i.pravatar.cc/40?img=${a}`" class="h-5 w-5 rounded-full border border-white object-cover" alt="" />
                  </div>
                  <div class="flex items-center gap-2 text-[10.5px]" style="color: var(--text-muted)">
                    <span class="flex items-center gap-0.5"><i class="pi pi-comments text-[9px]" />{{ t.comments }}</span>
                    <span class="flex items-center gap-0.5"><i class="pi pi-check-square text-[9px]" />{{ t.checks }}</span>
                    <span class="flex items-center gap-0.5"><i class="pi pi-calendar text-[9px]" />{{ t.due }}</span>
                  </div>
                </div>
              </article>

              <button class="flex w-full items-center justify-center gap-1 rounded-lg border border-dashed py-2 text-[11.5px] font-medium" :style="{ borderColor: 'var(--card-border)', color: 'var(--text-muted)' }">
                <i class="pi pi-plus text-[10px]" /> Add task
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>
</template>
