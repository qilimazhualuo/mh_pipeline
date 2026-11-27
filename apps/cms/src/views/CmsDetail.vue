<script setup lang="ts">
import PageHeader from 'shared/components/common/PageHeader.vue'
import Tag from 'primevue/tag'
import Button from 'primevue/button'

const tags = ['Design systems', 'Dashboards', 'Data density', 'Accessibility']
const related = [
  { title: 'A practical guide to component tokens', date: 'Jan 16, 2026', cover: 'https://picsum.photos/seed/mh2/160/100' },
  { title: 'Dark mode without the double maintenance', date: 'Jan 09, 2026', cover: 'https://picsum.photos/seed/mh6/160/100' },
  { title: 'Shipping an admin console in six weeks', date: 'Jan 14, 2026', cover: 'https://picsum.photos/seed/mh4/160/100' }
]
</script>

<template>
  <div>
    <PageHeader title="Article preview" eyebrow="Content / Blog" subtitle="Published Jan 18, 2026 · 8 min read">
      <template #actions>
        <router-link to="/"><Button label="Back" icon="pi pi-arrow-left" severity="secondary" outlined size="small" /></router-link>
        <router-link to="/edit"><Button label="Edit" icon="pi pi-pencil" size="small" /></router-link>
      </template>
    </PageHeader>

    <div class="grid grid-cols-1 gap-4 xl:grid-cols-12">
      <article class="app-card overflow-hidden xl:col-span-8">
        <img src="https://picsum.photos/seed/mh1/1200/480" class="h-[260px] w-full object-cover" alt="" />
        <div class="p-6">
          <div class="flex flex-wrap items-center gap-2">
            <Tag value="Design" severity="success" />
            <Tag value="Featured" severity="secondary" />
            <span class="text-[12px]" style="color: var(--text-muted)">Updated Jan 18, 2026 · 8,420 views</span>
          </div>
          <h1 class="mt-3 text-[28px] font-bold leading-tight tracking-[-0.02em]" style="color: var(--text-strong)">
            Designing dashboards that survive real data
          </h1>

          <div class="mt-4 flex items-center gap-2.5 border-b pb-4" :style="{ borderColor: 'var(--divider)' }">
            <img src="https://i.pravatar.cc/80?img=45" class="h-9 w-9 rounded-full object-cover" alt="" />
            <div>
              <p class="text-[13.5px] font-semibold" style="color: var(--text-strong)">Amelia Hart</p>
              <p class="text-[11.5px]" style="color: var(--text-muted)">Design Lead · Northwind</p>
            </div>
            <div class="ml-auto flex gap-1.5">
              <Button icon="pi pi-twitter" text rounded size="small" severity="secondary" />
              <Button icon="pi pi-link" text rounded size="small" severity="secondary" />
              <Button icon="pi pi-bookmark" text rounded size="small" severity="secondary" />
            </div>
          </div>

          <div class="prose-body mt-4 space-y-3.5 text-[14.5px] leading-[1.75]" style="color: var(--text-body)">
            <p>
              Most dashboard designs are evaluated against perfect data: three tidy series, no nulls, a single currency and dates
              that always align. Production data is the opposite. It arrives late, arrives duplicated, and occasionally arrives
              with a column named <code class="rounded bg-slate-100 px-1 py-0.5 text-[13px]">total_amt_2</code>.
            </p>
            <p>
              The difference between a dashboard that survives and one that gets abandoned is rarely visual polish. It is whether
              the layout still communicates when a number is missing, when a series is empty, and when a label is four times
              longer than the designer expected.
            </p>
            <h2 class="pt-2 text-[18px] font-semibold" style="color: var(--text-strong)">Design for the empty state first</h2>
            <p>
              Start every widget by asking what it renders with zero rows. A table with no rows should explain why, not simply
              collapse. A chart with one data point should not draw a diagonal line from the origin. These cases take ten minutes
              each and remove most of the support tickets later.
            </p>
            <blockquote class="rounded-r-lg border-l-[3px] border-emerald-500 bg-emerald-50/60 px-4 py-3 text-[14px] italic">
              “If the empty state is an afterthought, the dashboard is an afterthought.”
            </blockquote>
            <h2 class="pt-2 text-[18px] font-semibold" style="color: var(--text-strong)">Density is a feature</h2>
            <p>
              Operational users read the same screen forty times a day. They want more rows per viewport and fewer decorative
              elements. Marketing pages optimise for first impressions; consoles optimise for the hundredth impression. That is
              why the tables here use 12.5px type and 28px rows rather than the 16px/48px rhythm of a landing page.
            </p>
            <ul class="list-disc space-y-1.5 pl-5">
              <li>Keep the primary metric within the first two seconds of scanning.</li>
              <li>Never encode the same value twice — colour, length and label should not all repeat it.</li>
              <li>Put filters where the data starts, not in a global toolbar three screens away.</li>
            </ul>
          </div>

          <div class="mt-5 flex flex-wrap gap-1.5 border-t pt-4" :style="{ borderColor: 'var(--divider)' }">
            <span v-for="t in tags" :key="t" class="rounded-full px-2.5 py-1 text-[11.5px] font-medium" style="background: var(--app-bg); color: var(--text-body)">#{{ t }}</span>
          </div>
        </div>
      </article>

      <aside class="space-y-3 xl:col-span-4">
        <section class="app-card p-4">
          <h2 class="card-title mb-3">Publishing</h2>
          <dl class="space-y-2.5 text-[13px]">
            <div class="flex justify-between"><dt style="color: var(--text-muted)">Status</dt><dd><Tag value="Published" severity="success" /></dd></div>
            <div class="flex justify-between"><dt style="color: var(--text-muted)">Visibility</dt><dd style="color: var(--text-body)">Public</dd></div>
            <div class="flex justify-between"><dt style="color: var(--text-muted)">Author</dt><dd style="color: var(--text-body)">Amelia Hart</dd></div>
            <div class="flex justify-between"><dt style="color: var(--text-muted)">Created</dt><dd style="color: var(--text-body)">Jan 04, 2026</dd></div>
            <div class="flex justify-between"><dt style="color: var(--text-muted)">Reading time</dt><dd style="color: var(--text-body)">8 min</dd></div>
            <div class="flex justify-between"><dt style="color: var(--text-muted)">Words</dt><dd style="color: var(--text-body)">1,284</dd></div>
          </dl>
        </section>

        <section class="app-card p-4">
          <h2 class="card-title mb-3">Related articles</h2>
          <div v-for="r in related" :key="r.title" class="flex gap-2.5 border-b py-2.5 last:border-0" :style="{ borderColor: 'var(--divider)' }">
            <img :src="r.cover" class="h-11 w-16 shrink-0 rounded-md object-cover" alt="" />
            <div class="min-w-0">
              <p class="line-clamp-2 text-[12.5px] font-medium leading-snug" style="color: var(--text-strong)">{{ r.title }}</p>
              <p class="mt-0.5 text-[11px]" style="color: var(--text-muted)">{{ r.date }}</p>
            </div>
          </div>
        </section>

        <section class="app-card p-4">
          <h2 class="card-title mb-2">Performance</h2>
          <div class="flex items-end gap-1.5" v-for="i in 1" :key="i">
            <div v-for="(h, idx) in [30, 42, 38, 56, 64, 52, 72, 68, 80, 74, 88, 92]" :key="idx" class="flex-1 rounded-sm bg-emerald-500/80" :style="{ height: h + 'px' }" />
          </div>
          <p class="mt-2 text-[11.5px]" style="color: var(--text-muted)">Views over the last 12 weeks</p>
        </section>
      </aside>
    </div>
  </div>
</template>
