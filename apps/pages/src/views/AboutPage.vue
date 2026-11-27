<script setup lang="ts">
import PageHeader from 'shared/components/common/PageHeader.vue'

const team = [
  { n: 'Amelia Hart', r: 'Design Lead', a: 'img=45' },
  { n: 'Marcus Lee', r: 'Front-end', a: 'img=33' },
  { n: 'Priya Nair', r: 'Product', a: 'img=47' },
  { n: 'Tom Mathias', r: 'Platform', a: 'img=53' },
  { n: 'Sofia Alvarez', r: 'Support', a: 'img=32' },
  { n: 'Gene Russell', r: 'Engineering', a: 'img=12' }
]

const milestones = [
  { y: '2021', t: 'Founded in Milan', d: 'Three engineers, one spreadsheet and a stubborn belief that internal tools deserve good design.' },
  { y: '2023', t: 'First enterprise customer', d: 'A 4,000-seat deployment across six regions, shipped in eleven weeks.' },
  { y: '2024', t: 'SOC 2 Type II', d: 'Independent audit completed; annual penetration testing introduced.' },
  { y: '2026', t: '12,000 teams', d: 'The console now serves operations teams in 42 countries.' }
]

const values = [
  { icon: 'pi pi-eye', t: 'Legibility over decoration', d: 'If a screen cannot be read at a glance, it is not finished.' },
  { icon: 'pi pi-bolt', t: 'Defaults that hold up', d: 'Sensible defaults beat configuration options nobody reads.' },
  { icon: 'pi pi-shield', t: 'Security is a feature', d: 'Access control and auditability are designed in, not bolted on.' }
]
</script>

<template>
  <div>
    <PageHeader title="About 煤航管网" subtitle="A small team building operational software that respects its users’ time." />

    <section class="app-card relative overflow-hidden p-8">
      <div class="absolute inset-0 opacity-[0.07]" style="background: radial-gradient(circle at 85% 20%, #10b981, transparent 55%)" />
      <div class="relative max-w-[640px]">
        <p class="text-[11.5px] font-bold uppercase tracking-[0.12em] text-emerald-600">Our story</p>
        <h2 class="mt-1.5 text-[27px] font-bold leading-[1.25] tracking-[-0.02em]" style="color: var(--text-strong)">
          Internal tools are used more than marketing sites. They should look like it.
        </h2>
        <p class="mt-2.5 text-[13.5px] leading-relaxed" style="color: var(--text-body)">
          煤航管网 started as an internal console for a logistics operator. Every component was written to survive shift work:
          dense tables, forgiving filters, and states that explain themselves. That console became the template now used by
          12,000 teams.
        </p>
      </div>
      <div class="relative mt-6 grid max-w-[620px] grid-cols-2 gap-3 sm:grid-cols-4">
        <div v-for="s in [
          { v: '12k+', l: 'Teams' }, { v: '42', l: 'Countries' }, { v: '99.98%', l: 'Uptime' }, { v: '2019', l: 'First release' }
        ]" :key="s.l">
          <p class="text-[22px] font-bold" style="color: var(--text-strong)">{{ s.v }}</p>
          <p class="text-[11.5px]" style="color: var(--text-muted)">{{ s.l }}</p>
        </div>
      </div>
    </section>

    <div class="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-3">
      <div v-for="v in values" :key="v.t" class="app-card p-5">
        <span class="flex h-9 w-9 items-center justify-center rounded-[10px] bg-emerald-50 text-emerald-600"><i :class="v.icon" class="text-[15px]" /></span>
        <p class="mt-3 text-[14px] font-semibold" style="color: var(--text-strong)">{{ v.t }}</p>
        <p class="mt-1 text-[12.5px] leading-relaxed" style="color: var(--text-muted)">{{ v.d }}</p>
      </div>
    </div>

    <div class="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-12">
      <section class="app-card p-5 lg:col-span-7">
        <h2 class="card-title mb-4">Milestones</h2>
        <div class="relative pl-4">
          <div class="absolute bottom-2 left-[5px] top-1 w-px" style="background: var(--divider)" />
          <div v-for="m in milestones" :key="m.y" class="relative mb-4 last:mb-0">
            <span class="absolute -left-4 top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" style="box-shadow: 0 0 0 1.5px #10b981" />
            <p class="text-[11px] font-bold uppercase tracking-wide text-emerald-600">{{ m.y }}</p>
            <p class="text-[13.5px] font-semibold" style="color: var(--text-strong)">{{ m.t }}</p>
            <p class="mt-0.5 text-[12px] leading-relaxed" style="color: var(--text-muted)">{{ m.d }}</p>
          </div>
        </div>
      </section>

      <section class="app-card p-5 lg:col-span-5">
        <h2 class="card-title mb-3">Leadership</h2>
        <div class="grid grid-cols-2 gap-3">
          <div v-for="p in team" :key="p.n" class="rounded-xl p-2.5 text-center" style="background: var(--app-bg)">
            <img :src="`https://i.pravatar.cc/80?${p.a}`" class="mx-auto h-10 w-10 rounded-full object-cover" alt="" />
            <p class="mt-1.5 truncate text-[12px] font-semibold" style="color: var(--text-strong)">{{ p.n }}</p>
            <p class="text-[10.5px]" style="color: var(--text-muted)">{{ p.r }}</p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
