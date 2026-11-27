<script setup lang="ts">
import { computed, ref } from 'vue'
import PageHeader from 'shared/components/common/PageHeader.vue'

const items = ref([
  { id: 1, n: 'Aero Wireless Headphones', v: 'Graphite', p: 249, q: 1, img: 'prod1' },
  { id: 2, n: 'Walnut Monitor Stand', v: 'Walnut', p: 79, q: 1, img: 'prod8' },
  { id: 3, n: 'Linen Notebook A5', v: 'Sand', p: 24, q: 2, img: 'prod5' }
])

const promo = ref('')
const applied = ref(false)
const subtotal = computed(() => items.value.reduce((s, i) => s + i.p * i.q, 0))
const discount = computed(() => (applied.value ? Math.round(subtotal.value * 0.1) : 0))
const shipping = computed(() => (subtotal.value - discount.value > 100 ? 0 : 12))
const tax = computed(() => Math.round((subtotal.value - discount.value) * 0.22))
const total = computed(() => subtotal.value - discount.value + shipping.value + tax.value)

function change(id: number, d: number) {
  const it = items.value.find((i) => i.id === id)
  if (!it) return
  it.q = Math.max(1, it.q + d)
}
function remove(id: number) {
  items.value = items.value.filter((i) => i.id !== id)
}
</script>

<template>
  <div>
    <PageHeader title="Shopping Cart" subtitle="3 items · free shipping applied" eyebrow="E-commerce">
      <template #actions>
        <router-link to="/products"><button class="btn-ghost h-9 text-[13.5px]"><i class="pi pi-arrow-left text-[12px]" /> Continue shopping</button></router-link>
      </template>
    </PageHeader>

    <div class="grid grid-cols-1 gap-3 lg:grid-cols-12">
      <section class="app-card overflow-hidden lg:col-span-8">
        <div class="hidden grid-cols-[1fr_120px_110px_40px] gap-2 border-b px-4 py-2.5 text-[10.5px] font-bold uppercase tracking-wide sm:grid" :style="{ borderColor: 'var(--divider)', color: 'var(--text-muted)' }">
          <span>Product</span><span class="text-center">Quantity</span><span class="text-right">Total</span><span />
        </div>

        <div v-for="i in items" :key="i.id" class="grid grid-cols-1 items-center gap-3 border-b p-4 last:border-0 sm:grid-cols-[1fr_120px_110px_40px]" :style="{ borderColor: 'var(--divider)' }">
          <div class="flex items-center gap-3">
            <img :src="`https://picsum.photos/seed/${i.img}/160/160`" class="h-14 w-14 rounded-lg object-cover" alt="" />
            <div class="min-w-0">
              <p class="truncate text-[13.5px] font-semibold" style="color: var(--text-strong)">{{ i.n }}</p>
              <p class="text-[11.5px]" style="color: var(--text-muted)">{{ i.v }} · ${{ i.p }} each</p>
              <button class="mt-0.5 text-[11px] font-medium text-emerald-600 hover:underline">Move to wishlist</button>
            </div>
          </div>

          <div class="flex items-center justify-center">
            <div class="flex items-center rounded-lg border" :style="{ borderColor: 'var(--card-border)' }">
              <button class="flex h-7 w-7 items-center justify-center text-[11px] hover:bg-slate-50" @click="change(i.id, -1)"><i class="pi pi-minus" /></button>
              <span class="w-8 text-center text-[12.5px] font-semibold" style="color: var(--text-strong)">{{ i.q }}</span>
              <button class="flex h-7 w-7 items-center justify-center text-[11px] hover:bg-slate-50" @click="change(i.id, 1)"><i class="pi pi-plus" /></button>
            </div>
          </div>

          <p class="text-right text-[13.5px] font-bold" style="color: var(--text-strong)">${{ i.p * i.q }}</p>
          <button class="flex h-7 w-7 items-center justify-center justify-self-end rounded-md text-slate-400 hover:bg-rose-50 hover:text-rose-500" @click="remove(i.id)">
            <i class="pi pi-trash text-[11px]" />
          </button>
        </div>

        <div class="flex items-center justify-between p-3">
          <button class="text-[12px] font-medium" style="color: var(--text-muted)"><i class="pi pi-refresh text-[10px]" /> Clear cart</button>
          <p class="text-[12px]" style="color: var(--text-muted)">Prices include VAT where applicable</p>
        </div>
      </section>

      <aside class="space-y-3 lg:col-span-4">
        <section class="app-card p-4">
          <h2 class="card-title mb-3">Order summary</h2>
          <div class="space-y-1.5 text-[13px]">
            <div class="flex justify-between"><span style="color: var(--text-muted)">Subtotal</span><span style="color: var(--text-body)">${{ subtotal }}</span></div>
            <div v-if="applied" class="flex justify-between"><span style="color: var(--text-muted)">Discount (10%)</span><span class="text-emerald-600">−${{ discount }}</span></div>
            <div class="flex justify-between"><span style="color: var(--text-muted)">Shipping</span><span :class="shipping === 0 ? 'text-emerald-600' : ''" :style="shipping === 0 ? {} : { color: 'var(--text-body)' }">{{ shipping === 0 ? 'Free' : '$' + shipping }}</span></div>
            <div class="flex justify-between"><span style="color: var(--text-muted)">VAT (22%)</span><span style="color: var(--text-body)">${{ tax }}</span></div>
            <div class="mt-2 flex items-baseline justify-between border-t pt-2.5" :style="{ borderColor: 'var(--divider)' }">
              <span class="text-[13.5px] font-semibold" style="color: var(--text-strong)">Total</span>
              <span class="text-[20px] font-bold" style="color: var(--text-strong)">${{ total }}</span>
            </div>
          </div>

          <div class="mt-3 flex gap-1.5">
            <input v-model="promo" placeholder="Promo code" class="h-8 flex-1 rounded-lg border px-2 text-[12.5px] outline-none" :style="{ borderColor: 'var(--card-border)', background: 'var(--card-bg)', color: 'var(--text-body)' }" />
            <button class="rounded-lg border px-2.5 text-[12px] font-semibold" :style="{ borderColor: 'var(--card-border)', color: 'var(--text-body)' }" @click="applied = !!promo">Apply</button>
          </div>
          <p v-if="applied" class="mt-1 text-[11px] text-emerald-600"><i class="pi pi-check-circle text-[10px]" /> Code applied — 10% off</p>

          <router-link to="/checkout">
            <button class="btn-brand mt-3 h-9 w-full text-[13.5px]">Checkout <i class="pi pi-arrow-right text-[11px]" /></button>
          </router-link>
          <p class="mt-2 text-center text-[11px]" style="color: var(--text-muted)"><i class="pi pi-lock text-[10px]" /> Secure payment by Stripe</p>
        </section>

        <section class="app-card p-4">
          <div class="flex items-center gap-2 text-[12px]" style="color: var(--text-body)">
            <i class="pi pi-truck text-[14px] text-emerald-600" />
            <span v-if="subtotal < 100">Add ${{ 100 - subtotal }} more for free shipping</span>
            <span v-else>Free shipping unlocked</span>
          </div>
          <div class="mt-1.5 h-1 overflow-hidden rounded-full" style="background: var(--app-bg)">
            <div class="h-full rounded-full bg-emerald-500" :style="{ width: Math.min(100, (subtotal / 100) * 100) + '%' }" />
          </div>
        </section>
      </aside>
    </div>
  </div>
</template>
