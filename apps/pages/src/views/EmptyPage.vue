<script setup lang="ts">
import PageHeader from 'shared/components/common/PageHeader.vue'

const states = [
  { icon: 'pi pi-inbox', t: 'No messages', d: 'This inbox is clear. New messages will appear here.' },
  { icon: 'pi pi-search', t: 'No results', d: 'Nothing matched “quarterly revenue”. Try a broader term.' },
  { icon: 'pi pi-cloud-upload', t: 'No files yet', d: 'Upload a file or drag it into this area to get started.' }
]
</script>

<template>
  <div>
    <PageHeader title="Empty states" subtitle="Three patterns for zero-data, no-results and first-run screens." />
    <div class="grid grid-cols-1 gap-3 lg:grid-cols-3">
      <div v-for="s in states" :key="s.t" class="app-card flex min-h-[260px] flex-col items-center justify-center p-6 text-center">
        <span class="flex h-12 w-12 items-center justify-center rounded-full" style="background: var(--app-bg)">
          <i :class="s.icon" class="text-[20px]" style="color: var(--text-muted)" />
        </span>
        <p class="mt-3 text-[14px] font-semibold" style="color: var(--text-strong)">{{ s.t }}</p>
        <p class="mt-1 max-w-[240px] text-[12.5px] leading-relaxed" style="color: var(--text-muted)">{{ s.d }}</p>
        <button class="mt-3 rounded-lg border px-3 py-1.5 text-[12px] font-semibold" :style="{ borderColor: 'var(--card-border)', color: 'var(--text-body)' }">
          Take action
        </button>
      </div>
    </div>

    <div class="app-card mt-3 flex flex-col items-center justify-center p-10 text-center">
      <div class="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600"><i class="pi pi-sparkles text-[23px]" /></div>
      <h2 class="mt-3 text-[17px] font-bold" style="color: var(--text-strong)">First-run state</h2>
      <p class="mt-1 max-w-[420px] text-[13px] leading-relaxed" style="color: var(--text-muted)">
        Explain what the screen does, then offer exactly one primary action. Secondary options belong below or behind a link.
      </p>
      <button class="btn-brand mt-4 h-9 text-[13.5px]"><i class="pi pi-plus text-[11px]" /> Create your first dashboard</button>
    </div>
  </div>
</template>
