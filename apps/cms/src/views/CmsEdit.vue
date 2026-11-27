<script setup lang="ts">
import { ref } from 'vue'
import InputText from 'primevue/inputtext'
import Textarea from 'primevue/textarea'
import Select from 'primevue/select'
import MultiSelect from 'primevue/multiselect'
import ToggleSwitch from 'primevue/toggleswitch'
import Button from 'primevue/button'
import PageHeader from 'shared/components/common/PageHeader.vue'

const form = ref({
  title: 'Designing dashboards that survive real data',
  slug: 'dashboards-real-data',
  category: 'Design',
  tags: ['Design systems', 'Dashboards'],
  excerpt: 'Production data is messy. Here is how the layout should behave when it is.',
  body: 'Most dashboard designs are evaluated against perfect data: three tidy series, no nulls, a single currency and dates that always align.\n\nProduction data is the opposite. It arrives late, arrives duplicated, and occasionally arrives with a column named total_amt_2.',
  featured: true,
  comments: true
})
</script>

<template>
  <div>
    <PageHeader title="Edit article" subtitle="Changes are saved as a draft until published.">
      <template #actions>
        <Button label="Preview" icon="pi pi-eye" severity="secondary" outlined size="small" />
        <Button label="Save draft" severity="secondary" size="small" />
        <Button label="Publish" icon="pi pi-send" size="small" />
      </template>
    </PageHeader>

    <div class="grid grid-cols-1 gap-4 xl:grid-cols-12">
      <div class="space-y-4 xl:col-span-8">
        <section class="app-card p-5">
          <div class="space-y-3.5">
            <div>
              <label class="field-label">Title</label>
              <InputText v-model="form.title" class="w-full" />
            </div>
            <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label class="field-label">Slug</label>
                <div class="flex items-center gap-1">
                  <span class="text-[12.5px]" style="color: var(--text-muted)">/blog/</span>
                  <InputText v-model="form.slug" class="w-full" />
                </div>
              </div>
              <div>
                <label class="field-label">Category</label>
                <Select v-model="form.category" :options="['Design', 'Engineering', 'Product', 'Growth', 'Operations', 'Culture']" class="w-full" />
              </div>
            </div>
            <div>
              <label class="field-label">Tags</label>
              <MultiSelect v-model="form.tags" :options="['Design systems', 'Dashboards', 'Data density', 'Accessibility', 'Vue', 'PrimeVue']" class="w-full" display="chip" />
            </div>
            <div>
              <label class="field-label">Excerpt</label>
              <Textarea v-model="form.excerpt" rows="2" class="w-full" autoResize />
            </div>
          </div>
        </section>

        <section class="app-card overflow-hidden">
          <div class="flex items-center gap-1 border-b px-3 py-2" :style="{ borderColor: 'var(--divider)' }">
            <button v-for="i in ['pi pi-bold', 'pi pi-italic', 'pi pi-underline', 'pi pi-list', 'pi pi-link', 'pi pi-image', 'pi pi-code']" :key="i" class="flex h-7 w-7 items-center justify-center rounded-md text-[12px] hover:bg-slate-100" style="color: var(--text-body)">
              <i :class="i" />
            </button>
            <span class="ml-auto text-[11.5px]" style="color: var(--text-muted)">Markdown supported</span>
          </div>
          <Textarea v-model="form.body" rows="14" class="w-full border-0 text-[14px] leading-relaxed" style="border: none; box-shadow: none" />
        </section>
      </div>

      <aside class="space-y-4 xl:col-span-4">
        <section class="app-card p-5">
          <h2 class="card-title mb-3">Cover image</h2>
          <div class="overflow-hidden rounded-xl border" :style="{ borderColor: 'var(--card-border)' }">
            <img src="https://picsum.photos/seed/mh1/640/360" class="h-[140px] w-full object-cover" alt="" />
            <div class="flex items-center justify-between p-2">
              <span class="truncate text-[11.5px]" style="color: var(--text-muted)">cover-dashboards.jpg · 1.2 MB</span>
              <Button icon="pi pi-trash" text rounded size="small" severity="danger" />
            </div>
          </div>
          <button class="mt-2 flex w-full items-center justify-center gap-1.5 rounded-[9px] border border-dashed py-2.5 text-[12.5px] font-medium" :style="{ borderColor: 'var(--card-border)', color: 'var(--text-muted)' }">
            <i class="pi pi-upload text-[12px]" /> Replace image
          </button>
        </section>

        <section class="app-card p-5">
          <h2 class="card-title mb-3">Publishing</h2>
          <div class="space-y-3">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-[13px] font-medium" style="color: var(--text-body)">Featured</p>
                <p class="text-[11.5px]" style="color: var(--text-muted)">Pin to the blog homepage</p>
              </div>
              <ToggleSwitch v-model="form.featured" />
            </div>
            <div class="flex items-center justify-between">
              <div>
                <p class="text-[13px] font-medium" style="color: var(--text-body)">Comments</p>
                <p class="text-[11.5px]" style="color: var(--text-muted)">Allow reader discussion</p>
              </div>
              <ToggleSwitch v-model="form.comments" />
            </div>
            <div class="border-t pt-3" :style="{ borderColor: 'var(--divider)' }">
              <label class="field-label">Publish date</label>
              <InputText value="Jan 18, 2026" class="w-full" />
            </div>
            <div>
              <label class="field-label">Author</label>
              <div class="flex items-center gap-2 rounded-[10px] border px-2.5 py-2" :style="{ borderColor: 'var(--card-border)' }">
                <img src="https://i.pravatar.cc/40?img=45" class="h-6 w-6 rounded-full object-cover" alt="" />
                <span class="text-[13px]" style="color: var(--text-body)">Amelia Hart</span>
                <i class="pi pi-angle-down ml-auto text-[11px]" style="color: var(--text-muted)" />
              </div>
            </div>
          </div>
        </section>

        <section class="app-card p-5">
          <h2 class="card-title mb-2">SEO preview</h2>
          <div class="rounded-lg border p-3" :style="{ borderColor: 'var(--card-border)' }">
            <p class="text-[11.5px] text-emerald-700">mh.local › blog › {{ form.slug }}</p>
            <p class="mt-0.5 text-[13.5px] font-semibold leading-snug text-sky-700">{{ form.title }}</p>
            <p class="mt-1 line-clamp-2 text-[11.5px] leading-relaxed" style="color: var(--text-muted)">{{ form.excerpt }}</p>
          </div>
        </section>
      </aside>
    </div>
  </div>
</template>
