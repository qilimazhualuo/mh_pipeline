<script setup lang="ts">
import { computed, ref } from 'vue'
import PageHeader from 'shared/components/common/PageHeader.vue'
import Checkbox from 'primevue/checkbox'
import Slider from 'primevue/slider'

const categories = [
  { n: 'Audio', c: 24 }, { n: 'Lighting', c: 18 }, { n: 'Bags', c: 12 },
  { n: 'Peripherals', c: 31 }, { n: 'Stationery', c: 9 }, { n: 'Home', c: 16 }
]
const picked = ref<string[]>([])
const price = ref([50, 400])
const sort = ref('Popular')
const query = ref('')

const products = [
  { id: 1, n: 'Aero Wireless Headphones', c: 'Audio', p: 249, old: 299, rating: 4.8, reviews: 214, img: 'prod1', tag: 'Best seller', tone: 'bg-emerald-500' },
  { id: 2, n: 'Meridian Desk Lamp', c: 'Lighting', p: 89, old: 0, rating: 4.6, reviews: 132, img: 'prod2', tag: '', tone: '' },
  { id: 3, n: 'Kraft Travel Backpack', c: 'Bags', p: 159, old: 0, rating: 4.7, reviews: 96, img: 'prod3', tag: 'Low stock', tone: 'bg-amber-500' },
  { id: 4, n: 'Slate Mechanical Keyboard', c: 'Peripherals', p: 179, old: 209, rating: 4.9, reviews: 308, img: 'prod4', tag: 'New', tone: 'bg-sky-500' },
  { id: 5, n: 'Linen Notebook A5', c: 'Stationery', p: 24, old: 0, rating: 4.4, reviews: 88, img: 'prod5', tag: '', tone: '' },
  { id: 6, n: 'Copper Pendant Light', c: 'Lighting', p: 219, old: 0, rating: 4.5, reviews: 64, img: 'prod6', tag: '', tone: '' },
  { id: 7, n: 'Canvas Weekender Bag', c: 'Bags', p: 129, old: 149, rating: 4.6, reviews: 142, img: 'prod7', tag: '', tone: '' },
  { id: 8, n: 'Walnut Monitor Stand', c: 'Home', p: 79, old: 0, rating: 4.8, reviews: 176, img: 'prod8', tag: '', tone: '' },
  { id: 9, n: 'Studio Microphone', c: 'Audio', p: 189, old: 0, rating: 4.7, reviews: 121, img: 'prod9', tag: '', tone: '' }
]

const filtered = computed(() =>
  products.filter((p) => {
    const okC = !picked.value.length || picked.value.includes(p.c)
    const okP = p.p >= price.value[0] && p.p <= price.value[1]
    const okQ = !query.value || p.n.toLowerCase().includes(query.value.toLowerCase())
    return okC && okP && okQ
  })
)
</script>

<template>
  <div>
    <PageHeader title="Product List" subtitle="124 products across six categories." eyebrow="E-commerce">
      <template #actions>
        <button class="btn-ghost h-9 text-[13.5px]"><i class="pi pi-upload text-[12px]" /> Import</button>
        <button class="btn-brand h-9 text-[13.5px]"><i class="pi pi-plus text-[12px]" /> New product</button>
      </template>
    </PageHeader>

    <div class="grid grid-cols-1 gap-3 lg:grid-cols-12">
      <aside class="space-y-3 lg:col-span-3">
        <section class="app-card p-4">
          <div class="relative">
            <i class="pi pi-search absolute left-2.5 top-1/2 -translate-y-1/2 text-[11px]" style="color: var(--text-muted)" />
            <input v-model="query" placeholder="Search products" class="h-8 w-full rounded-lg border pl-7 pr-2 text-[12.5px] outline-none" :style="{ borderColor: 'var(--card-border)', background: 'var(--card-bg)', color: 'var(--text-body)' }" />
          </div>
        </section>

        <section class="app-card p-4">
          <p class="mb-2 text-[11px] font-bold uppercase tracking-[0.09em]" style="color: var(--text-muted)">Category</p>
          <div v-for="c in categories" :key="c.n" class="flex items-center gap-2 py-[5px]">
            <Checkbox v-model="picked" :value="c.n" :inputId="c.n" />
            <label :for="c.n" class="flex-1 text-[12.5px]" style="color: var(--text-body)">{{ c.n }}</label>
            <span class="text-[10.5px]" style="color: var(--text-muted)">{{ c.c }}</span>
          </div>
        </section>

        <section class="app-card p-4">
          <p class="mb-3 text-[11px] font-bold uppercase tracking-[0.09em]" style="color: var(--text-muted)">Price range</p>
          <Slider v-model="price" range :min="0" :max="500" :step="10" />
          <div class="mt-2 flex items-center justify-between text-[12px]" style="color: var(--text-body)">
            <span>${{ price[0] }}</span><span style="color: var(--text-muted)">to</span><span>${{ price[1] }}</span>
          </div>
        </section>

        <section class="app-card p-4">
          <p class="mb-2 text-[11px] font-bold uppercase tracking-[0.09em]" style="color: var(--text-muted)">Rating</p>
          <div v-for="r in [4, 3, 2]" :key="r" class="flex items-center gap-1.5 py-1">
            <span class="flex gap-[1px]">
              <i v-for="i in 5" :key="i" class="pi pi-star-fill text-[10px]" :class="i <= r ? 'text-amber-400' : 'text-slate-200'" />
            </span>
            <span class="text-[11.5px]" style="color: var(--text-muted)">& up</span>
          </div>
        </section>
      </aside>

      <div class="lg:col-span-9">
        <div class="mb-2.5 flex items-center justify-between">
          <p class="text-[12.5px]" style="color: var(--text-muted)">Showing <span class="font-semibold" style="color: var(--text-strong)">{{ filtered.length }}</span> products</p>
          <div class="relative">
            <select v-model="sort" class="h-8 appearance-none rounded-lg border pl-2.5 pr-7 text-[12.5px] outline-none" :style="{ borderColor: 'var(--card-border)', background: 'var(--card-bg)', color: 'var(--text-body)' }">
              <option v-for="s in ['Popular', 'Price: low to high', 'Price: high to low', 'Newest']" :key="s">{{ s }}</option>
            </select>
            <i class="pi pi-angle-down pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px]" style="color: var(--text-muted)" />
          </div>
        </div>

        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <article v-for="p in filtered" :key="p.id" class="app-card group overflow-hidden transition-shadow hover:shadow-pop">
            <div class="relative overflow-hidden">
              <img :src="`https://picsum.photos/seed/${p.img}/480/360`" class="h-[168px] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" alt="" />
              <span v-if="p.tag" class="absolute left-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-bold text-white" :class="p.tone">{{ p.tag }}</span>
              <button class="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-slate-500 opacity-0 transition-opacity group-hover:opacity-100">
                <i class="pi pi-heart text-[12px]" />
              </button>
            </div>
            <div class="p-3">
              <p class="text-[10.5px] uppercase tracking-wide" style="color: var(--text-muted)">{{ p.c }}</p>
              <router-link :to="`/ecommerce/product/${p.id}`" class="mt-0.5 block truncate text-[13.5px] font-semibold hover:text-emerald-600" style="color: var(--text-strong)">{{ p.n }}</router-link>
              <div class="mt-1 flex items-center gap-1">
                <i class="pi pi-star-fill text-[9px] text-amber-400" />
                <span class="text-[11px] font-medium" style="color: var(--text-body)">{{ p.rating }}</span>
                <span class="text-[10.5px]" style="color: var(--text-muted)">({{ p.reviews }})</span>
              </div>
              <div class="mt-2 flex items-center justify-between">
                <div class="flex items-baseline gap-1.5">
                  <span class="text-[15px] font-bold" style="color: var(--text-strong)">${{ p.p }}</span>
                  <span v-if="p.old" class="text-[11px] line-through" style="color: var(--text-muted)">${{ p.old }}</span>
                </div>
                <button class="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500 text-white hover:bg-emerald-600">
                  <i class="pi pi-shopping-cart text-[11px]" />
                </button>
              </div>
            </div>
          </article>
        </div>

        <div class="mt-3 flex items-center justify-between">
          <p class="text-[12px]" style="color: var(--text-muted)">Page 1 of 14</p>
          <div class="flex gap-1">
            <button v-for="n in [1, 2, 3, '…', 14]" :key="String(n)" class="flex h-7 min-w-7 items-center justify-center rounded-md border px-1.5 text-[12px]" :class="n === 1 ? 'bg-slate-900 text-white' : ''" :style="n === 1 ? {} : { borderColor: 'var(--card-border)', color: 'var(--text-body)' }">{{ n }}</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
