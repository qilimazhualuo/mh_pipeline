<script setup lang="ts">
import PageHeader from 'shared/components/common/PageHeader.vue'
import Button from 'primevue/button'

const items = [
  { d: '煤航管网 — 12 seats', p: 'Jan 1 – Jan 31, 2026', q: 12, rate: 49, amount: 588 },
  { d: 'Additional storage — 500 GB', p: 'Monthly', q: 1, rate: 40, amount: 40 },
  { d: 'Priority support', p: 'Monthly', q: 1, rate: 120, amount: 120 }
]
const subtotal = items.reduce((s, i) => s + i.amount, 0)
const vat = Math.round(subtotal * 0.22)
const total = subtotal + vat
</script>

<template>
  <div>
    <PageHeader title="Invoice INV-2031" subtitle="Issued Jan 1, 2026 · due Jan 31, 2026">
      <template #actions>
        <Button label="Download PDF" icon="pi pi-download" severity="secondary" outlined size="small" />
        <Button label="Send invoice" icon="pi pi-send" size="small" />
      </template>
    </PageHeader>

    <div class="grid grid-cols-1 gap-3 xl:grid-cols-12">
      <section class="app-card p-6 xl:col-span-8">
        <div class="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div class="flex items-center gap-2">
              <span class="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-white"><i class="pi pi-bolt text-[12px]" /></span>
              <span class="text-[16px] font-bold" style="color: var(--text-strong)">煤航管网</span>
            </div>
            <p class="mt-2 text-[12.5px] leading-relaxed" style="color: var(--text-muted)">
              Via Dante 14<br />20121 Milano, Italy<br />VAT IT 03948210281
            </p>
          </div>
          <div class="text-right">
            <p class="text-[11px] font-bold uppercase tracking-[0.1em] text-emerald-600">Invoice</p>
            <p class="text-[20px] font-bold" style="color: var(--text-strong)">INV-2031</p>
            <p class="mt-1 text-[12px]" style="color: var(--text-muted)">Jan 1, 2026</p>
            <span class="pill mt-2 bg-amber-50 text-amber-700">Pending</span>
          </div>
        </div>

        <div class="mt-6 grid grid-cols-2 gap-4 border-y py-4" :style="{ borderColor: 'var(--divider)' }">
          <div>
            <p class="text-[10.5px] font-bold uppercase tracking-wide" style="color: var(--text-muted)">Billed to</p>
            <p class="mt-1 text-[13.5px] font-semibold" style="color: var(--text-strong)">Northwind Trading Co.</p>
            <p class="text-[12px] leading-relaxed" style="color: var(--text-muted)">Attn: Amelia Hart<br />Via Garibaldi 8, 20121 Milano<br />amelia@northwind.co</p>
          </div>
          <div>
            <p class="text-[10.5px] font-bold uppercase tracking-wide" style="color: var(--text-muted)">Payment method</p>
            <p class="mt-1 text-[13.5px] font-semibold" style="color: var(--text-strong)">Visa ending 4242</p>
            <p class="text-[12px]" style="color: var(--text-muted)">Auto-charged on due date</p>
          </div>
        </div>

        <table class="mt-4 w-full text-left">
          <thead>
            <tr class="text-[10.5px] uppercase tracking-wide" style="color: var(--text-muted)">
              <th class="pb-2 font-bold">Description</th>
              <th class="pb-2 font-bold">Period</th>
              <th class="pb-2 text-right font-bold">Qty</th>
              <th class="pb-2 text-right font-bold">Rate</th>
              <th class="pb-2 text-right font-bold">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="i in items" :key="i.d" class="border-t text-[13px]" :style="{ borderColor: 'var(--divider)' }">
              <td class="py-2.5 font-medium" style="color: var(--text-strong)">{{ i.d }}</td>
              <td class="py-2.5" style="color: var(--text-muted)">{{ i.p }}</td>
              <td class="py-2.5 text-right" style="color: var(--text-body)">{{ i.q }}</td>
              <td class="py-2.5 text-right" style="color: var(--text-body)">${{ i.rate }}</td>
              <td class="py-2.5 text-right font-semibold" style="color: var(--text-strong)">${{ i.amount }}</td>
            </tr>
          </tbody>
        </table>

        <div class="mt-4 flex justify-end">
          <dl class="w-[250px] space-y-1.5 text-[13px]">
            <div class="flex justify-between"><dt style="color: var(--text-muted)">Subtotal</dt><dd style="color: var(--text-body)">${{ subtotal }}</dd></div>
            <div class="flex justify-between"><dt style="color: var(--text-muted)">VAT (22%)</dt><dd style="color: var(--text-body)">${{ vat }}</dd></div>
            <div class="flex justify-between border-t pt-2" :style="{ borderColor: 'var(--divider)' }">
              <dt class="font-semibold" style="color: var(--text-strong)">Total due</dt>
              <dd class="text-[17px] font-bold" style="color: var(--text-strong)">${{ total }}</dd>
            </div>
          </dl>
        </div>

        <p class="mt-5 border-t pt-3 text-[11.5px] leading-relaxed" :style="{ borderColor: 'var(--divider)', color: 'var(--text-muted)' }">
          Payment is due within 30 days. Late payments accrue interest at 1.5% per month. Thank you for your business.
        </p>
      </section>

      <aside class="space-y-3 xl:col-span-4">
        <section class="app-card p-4">
          <h2 class="card-title mb-3">Payment activity</h2>
          <div v-for="p in [
            { s: 'Invoice created', t: 'Jan 1, 2026 · 09:12', done: true },
            { s: 'Email delivered', t: 'Jan 1, 2026 · 09:13', done: true },
            { s: 'Viewed by client', t: 'Jan 3, 2026 · 14:40', done: true },
            { s: 'Payment received', t: 'Expected Jan 31', done: false }
          ]" :key="p.s" class="flex gap-2.5 pb-3 last:pb-0">
            <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full" :class="p.done ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'">
              <i :class="p.done ? 'pi pi-check' : 'pi pi-clock'" class="text-[9px]" />
            </span>
            <div>
              <p class="text-[12.5px] font-medium" style="color: var(--text-body)">{{ p.s }}</p>
              <p class="text-[11px]" style="color: var(--text-muted)">{{ p.t }}</p>
            </div>
          </div>
        </section>

        <section class="app-card p-4">
          <h2 class="card-title mb-3">Previous invoices</h2>
          <div v-for="i in [
            { n: 'INV-2030', d: 'Dec 2025', a: '$912', s: 'Paid' },
            { n: 'INV-2029', d: 'Nov 2025', a: '$912', s: 'Paid' },
            { n: 'INV-2028', d: 'Oct 2025', a: '$874', s: 'Paid' }
          ]" :key="i.n" class="flex items-center justify-between border-b py-2 last:border-0" :style="{ borderColor: 'var(--divider)' }">
            <div>
              <p class="text-[12.5px] font-semibold" style="color: var(--text-strong)">{{ i.n }}</p>
              <p class="text-[10.5px]" style="color: var(--text-muted)">{{ i.d }}</p>
            </div>
            <span class="text-[12.5px]" style="color: var(--text-body)">{{ i.a }}</span>
            <span class="pill bg-emerald-50 text-emerald-700">{{ i.s }}</span>
          </div>
        </section>
      </aside>
    </div>
  </div>
</template>
