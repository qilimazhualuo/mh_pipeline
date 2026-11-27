<script setup lang="ts">
import { ref } from 'vue'
import ProgressBar from 'primevue/progressbar'
import ProgressSpinner from 'primevue/progressspinner'
import Skeleton from 'primevue/skeleton'
import Tag from 'primevue/tag'
import Knob from 'primevue/knob'
import PageHeader from 'shared/components/common/PageHeader.vue'
import DemoBlock from 'shared/components/common/DemoBlock.vue'

const knob = ref(62)
</script>

<template>
  <div>
    <PageHeader title="Misc" subtitle="Progress, skeleton loaders, tags and counters." eyebrow="UI Kit" />
    <div class="grid grid-cols-1 gap-3 xl:grid-cols-2">
      <DemoBlock title="Progress" subtitle="Determinate bars at 24px and 6px">
        <div class="space-y-3">
          <div>
            <div class="mb-1 flex justify-between text-[12px]"><span style="color: var(--text-body)">Storage</span><span style="color: var(--text-muted)">41%</span></div>
            <ProgressBar :value="41" :showValue="false" style="height: 6px" />
          </div>
          <div>
            <div class="mb-1 flex justify-between text-[12px]"><span style="color: var(--text-body)">Migration</span><span style="color: var(--text-muted)">78%</span></div>
            <ProgressBar :value="78" :showValue="false" style="height: 6px" />
          </div>
          <ProgressBar :value="64" style="height: 22px" />
        </div>
      </DemoBlock>

      <DemoBlock title="Spinner & knob" subtitle="Indeterminate and radial indicators">
        <div class="flex items-center gap-6">
          <ProgressSpinner style="width: 42px; height: 42px" strokeWidth="4" animationDuration="1.4s" />
          <Knob v-model="knob" :size="86" :strokeWidth="6" valueTemplate="{value}%" />
          <div class="flex flex-col gap-1 text-[11.5px]" style="color: var(--text-muted)">
            <span><i class="pi pi-check-circle mr-1 text-emerald-500" /> 42 checks passed</span>
            <span><i class="pi pi-clock mr-1 text-amber-500" /> 3 pending</span>
            <span><i class="pi pi-times-circle mr-1 text-rose-500" /> 1 failed</span>
          </div>
        </div>
      </DemoBlock>

      <DemoBlock title="Skeleton" subtitle="Loading placeholders that match the final layout">
        <div class="flex items-center gap-2.5">
          <Skeleton shape="circle" size="2.5rem" />
          <div class="flex-1 space-y-1.5">
            <Skeleton width="60%" height="0.7rem" />
            <Skeleton width="40%" height="0.6rem" />
          </div>
        </div>
        <Skeleton width="100%" height="90px" class="mt-3" borderRadius="8px" />
        <div class="mt-3 flex gap-2">
          <Skeleton width="72px" height="1.6rem" borderRadius="8px" />
          <Skeleton width="72px" height="1.6rem" borderRadius="8px" />
        </div>
      </DemoBlock>

      <DemoBlock title="Tags" subtitle="Status language used across the console">
        <div class="flex flex-wrap gap-1.5">
          <Tag value="Active" severity="success" />
          <Tag value="Pending" severity="warn" />
          <Tag value="Failed" severity="danger" />
          <Tag value="Info" severity="info" />
          <Tag value="Draft" severity="secondary" />
          <Tag value="Beta" severity="contrast" />
        </div>
        <div class="mt-3 flex flex-wrap gap-1.5">
          <span class="pill rise"><i class="pi pi-arrow-up text-[8px]" /> 12.4%</span>
          <span class="pill fall"><i class="pi pi-arrow-down text-[8px]" /> 3.1%</span>
          <span class="pill bg-sky-50 text-sky-700">New</span>
          <span class="pill bg-violet-50 text-violet-700">Pro</span>
        </div>
        <div class="mt-3 grid grid-cols-3 gap-2">
          <div v-for="s in [{ l: 'Uptime', v: '99.98%' }, { l: 'Latency', v: '142 ms' }, { l: 'Errors', v: '0.04%' }]" :key="s.l" class="rounded-lg p-2" style="background: var(--app-bg)">
            <p class="text-[10px] uppercase tracking-wide" style="color: var(--text-muted)">{{ s.l }}</p>
            <p class="text-[14px] font-bold" style="color: var(--text-strong)">{{ s.v }}</p>
          </div>
        </div>
      </DemoBlock>
    </div>
  </div>
</template>
