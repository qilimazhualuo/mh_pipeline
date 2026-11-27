<script setup lang="ts">
import { ref } from 'vue'
import Avatar from 'primevue/avatar'
import Badge from 'primevue/badge'
import Checkbox from 'primevue/checkbox'
import PageHeader from 'shared/components/common/PageHeader.vue'
import DemoBlock from 'shared/components/common/DemoBlock.vue'

const users = [
  { n: 'Amelia Hart', r: 'Design Lead', a: 'img=45', on: true },
  { n: 'Marcus Lee', r: 'Front-end', a: 'img=33', on: true },
  { n: 'Priya Nair', r: 'Product', a: 'img=47', on: false },
  { n: 'Tom Mathias', r: 'Platform', a: 'img=53', on: false }
]
const tasks = ref([
  { t: 'Review dashboard tokens', done: true },
  { t: 'Connect staging dataset', done: false },
  { t: 'Fix blank CSV export', done: false },
  { t: 'Dark mode audit', done: true }
])
</script>

<template>
  <div>
    <PageHeader title="List" subtitle="Stacked records, checklists and media rows." eyebrow="UI Kit" />
    <div class="grid grid-cols-1 gap-3 xl:grid-cols-2">
      <DemoBlock title="People list" subtitle="Avatar, primary and secondary line">
        <div class="divide-y" :style="{ borderColor: 'var(--divider)' }">
          <div v-for="u in users" :key="u.n" class="flex items-center gap-2.5 py-2.5 first:pt-0 last:pb-0">
            <Avatar :image="`https://i.pravatar.cc/60?${u.a}`" shape="circle" size="normal" />
            <div class="min-w-0 flex-1">
              <p class="truncate text-[13px] font-medium" style="color: var(--text-strong)">{{ u.n }}</p>
              <p class="text-[11.5px]" style="color: var(--text-muted)">{{ u.r }}</p>
            </div>
            <span class="pill" :class="u.on ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'">{{ u.on ? 'Online' : 'Away' }}</span>
            <i class="pi pi-ellipsis-v text-[11px]" style="color: var(--text-muted)" />
          </div>
        </div>
      </DemoBlock>

      <DemoBlock title="Checklist" subtitle="Removable, toggleable rows">
        <div class="space-y-1.5">
          <div v-for="t in tasks" :key="t.t" class="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-slate-50">
            <Checkbox v-model="t.done" binary :inputId="t.t" />
            <label :for="t.t" class="flex-1 text-[13px]" :class="t.done ? 'line-through opacity-60' : ''" style="color: var(--text-body)">{{ t.t }}</label>
            <i class="pi pi-times text-[10px]" style="color: var(--text-muted)" />
          </div>
        </div>
      </DemoBlock>

      <DemoBlock title="Media rows" subtitle="Thumbnail plus description and metadata">
        <div class="space-y-2.5">
          <div v-for="m in [
            { t: 'Q1 dashboard review', d: 'Screen recording · 12:04', i: 'prod1' },
            { t: 'Theme preset walkthrough', d: 'Screen recording · 06:41', i: 'prod2' },
            { t: 'Incident postmortem', d: 'Document · 3 pages', i: 'prod3' }
          ]" :key="m.t" class="flex items-center gap-2.5">
            <img :src="`https://picsum.photos/seed/${m.i}/120/80`" class="h-10 w-14 rounded-md object-cover" alt="" />
            <div class="min-w-0 flex-1">
              <p class="truncate text-[12.5px] font-medium" style="color: var(--text-strong)">{{ m.t }}</p>
              <p class="text-[11px]" style="color: var(--text-muted)">{{ m.d }}</p>
            </div>
            <i class="pi pi-play-circle text-[15px]" style="color: var(--text-muted)" />
          </div>
        </div>
      </DemoBlock>

      <DemoBlock title="Badges & chips" subtitle="Counts and removable filters">
        <div class="flex flex-wrap items-center gap-3">
          <Badge value="4" />
          <Badge value="12" severity="success" />
          <Badge value="99+" severity="danger" />
          <Badge value="New" severity="info" />
          <span class="relative inline-flex"><i class="pi pi-bell text-[17px]" style="color: var(--text-body)" /><Badge value="3" severity="danger" class="!absolute -right-2 -top-1" /></span>
        </div>
        <div class="mt-3 flex flex-wrap gap-1.5">
          <span v-for="(c, i) in ['Status: Active', 'Team: Design', 'Region: EU']" :key="c" class="flex items-center gap-1 rounded-full px-2.5 py-1 text-[11.5px] font-medium" :style="{ background: i === 0 ? '#ecfdf5' : 'var(--app-bg)', color: i === 0 ? '#047857' : 'var(--text-body)' }">
            {{ c }}<i class="pi pi-times text-[8px] cursor-pointer" />
          </span>
        </div>
      </DemoBlock>
    </div>
  </div>
</template>
