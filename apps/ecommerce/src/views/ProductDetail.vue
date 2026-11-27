<script setup lang="ts">
import { ref } from 'vue'
import PageHeader from 'shared/components/common/PageHeader.vue'
import InputNumber from 'primevue/inputnumber'
import Tabs from 'primevue/tabs'
import TabList from 'primevue/tablist'
import Tab from 'primevue/tab'
import TabPanels from 'primevue/tabpanels'
import TabPanel from 'primevue/tabpanel'

const qty = ref(1)
const color = ref('Graphite')
const gallery = ['prod1', 'prod1b', 'prod1c', 'prod1d']
const active = ref(0)

const specs = [
  ['Driver', '40 mm dynamic'], ['Battery', '38 hours (ANC on)'], ['Bluetooth', '5.4, multipoint'],
  ['Weight', '248 g'], ['Microphones', '6 beam-forming'], ['Charging', 'USB-C, 10 min = 6 h']
]

const related = [
  { n: 'Studio Microphone', p: 189, img: 'prod9' },
  { n: 'Walnut Monitor Stand', p: 79, img: 'prod8' },
  { n: 'Slate Mechanical Keyboard', p: 179, img: 'prod4' },
  { n: 'Meridian Desk Lamp', p: 89, img: 'prod2' }
]

const reviews = [
  { n: 'Amelia Hart', a: 'img=45', r: 5, t: 'Two months in', d: 'The ANC is genuinely good on a plane, and the multipoint switching actually works without dropping audio.' },
  { n: 'Marcus Lee', a: 'img=33', r: 4, t: 'Great sound, tight fit', d: 'Sound is excellent. Clamp force is a little high for the first week but it settles.' }
]
</script>

<template>
  <div>
    <nav class="mb-3 flex items-center gap-1 text-[12px]" style="color: var(--text-muted)">
      <router-link to="/overview" class="hover:text-emerald-600">E-commerce</router-link>
      <i class="pi pi-angle-right text-[9px]" />
      <router-link to="/products" class="hover:text-emerald-600">Products</router-link>
      <i class="pi pi-angle-right text-[9px]" />
      <span style="color: var(--text-strong)">Aero Wireless Headphones</span>
    </nav>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <section class="lg:col-span-7">
        <div class="app-card overflow-hidden p-2">
          <img :src="`https://picsum.photos/seed/${gallery[active]}/900/700`" class="h-[400px] w-full rounded-lg object-cover" alt="" />
        </div>
        <div class="mt-2 grid grid-cols-4 gap-2">
          <button v-for="(g, i) in gallery" :key="g" class="app-card overflow-hidden p-1 transition-all" :class="active === i ? 'ring-2 ring-emerald-500' : ''" @click="active = i">
            <img :src="`https://picsum.photos/seed/${g}/200/160`" class="h-[64px] w-full rounded object-cover" alt="" />
          </button>
        </div>
      </section>

      <section class="lg:col-span-5">
        <span class="pill bg-emerald-50 text-emerald-700">Best seller</span>
        <h1 class="mt-2 text-[25px] font-bold leading-tight tracking-[-0.02em]" style="color: var(--text-strong)">Aero Wireless Headphones</h1>
        <div class="mt-1.5 flex items-center gap-1.5">
          <span class="flex gap-[1px]"><i v-for="i in 5" :key="i" class="pi pi-star-fill text-[11px]" :class="i <= 4 ? 'text-amber-400' : 'text-amber-300'" /></span>
          <span class="text-[12px] font-semibold" style="color: var(--text-body)">4.8</span>
          <span class="text-[11.5px]" style="color: var(--text-muted)">· 214 reviews</span>
        </div>

        <div class="mt-3 flex items-baseline gap-2">
          <span class="text-[28px] font-bold" style="color: var(--text-strong)">$249</span>
          <span class="text-[14px] line-through" style="color: var(--text-muted)">$299</span>
          <span class="pill bg-rose-50 text-rose-600">-17%</span>
        </div>
        <p class="mt-2 text-[13.5px] leading-relaxed" style="color: var(--text-body)">
          Adaptive noise cancellation, 38-hour battery and multipoint switching. Designed for open offices and long flights.
        </p>

        <div class="mt-4">
          <p class="field-label">Colour — {{ color }}</p>
          <div class="flex gap-2">
            <button v-for="c in [{ n: 'Graphite', v: '#334155' }, { n: 'Sand', v: '#d6c7ad' }, { n: 'Forest', v: '#1f513f' }]" :key="c.n" class="flex h-7 w-7 items-center justify-center rounded-full ring-offset-2 transition-all" :class="color === c.n ? 'ring-2 ring-emerald-500' : ''" :style="{ background: c.v }" @click="color = c.n" />
          </div>
        </div>

        <div class="mt-4 flex items-end gap-2">
          <div>
            <p class="field-label">Quantity</p>
            <InputNumber v-model="qty" showButtons :min="1" :max="10" inputClass="w-14 text-center" />
          </div>
          <button class="btn-brand h-10 flex-1"><i class="pi pi-shopping-cart text-[13px]" /> Add to cart</button>
          <button class="btn-ghost h-10 w-10 px-0"><i class="pi pi-heart text-[14px]" /></button>
        </div>

        <div class="mt-3 space-y-1.5 rounded-xl border p-3" :style="{ borderColor: 'var(--card-border)' }">
          <p class="flex items-center gap-2 text-[12px]" style="color: var(--text-body)"><i class="pi pi-truck text-[12px] text-emerald-600" /> Free shipping over $100 · arrives in 3–5 days</p>
          <p class="flex items-center gap-2 text-[12px]" style="color: var(--text-body)"><i class="pi pi-replay text-[12px] text-emerald-600" /> 30-day returns, prepaid label included</p>
          <p class="flex items-center gap-2 text-[12px]" style="color: var(--text-body)"><i class="pi pi-shield text-[12px] text-emerald-600" /> 2-year warranty</p>
        </div>

        <div class="mt-3 flex items-center gap-2 text-[11.5px]" style="color: var(--text-muted)">
          <span class="flex h-1.5 w-1.5 rounded-full bg-emerald-500" /> In stock — 128 units available
        </div>
      </section>
    </div>

    <div class="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-12">
      <section class="app-card overflow-hidden p-4 lg:col-span-8">
        <Tabs value="0">
          <TabList>
            <Tab value="0">Description</Tab>
            <Tab value="1">Specifications</Tab>
            <Tab value="2">Reviews (214)</Tab>
            <Tab value="3">Shipping</Tab>
          </TabList>
          <TabPanels>
            <TabPanel value="0">
              <div class="space-y-2.5 pt-2 text-[13.5px] leading-relaxed" style="color: var(--text-body)">
                <p>Aero is built around a 40 mm dynamic driver with a slight sub-bass lift, tuned to stay intelligible at low volume rather than impressive on a showroom floor.</p>
                <p>Six beam-forming microphones handle calls; the two internal ones measure ear-canal pressure every 200 ms and adjust cancellation accordingly.</p>
                <ul class="list-disc space-y-1 pl-5">
                  <li>Adaptive ANC with a transparency mode that does not amplify wind</li>
                  <li>Multipoint pairing across two devices, switchable without re-pairing</li>
                  <li>USB-C fast charge — ten minutes for six hours of playback</li>
                </ul>
              </div>
            </TabPanel>
            <TabPanel value="1">
              <dl class="grid grid-cols-1 gap-x-6 gap-y-2 pt-2 sm:grid-cols-2">
                <div v-for="s in specs" :key="s[0]" class="flex justify-between border-b py-1.5 text-[13px]" :style="{ borderColor: 'var(--divider)' }">
                  <dt style="color: var(--text-muted)">{{ s[0] }}</dt><dd class="font-medium" style="color: var(--text-strong)">{{ s[1] }}</dd>
                </div>
              </dl>
            </TabPanel>
            <TabPanel value="2">
              <div class="pt-2">
                <div v-for="r in reviews" :key="r.n" class="border-b py-3 last:border-0" :style="{ borderColor: 'var(--divider)' }">
                  <div class="flex items-center gap-2">
                    <img :src="`https://i.pravatar.cc/40?${r.a}`" class="h-6 w-6 rounded-full object-cover" alt="" />
                    <span class="text-[12.5px] font-semibold" style="color: var(--text-strong)">{{ r.n }}</span>
                    <span class="flex gap-[1px]"><i v-for="i in 5" :key="i" class="pi pi-star-fill text-[9px]" :class="i <= r.r ? 'text-amber-400' : 'text-slate-200'" /></span>
                    <span class="ml-auto text-[10.5px]" style="color: var(--text-muted)">{{ r.t }}</span>
                  </div>
                  <p class="mt-1.5 text-[12.5px] leading-relaxed" style="color: var(--text-body)">{{ r.d }}</p>
                </div>
              </div>
            </TabPanel>
            <TabPanel value="3">
              <p class="pt-2 text-[13.5px] leading-relaxed" style="color: var(--text-body)">Orders placed before 14:00 CET ship the same day. Delivery is free above $100 within the EU and takes three to five business days. Returns are accepted within 30 days in original condition.</p>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </section>

      <aside class="lg:col-span-4">
        <section class="app-card p-4">
          <h2 class="card-title mb-3">You may also like</h2>
          <div class="grid grid-cols-2 gap-2.5">
            <router-link v-for="r in related" :key="r.n" :to="`/ecommerce/product/${r.img}`" class="group">
              <img :src="`https://picsum.photos/seed/${r.img}/240/180`" class="h-[76px] w-full rounded-lg object-cover" alt="" />
              <p class="mt-1 truncate text-[11.5px] font-medium group-hover:text-emerald-600" style="color: var(--text-strong)">{{ r.n }}</p>
              <p class="text-[11px] font-semibold" style="color: var(--text-muted)">${{ r.p }}</p>
            </router-link>
          </div>
        </section>
      </aside>
    </div>
  </div>
</template>
