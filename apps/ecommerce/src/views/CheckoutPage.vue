<script setup lang="ts">
import { computed, ref } from 'vue'
import PageHeader from 'shared/components/common/PageHeader.vue'
import InputText from 'primevue/inputtext'
import Select from 'primevue/select'
import Checkbox from 'primevue/checkbox'
import RadioButton from 'primevue/radiobutton'

const step = ref(1)
const steps = ['Shipping', 'Payment', 'Review']
const pay = ref('card')
const sameBilling = ref(true)

const shipping = ref({ first: 'Amelia', last: 'Hart', email: 'amelia@northwind.co', phone: '+39 333 812 4410', address: 'Via Garibaldi 8', city: 'Milano', zip: '20121', country: 'Italy' })

const items = [
  { n: 'Aero Wireless Headphones', q: 1, p: 249, img: 'prod1' },
  { n: 'Walnut Monitor Stand', q: 1, p: 79, img: 'prod8' },
  { n: 'Linen Notebook A5', q: 2, p: 24, img: 'prod5' }
]
const subtotal = computed(() => items.reduce((s, i) => s + i.p * i.q, 0))
const shippingCost = computed(() => (subtotal.value > 100 ? 0 : 12))
const tax = computed(() => Math.round(subtotal.value * 0.22))
const total = computed(() => subtotal.value + shippingCost.value + tax.value)
</script>

<template>
  <div>
    <PageHeader title="Checkout" subtitle="Three steps, no account required." eyebrow="E-commerce" />

    <!-- Steps -->
    <div class="app-card mb-3 flex items-center gap-2 p-3">
      <template v-for="(s, i) in steps" :key="s">
        <button class="flex items-center gap-2" @click="step = i + 1">
          <span class="flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold" :class="step > i ? 'bg-emerald-500 text-white' : step === i + 1 ? 'bg-slate-900 text-white' : 'text-slate-400'" :style="step <= i ? { background: 'var(--app-bg)' } : {}">
            <i v-if="step > i + 1" class="pi pi-check text-[9px]" />
            <template v-else>{{ i + 1 }}</template>
          </span>
          <span class="text-[12.5px]" :class="step === i + 1 ? 'font-semibold' : ''" :style="step === i + 1 ? { color: 'var(--text-strong)' } : { color: 'var(--text-muted)' }">{{ s }}</span>
        </button>
        <span v-if="i < steps.length - 1" class="h-px flex-1" style="background: var(--divider)" />
      </template>
    </div>

    <div class="grid grid-cols-1 gap-3 lg:grid-cols-12">
      <div class="space-y-3 lg:col-span-8">
        <section v-if="step === 1" class="app-card p-5">
          <h2 class="card-title mb-3">Shipping address</h2>
          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div><label class="field-label">First name</label><InputText v-model="shipping.first" class="w-full" /></div>
            <div><label class="field-label">Last name</label><InputText v-model="shipping.last" class="w-full" /></div>
            <div><label class="field-label">Email</label><InputText v-model="shipping.email" class="w-full" /></div>
            <div><label class="field-label">Phone</label><InputText v-model="shipping.phone" class="w-full" /></div>
            <div class="sm:col-span-2"><label class="field-label">Address</label><InputText v-model="shipping.address" class="w-full" /></div>
            <div><label class="field-label">City</label><InputText v-model="shipping.city" class="w-full" /></div>
            <div><label class="field-label">Postal code</label><InputText v-model="shipping.zip" class="w-full" /></div>
            <div class="sm:col-span-2"><label class="field-label">Country</label><Select v-model="shipping.country" :options="['Italy', 'Germany', 'France', 'Spain', 'China']" class="w-full" /></div>
          </div>
          <div class="mt-4 flex items-center gap-2">
            <Checkbox v-model="sameBilling" binary inputId="same" />
            <label for="same" class="text-[12.5px]" style="color: var(--text-body)">Billing address is the same</label>
          </div>
          <div class="mt-4 flex justify-end">
            <button class="btn-brand h-9 text-[13.5px]" @click="step = 2">Continue to payment <i class="pi pi-arrow-right text-[11px]" /></button>
          </div>
        </section>

        <section v-else-if="step === 2" class="app-card p-5">
          <h2 class="card-title mb-3">Payment method</h2>
          <div class="space-y-2">
            <label class="flex cursor-pointer items-center gap-2.5 rounded-xl border p-3" :class="pay === 'card' ? 'border-emerald-500 bg-emerald-50/40' : ''" :style="pay === 'card' ? {} : { borderColor: 'var(--card-border)' }">
              <RadioButton v-model="pay" value="card" />
              <i class="pi pi-credit-card text-[14px]" style="color: var(--text-body)" />
              <span class="text-[13px] font-medium" style="color: var(--text-strong)">Credit or debit card</span>
              <span class="ml-auto flex gap-1 text-[16px] text-slate-400"><i class="pi pi-cc-visa" /><i class="pi pi-cc-mastercard" /></span>
            </label>
            <label class="flex cursor-pointer items-center gap-2.5 rounded-xl border p-3" :class="pay === 'paypal' ? 'border-emerald-500 bg-emerald-50/40' : ''" :style="pay === 'paypal' ? {} : { borderColor: 'var(--card-border)' }">
              <RadioButton v-model="pay" value="paypal" />
              <i class="pi pi-paypal text-[14px]" style="color: var(--text-body)" />
              <span class="text-[13px] font-medium" style="color: var(--text-strong)">PayPal</span>
            </label>
            <label class="flex cursor-pointer items-center gap-2.5 rounded-xl border p-3" :class="pay === 'transfer' ? 'border-emerald-500 bg-emerald-50/40' : ''" :style="pay === 'transfer' ? {} : { borderColor: 'var(--card-border)' }">
              <RadioButton v-model="pay" value="transfer" />
              <i class="pi pi-building-columns text-[14px]" style="color: var(--text-body)" />
              <span class="text-[13px] font-medium" style="color: var(--text-strong)">Bank transfer</span>
            </label>
          </div>

          <template v-if="pay === 'card'">
            <div class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div class="sm:col-span-2"><label class="field-label">Card number</label><InputText placeholder="4242 4242 4242 4242" class="w-full" /></div>
              <div><label class="field-label">Expiry</label><InputText placeholder="MM / YY" class="w-full" /></div>
              <div><label class="field-label">CVC</label><InputText placeholder="123" class="w-full" /></div>
            </div>
          </template>

          <div class="mt-4 flex justify-between">
            <button class="btn-ghost h-9 text-[13.5px]" @click="step = 1"><i class="pi pi-arrow-left text-[11px]" /> Back</button>
            <button class="btn-brand h-9 text-[13.5px]" @click="step = 3">Review order <i class="pi pi-arrow-right text-[11px]" /></button>
          </div>
        </section>

        <section v-else class="app-card p-5">
          <h2 class="card-title mb-3">Review and place order</h2>
          <div class="rounded-xl p-3" style="background: var(--app-bg)">
            <p class="text-[10.5px] font-bold uppercase tracking-wide" style="color: var(--text-muted)">Ship to</p>
            <p class="mt-1 text-[13px] font-semibold" style="color: var(--text-strong)">{{ shipping.first }} {{ shipping.last }}</p>
            <p class="text-[12px]" style="color: var(--text-muted)">{{ shipping.address }}, {{ shipping.zip }} {{ shipping.city }}, {{ shipping.country }}</p>
            <p class="text-[12px]" style="color: var(--text-muted)">{{ shipping.email }} · {{ shipping.phone }}</p>
          </div>
          <div class="mt-2 rounded-xl p-3" style="background: var(--app-bg)">
            <p class="text-[10.5px] font-bold uppercase tracking-wide" style="color: var(--text-muted)">Payment</p>
            <p class="mt-1 text-[13px]" style="color: var(--text-body)">
              {{ pay === 'card' ? 'Visa ending 4242' : pay === 'paypal' ? 'PayPal account' : 'Bank transfer' }}
            </p>
          </div>
          <div class="mt-3 space-y-2">
            <div v-for="i in items" :key="i.n" class="flex items-center gap-2.5">
              <img :src="`https://picsum.photos/seed/${i.img}/80/80`" class="h-9 w-9 rounded-md object-cover" alt="" />
              <p class="flex-1 text-[12.5px]" style="color: var(--text-body)">{{ i.n }} <span style="color: var(--text-muted)">× {{ i.q }}</span></p>
              <span class="text-[12.5px] font-semibold" style="color: var(--text-strong)">${{ i.p * i.q }}</span>
            </div>
          </div>
          <div class="mt-4 flex justify-between">
            <button class="btn-ghost h-9 text-[13.5px]" @click="step = 2"><i class="pi pi-arrow-left text-[11px]" /> Back</button>
            <button class="btn-brand h-9 text-[13.5px]"><i class="pi pi-lock text-[11px]" /> Place order · ${{ total }}</button>
          </div>
        </section>
      </div>

      <aside class="lg:col-span-4">
        <section class="app-card p-4">
          <h2 class="card-title mb-3">Order summary</h2>
          <div class="space-y-2">
            <div v-for="i in items" :key="i.n" class="flex items-center gap-2">
              <img :src="`https://picsum.photos/seed/${i.img}/80/80`" class="h-8 w-8 rounded-md object-cover" alt="" />
              <div class="min-w-0 flex-1">
                <p class="truncate text-[12px] font-medium" style="color: var(--text-strong)">{{ i.n }}</p>
                <p class="text-[10.5px]" style="color: var(--text-muted)">Qty {{ i.q }}</p>
              </div>
              <span class="text-[12px] font-semibold" style="color: var(--text-body)">${{ i.p * i.q }}</span>
            </div>
          </div>
          <div class="mt-3 space-y-1.5 border-t pt-3 text-[12.5px]" :style="{ borderColor: 'var(--divider)' }">
            <div class="flex justify-between"><span style="color: var(--text-muted)">Subtotal</span><span style="color: var(--text-body)">${{ subtotal }}</span></div>
            <div class="flex justify-between"><span style="color: var(--text-muted)">Shipping</span><span :class="shippingCost === 0 ? 'text-emerald-600' : ''" :style="shippingCost ? { color: 'var(--text-body)' } : {}">{{ shippingCost ? '$' + shippingCost : 'Free' }}</span></div>
            <div class="flex justify-between"><span style="color: var(--text-muted)">VAT (22%)</span><span style="color: var(--text-body)">${{ tax }}</span></div>
            <div class="flex items-baseline justify-between pt-1"><span class="font-semibold" style="color: var(--text-strong)">Total</span><span class="text-[18px] font-bold" style="color: var(--text-strong)">${{ total }}</span></div>
          </div>
        </section>
      </aside>
    </div>
  </div>
</template>
