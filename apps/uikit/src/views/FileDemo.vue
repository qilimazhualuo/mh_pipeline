<script setup lang="ts">
import { ref } from 'vue'
import FileUpload from 'primevue/fileupload'
import PageHeader from 'shared/components/common/PageHeader.vue'
import DemoBlock from 'shared/components/common/DemoBlock.vue'

const files = ref([
  { n: 'Dashboard-review-v4.fig', s: '18.4 MB', p: 100, ok: true },
  { n: 'Q1-forecast.xlsx', s: '1.2 MB', p: 100, ok: true },
  { n: 'Onboarding-flow.mp4', s: '84.6 MB', p: 46, ok: false }
])
</script>

<template>
  <div>
    <PageHeader title="File" subtitle="Upload, progress and attachment lists." eyebrow="UI Kit" />
    <div class="grid grid-cols-1 gap-3 xl:grid-cols-2">
      <DemoBlock title="Upload area" subtitle="Drag and drop with a browse fallback">
        <FileUpload mode="basic" name="file" :auto="false" chooseLabel="Choose file" customUpload class="w-full" />
        <div class="mt-3 flex flex-col items-center justify-center rounded-xl border border-dashed py-8" :style="{ borderColor: 'var(--card-border)' }">
          <span class="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><i class="pi pi-cloud-upload text-[19px]" /></span>
          <p class="mt-2 text-[13px] font-semibold" style="color: var(--text-strong)">Drop files here</p>
          <p class="text-[11.5px]" style="color: var(--text-muted)">PNG, JPG, PDF or XLSX up to 25 MB</p>
          <button class="mt-2.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-[12px] font-semibold text-white">Browse files</button>
        </div>
      </DemoBlock>

      <DemoBlock title="Upload progress" subtitle="Per-file state with retry and remove">
        <div class="space-y-2">
          <div v-for="f in files" :key="f.n" class="rounded-lg border p-2.5" :style="{ borderColor: 'var(--card-border)' }">
            <div class="flex items-center gap-2">
              <span class="flex h-7 w-7 items-center justify-center rounded-md bg-slate-100 text-slate-500"><i class="pi pi-file text-[12px]" /></span>
              <div class="min-w-0 flex-1">
                <p class="truncate text-[12.5px] font-medium" style="color: var(--text-strong)">{{ f.n }}</p>
                <p class="text-[10.5px]" style="color: var(--text-muted)">{{ f.s }} · {{ f.ok ? 'Uploaded' : 'Uploading…' }}</p>
              </div>
              <i v-if="f.ok" class="pi pi-check-circle text-[13px] text-emerald-500" />
              <i v-else class="pi pi-times text-[11px]" style="color: var(--text-muted)" />
            </div>
            <div v-if="!f.ok" class="mt-1.5 h-1 overflow-hidden rounded-full" style="background: var(--app-bg)">
              <div class="h-full rounded-full bg-emerald-500" :style="{ width: f.p + '%' }" />
            </div>
          </div>
        </div>
      </DemoBlock>

      <DemoBlock title="Attachment list" subtitle="Compact rows for message attachments">
        <div class="space-y-1.5">
          <div v-for="a in [
            { n: 'theme-diff.pdf', s: '284 KB', i: 'pi pi-file-pdf', c: 'text-rose-500' },
            { n: 'pool-metrics.csv', s: '96 KB', i: 'pi pi-file-excel', c: 'text-emerald-600' },
            { n: 'mockup-v2.png', s: '1.4 MB', i: 'pi pi-image', c: 'text-sky-500' }
          ]" :key="a.n" class="flex items-center gap-2 rounded-lg border px-2.5 py-1.5" :style="{ borderColor: 'var(--card-border)' }">
            <i :class="[a.i, a.c]" class="text-[14px]" />
            <span class="flex-1 truncate text-[12.5px]" style="color: var(--text-body)">{{ a.n }}</span>
            <span class="text-[10.5px]" style="color: var(--text-muted)">{{ a.s }}</span>
            <i class="pi pi-download text-[11px]" style="color: var(--text-muted)" />
          </div>
        </div>
      </DemoBlock>

      <DemoBlock title="Image uploader" subtitle="Preview for image-only inputs">
        <div class="grid grid-cols-3 gap-2">
          <div class="relative overflow-hidden rounded-lg">
            <img src="https://picsum.photos/seed/up1/240/240" class="h-[92px] w-full object-cover" alt="" />
            <button class="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900/70 text-white"><i class="pi pi-times text-[8px]" /></button>
          </div>
          <div class="relative overflow-hidden rounded-lg">
            <img src="https://picsum.photos/seed/up2/240/240" class="h-[92px] w-full object-cover" alt="" />
            <button class="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900/70 text-white"><i class="pi pi-times text-[8px]" /></button>
          </div>
          <button class="flex h-[92px] flex-col items-center justify-center rounded-lg border border-dashed" :style="{ borderColor: 'var(--card-border)', color: 'var(--text-muted)' }">
            <i class="pi pi-plus text-[14px]" />
            <span class="mt-1 text-[10.5px]">Add image</span>
          </button>
        </div>
      </DemoBlock>
    </div>
  </div>
</template>
