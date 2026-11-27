<script setup lang="ts">
import Message from 'primevue/message'
import { useToast } from 'primevue/usetoast'
import Button from 'primevue/button'
import PageHeader from 'shared/components/common/PageHeader.vue'
import DemoBlock from 'shared/components/common/DemoBlock.vue'

const toast = useToast()
const notify = (severity: string) => toast.add({ severity, summary: severity === 'success' ? 'Changes saved' : severity === 'error' ? 'Save failed' : 'Heads up', detail: 'This is a toast notification.', life: 2600 })
</script>

<template>
  <div>
    <PageHeader title="Message" subtitle="Inline alerts, banners and toast notifications." eyebrow="UI Kit" />
    <div class="grid grid-cols-1 gap-3 xl:grid-cols-2">
      <DemoBlock title="Inline messages" subtitle="One severity per message, no stacked borders">
        <div class="space-y-2">
          <Message severity="success" :closable="false">Your changes have been published.</Message>
          <Message severity="info" :closable="false">A new version is available — refresh to update.</Message>
          <Message severity="warn" :closable="false">This workspace is approaching its storage limit.</Message>
          <Message severity="error" :closable="false">The deployment failed. Check the build log.</Message>
          <Message severity="secondary" :closable="false">Secondary messages carry neutral context.</Message>
        </div>
      </DemoBlock>

      <DemoBlock title="Toast" subtitle="Transient confirmation, top-right">
        <div class="flex flex-wrap gap-2">
          <Button label="Success" size="small" severity="success" @click="notify('success')" />
          <Button label="Info" size="small" severity="info" @click="notify('info')" />
          <Button label="Warn" size="small" severity="warn" @click="notify('warn')" />
          <Button label="Error" size="small" severity="danger" @click="notify('error')" />
        </div>
        <p class="mt-3 text-[11.5px]" style="color: var(--text-muted)">Toasts auto-dismiss after 2.6s and stack at most three at a time.</p>
      </DemoBlock>

      <DemoBlock title="Banner" subtitle="Page-level message with an action">
        <div class="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3">
          <i class="pi pi-exclamation-triangle mt-0.5 text-[14px] text-amber-600" />
          <div class="flex-1">
            <p class="text-[13px] font-semibold text-amber-800">Trial ends in 3 days</p>
            <p class="text-[12px] text-amber-700/80">Add a payment method to keep your workspace active.</p>
          </div>
          <button class="rounded-lg bg-amber-600 px-2.5 py-1 text-[11.5px] font-semibold text-white">Add card</button>
        </div>
      </DemoBlock>

      <DemoBlock title="Empty & error block" subtitle="Centered state for failed requests">
        <div class="flex flex-col items-center justify-center rounded-xl border border-dashed py-8 text-center" :style="{ borderColor: 'var(--card-border)' }">
          <span class="flex h-10 w-10 items-center justify-center rounded-full bg-rose-50 text-rose-500"><i class="pi pi-cloud-off text-[17px]" /></span>
          <p class="mt-2 text-[13.5px] font-semibold" style="color: var(--text-strong)">Could not load data</p>
          <p class="mt-0.5 max-w-[260px] text-[11.5px]" style="color: var(--text-muted)">The upstream service timed out after 30 seconds.</p>
          <button class="mt-2.5 rounded-lg border px-2.5 py-1 text-[11.5px] font-semibold" :style="{ borderColor: 'var(--card-border)', color: 'var(--text-body)' }">Retry</button>
        </div>
      </DemoBlock>
    </div>
  </div>
</template>
