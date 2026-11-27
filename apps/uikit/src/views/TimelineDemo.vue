<script setup lang="ts">
import PageHeader from 'shared/components/common/PageHeader.vue'
import DemoBlock from 'shared/components/common/DemoBlock.vue'

const events = [
  { t: '09:12', title: 'Deployment started', desc: 'api-gateway v2.4.1 promoted to production', tone: 'bg-emerald-50 text-emerald-600', icon: 'pi pi-play' },
  { t: '09:14', title: 'Migration applied', desc: 'Added index on orders.created_at', tone: 'bg-sky-50 text-sky-600', icon: 'pi pi-database' },
  { t: '09:18', title: 'Health checks passed', desc: '12 of 12 instances reporting healthy', tone: 'bg-violet-50 text-violet-600', icon: 'pi pi-check' },
  { t: '09:26', title: 'Error rate elevated', desc: '5xx rate reached 1.4% for 90 seconds', tone: 'bg-amber-50 text-amber-600', icon: 'pi pi-exclamation-triangle' },
  { t: '09:31', title: 'Rollback completed', desc: 'Traffic restored to v2.4.0', tone: 'bg-rose-50 text-rose-600', icon: 'pi pi-replay' }
]
</script>

<template>
  <div>
    <PageHeader title="Timeline" subtitle="Chronological events, activity feeds and audit trails." eyebrow="UI Kit" />
    <div class="grid grid-cols-1 gap-3 xl:grid-cols-2">
      <DemoBlock title="Vertical timeline" subtitle="Icon rail with connecting line">
        <div class="relative">
          <div class="absolute bottom-3 left-[13px] top-3 w-px" style="background: var(--divider)" />
          <div v-for="e in events" :key="e.t" class="relative flex gap-3 pb-4 last:pb-0">
            <span class="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ring-4" :class="e.tone" :style="{ '--tw-ring-color': 'var(--card-bg)' }">
              <i :class="e.icon" class="text-[11px]" />
            </span>
            <div class="min-w-0 flex-1">
              <div class="flex items-baseline justify-between gap-2">
                <p class="text-[13px] font-semibold" style="color: var(--text-strong)">{{ e.title }}</p>
                <span class="shrink-0 text-[11px]" style="color: var(--text-muted)">{{ e.t }}</span>
              </div>
              <p class="mt-0.5 text-[12px] leading-relaxed" style="color: var(--text-muted)">{{ e.desc }}</p>
            </div>
          </div>
        </div>
      </DemoBlock>

      <DemoBlock title="Activity feed" subtitle="Dense variant for sidebars">
        <div v-for="(a, i) in [
          { u: 'Amelia Hart', a: 'img=45', t: 'approved the design review', w: '2m ago' },
          { u: 'Marcus Lee', a: 'img=33', t: 'pushed 3 commits to main', w: '24m ago' },
          { u: 'Priya Nair', a: 'img=47', t: 'moved 4 tasks to Review', w: '1h ago' },
          { u: 'Tom Mathias', a: 'img=53', t: 'resolved incident INC-2041', w: '3h ago' }
        ]" :key="i" class="flex items-start gap-2 border-b py-2 first:pt-0 last:border-0 last:pb-0" :style="{ borderColor: 'var(--divider)' }">
          <img :src="`https://i.pravatar.cc/60?${a.a}`" class="h-6 w-6 rounded-full object-cover" alt="" />
          <p class="flex-1 text-[12px] leading-snug" style="color: var(--text-body)">
            <span class="font-semibold" style="color: var(--text-strong)">{{ a.u }}</span> {{ a.t }}
          </p>
          <span class="text-[10.5px] whitespace-nowrap" style="color: var(--text-muted)">{{ a.w }}</span>
        </div>
      </DemoBlock>

      <DemoBlock title="Horizontal steps" subtitle="Compact progress for multi-stage flows">
        <div class="flex items-center">
          <div v-for="(s, i) in ['Ordered', 'Packed', 'Shipped', 'Delivered']" :key="s" class="flex flex-1 items-center last:flex-none">
            <div class="flex flex-col items-center gap-1">
              <span class="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold" :class="i < 3 ? 'bg-emerald-500 text-white' : 'text-slate-400'" :style="i >= 3 ? { background: 'var(--app-bg)' } : {}">
                <i v-if="i < 3" class="pi pi-check text-[8px]" /><template v-else>4</template>
              </span>
              <span class="text-[10.5px]" :style="i < 3 ? { color: 'var(--text-body)' } : { color: 'var(--text-muted)' }">{{ s }}</span>
            </div>
            <span v-if="i < 3" class="mx-1 mb-4 h-px flex-1" :style="{ background: i < 2 ? '#10b981' : 'var(--divider)' }" />
          </div>
        </div>
      </DemoBlock>

      <DemoBlock title="Grouped by day" subtitle="Date headers with multiple entries">
        <div v-for="d in [
          { d: 'Today', items: ['Deployment v2.4.1', 'Theme preset merged'] },
          { d: 'Yesterday', items: ['Incident review', 'Onboarding copy update'] }
        ]" :key="d.d" class="mb-3 last:mb-0">
          <p class="mb-1 text-[10.5px] font-bold uppercase tracking-wide" style="color: var(--text-muted)">{{ d.d }}</p>
          <div v-for="i in d.items" :key="i" class="flex items-center gap-2 py-1">
            <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span class="text-[12.5px]" style="color: var(--text-body)">{{ i }}</span>
          </div>
        </div>
      </DemoBlock>
    </div>
  </div>
</template>
