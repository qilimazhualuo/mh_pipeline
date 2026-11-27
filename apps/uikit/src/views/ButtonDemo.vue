<script setup lang="ts">
import { ref } from 'vue'
import Button from 'primevue/button'
import SplitButton from 'primevue/splitbutton'
import PageHeader from 'shared/components/common/PageHeader.vue'
import DemoBlock from 'shared/components/common/DemoBlock.vue'

const loading = ref(false)
const items = [{ label: 'Save draft' }, { label: 'Duplicate' }, { label: 'Archive' }]
</script>

<template>
  <div>
    <PageHeader title="Button" subtitle="Severities, sizes, icons and loading states." eyebrow="UI Kit" />
    <div class="grid grid-cols-1 gap-3 xl:grid-cols-2">
      <DemoBlock title="Severities" subtitle="Reserve primary for the single most likely action">
        <div class="flex flex-wrap gap-2">
          <Button label="Primary" />
          <Button label="Secondary" severity="secondary" />
          <Button label="Success" severity="success" />
          <Button label="Info" severity="info" />
          <Button label="Warn" severity="warn" />
          <Button label="Danger" severity="danger" />
          <Button label="Contrast" severity="contrast" />
        </div>
        <div class="mt-3 flex flex-wrap gap-2">
          <Button label="Outlined" outlined />
          <Button label="Secondary" severity="secondary" outlined />
          <Button label="Danger" severity="danger" outlined />
          <Button label="Text" text />
          <Button label="Link" link />
        </div>
      </DemoBlock>

      <DemoBlock title="Sizes & icons" subtitle="Consistent heights across a toolbar">
        <div class="flex flex-wrap items-center gap-2">
          <Button label="Small" size="small" />
          <Button label="Default" />
          <Button label="Large" size="large" />
        </div>
        <div class="mt-3 flex flex-wrap items-center gap-2">
          <Button icon="pi pi-plus" label="New" />
          <Button icon="pi pi-download" label="Export" severity="secondary" outlined />
          <Button icon="pi pi-trash" severity="danger" outlined />
          <Button icon="pi pi-ellipsis-h" text rounded severity="secondary" />
          <Button icon="pi pi-check" rounded />
        </div>
        <div class="mt-3 flex items-center gap-2">
          <Button label="Loading" :loading="loading" @click="loading = !loading" />
          <Button label="Disabled" disabled />
          <SplitButton label="Publish" :model="items" severity="secondary" outlined />
        </div>
      </DemoBlock>

      <DemoBlock title="In context" subtitle="Buttons inside cards and toolbars">
        <div class="rounded-xl border p-3" :style="{ borderColor: 'var(--card-border)' }">
          <p class="text-[13px] font-semibold" style="color: var(--text-strong)">Delete workspace</p>
          <p class="mt-0.5 text-[12px]" style="color: var(--text-muted)">This removes all projects and cannot be undone.</p>
          <div class="mt-2.5 flex gap-2">
            <Button label="Delete workspace" severity="danger" size="small" />
            <Button label="Cancel" severity="secondary" text size="small" />
          </div>
        </div>
        <div class="mt-3 flex items-center justify-between rounded-xl p-3" style="background: var(--app-bg)">
          <span class="text-[12.5px]" style="color: var(--text-body)">3 items selected</span>
          <div class="flex gap-1.5">
            <Button label="Archive" size="small" severity="secondary" outlined />
            <Button label="Delete" size="small" severity="danger" outlined />
          </div>
        </div>
      </DemoBlock>

      <DemoBlock title="Brand button" subtitle="Utility class used across dashboards">
        <div class="flex flex-wrap items-center gap-2">
          <button class="btn-brand h-9 text-[13.5px]"><i class="pi pi-check text-[11px]" /> Save changes</button>
          <button class="btn-ghost h-9 text-[13.5px]"><i class="pi pi-times text-[11px]" /> Cancel</button>
        </div>
        <p class="mt-3 text-[11.5px] leading-relaxed" style="color: var(--text-muted)">
          <code class="rounded bg-slate-100 px-1 py-0.5">.btn-brand</code> and <code class="rounded bg-slate-100 px-1 py-0.5">.btn-ghost</code> are defined in
          <code class="rounded bg-slate-100 px-1 py-0.5">main.css</code> and inherit the emerald accent token.
        </p>
      </DemoBlock>
    </div>
  </div>
</template>
