<script setup lang="ts">
import { ref } from 'vue'
import PageHeader from 'shared/components/common/PageHeader.vue'

const tab = ref('all')
const orders = [
  { id: 'ORD-8842', date: 'Jan 18, 2026', total: 348, status: 'Processing', items: [{ n: 'Aero Wireless Headphones', img: 'prod1', q: 1 }, { n: 'Linen Notebook A5', img: 'prod5', q: 2 }], tracking: 'Preparing shipment' },
  { id: 'ORD-8841', date: 'Jan 17, 2026', total: 89, status: 'Shipped', items: [{ n: 'Meridian Desk Lamp', img: 'prod2', q: 1 }], tracking: 'DHL · 7742 118 003' },
  { id: 'ORD-8840', date: 'Jan 12, 2026', total: 428, status: 'Delivered', items: [{ n: 'Slate Mechanical Keyboard', img: 'prod4', q: 1 }, { n: 'Walnut Monitor Stand', img: 'prod8', q: 1 }], tracking: 'Delivered Jan 15' },
  { id: 'ORD-8839', date: 'Jan 08, 2026', total: 179, status: 'Delivered', items: [{ n: 'Slate Mechanical Keyboard', img: 'prod4', q: 1 }], tracking: 'Delivered Jan 10' },
  { id: 'ORD-8838', date: 'Jan 03, 2026', total: 96, status: 'Refunded', items: [{ n: 'Linen Notebook A5', img: 'prod5', q: 4 }], tracking: 'Refunded Jan 06' }
]

const filtered = () => (tab.value === 'all' ? orders : orders.filter((o) => o.status.toLowerCase() === tab.value))
const tone = (s: string) =>
  s === 'Delivered' ? 'bg-emerald-50 text-emerald-700' : s === 'Shipped' ? 'bg-sky-50 text-sky-700' : s === 'Processing' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'
</script>

<template>
  <div>
    <PageHeader title="Order History" subtitle="Five orders in the last 90 days." eyebrow="E-commerce">
      <template #actions>
        <button class="btn-ghost h-9 text-[13.5px]"><i class="pi pi-download text-[12px]" /> Export</button>
      </template>
    </PageHeader>

    <div class="mb-3 flex gap-1.5">
      <button v-for="t in ['all', 'processing', 'shipped', 'delivered', 'refunded']" :key="t" class="rounded-full border px-3 py-1 text-[12px] font-medium capitalize" :class="tab === t ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : ''" :style="tab === t ? {} : { borderColor: 'var(--card-border)', color: 'var(--text-body)' }" @click="tab = t">{{ t }}</button>
    </div>

    <div class="space-y-3">
      <article v-for="o in filtered()" :key="o.id" class="app-card overflow-hidden">
        <div class="flex flex-wrap items-center gap-3 border-b px-4 py-2.5" :style="{ borderColor: 'var(--divider)' }">
          <div>
            <p class="text-[13px] font-bold" style="color: var(--text-strong)">{{ o.id }}</p>
            <p class="text-[11px]" style="color: var(--text-muted)">Placed {{ o.date }}</p>
          </div>
          <span class="pill" :class="tone(o.status)">{{ o.status }}</span>
          <div class="ml-auto flex items-center gap-3">
            <p class="text-[14px] font-bold" style="color: var(--text-strong)">${{ o.total }}</p>
            <button class="rounded-lg border px-2.5 py-1 text-[11.5px] font-semibold" :style="{ borderColor: 'var(--card-border)', color: 'var(--text-body)' }">Invoice</button>
            <button class="rounded-lg border px-2.5 py-1 text-[11.5px] font-semibold" :style="{ borderColor: 'var(--card-border)', color: 'var(--text-body)' }">Track</button>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-4 px-4 py-3">
          <div class="flex flex-1 flex-wrap items-center gap-3">
            <div v-for="i in o.items" :key="i.n" class="flex items-center gap-2">
              <img :src="`https://picsum.photos/seed/${i.img}/80/80`" class="h-10 w-10 rounded-md object-cover" alt="" />
              <div>
                <p class="text-[12.5px] font-medium" style="color: var(--text-strong)">{{ i.n }}</p>
                <p class="text-[10.5px]" style="color: var(--text-muted)">Qty {{ i.q }}</p>
              </div>
            </div>
          </div>
          <div class="flex items-center gap-1.5 text-[11.5px]" style="color: var(--text-muted)">
            <i class="pi pi-truck text-[12px]" /> {{ o.tracking }}
          </div>
        </div>

        <div class="flex items-center gap-1.5 border-t px-4 py-2" :style="{ borderColor: 'var(--divider)' }">
          <span v-for="(s, i) in ['Placed', 'Packed', 'Shipped', 'Delivered']" :key="s" class="flex items-center gap-1.5">
            <span class="h-1.5 w-1.5 rounded-full" :class="i <= Math.max(0, ['Processing', 'Shipped', 'Delivered', 'Refunded'].indexOf(o.status)) + (o.status === 'Processing' ? 1 : 2) ? 'bg-emerald-500' : 'bg-slate-200'" />
            <span class="text-[10.5px]" :style="i <= 1 ? { color: 'var(--text-body)' } : { color: 'var(--text-muted)' }">{{ s }}</span>
            <span v-if="i < 3" class="mx-1 h-px w-6" style="background: var(--divider)" />
          </span>
          <button class="ml-auto text-[11.5px] font-semibold text-emerald-600">Buy again</button>
        </div>
      </article>
    </div>
  </div>
</template>
