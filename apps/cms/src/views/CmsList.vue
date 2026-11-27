<script setup lang="ts">
import { computed, ref } from 'vue'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Tag from 'primevue/tag'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import Select from 'primevue/select'
import Dialog from 'primevue/dialog'
import PageHeader from 'shared/components/common/PageHeader.vue'

interface Article {
  id: number
  title: string
  slug: string
  category: string
  author: string
  avatar: string
  status: 'Published' | 'Draft' | 'Review'
  updated: string
  views: number
  cover: string
}

const articles = ref<Article[]>([
  { id: 1, title: 'Designing dashboards that survive real data', slug: 'dashboards-real-data', category: 'Design', author: 'Amelia Hart', avatar: 'https://i.pravatar.cc/40?img=45', status: 'Published', updated: 'Jan 18, 2026', views: 8420, cover: 'https://picsum.photos/seed/mh1/120/80' },
  { id: 2, title: 'A practical guide to component tokens', slug: 'component-tokens-guide', category: 'Engineering', author: 'Marcus Lee', avatar: 'https://i.pravatar.cc/40?img=33', status: 'Published', updated: 'Jan 16, 2026', views: 6210, cover: 'https://picsum.photos/seed/mh2/120/80' },
  { id: 3, title: 'Pricing experiments we reverted', slug: 'pricing-experiments', category: 'Growth', author: 'Priya Nair', avatar: 'https://i.pravatar.cc/40?img=47', status: 'Draft', updated: 'Jan 15, 2026', views: 0, cover: 'https://picsum.photos/seed/mh3/120/80' },
  { id: 4, title: 'Shipping an admin console in six weeks', slug: 'admin-console-six-weeks', category: 'Engineering', author: 'Gene Russell', avatar: 'https://i.pravatar.cc/40?img=12', status: 'Review', updated: 'Jan 14, 2026', views: 0, cover: 'https://picsum.photos/seed/mh4/120/80' },
  { id: 5, title: 'What support tickets tell you about onboarding', slug: 'support-tickets-onboarding', category: 'Product', author: 'Sofia Alvarez', avatar: 'https://i.pravatar.cc/40?img=32', status: 'Published', updated: 'Jan 11, 2026', views: 4180, cover: 'https://picsum.photos/seed/mh5/120/80' },
  { id: 6, title: 'Dark mode without the double maintenance', slug: 'dark-mode-maintenance', category: 'Design', author: 'Amelia Hart', avatar: 'https://i.pravatar.cc/40?img=45', status: 'Draft', updated: 'Jan 09, 2026', views: 0, cover: 'https://picsum.photos/seed/mh6/120/80' },
  { id: 7, title: 'Our incident review template', slug: 'incident-review-template', category: 'Operations', author: 'Tom Mathias', avatar: 'https://i.pravatar.cc/40?img=53', status: 'Published', updated: 'Jan 06, 2026', views: 3920, cover: 'https://picsum.photos/seed/mh7/120/80' },
  { id: 8, title: 'Hiring designers who write', slug: 'hiring-designers-who-write', category: 'Culture', author: 'Priya Nair', avatar: 'https://i.pravatar.cc/40?img=47', status: 'Review', updated: 'Jan 03, 2026', views: 0, cover: 'https://picsum.photos/seed/mh8/120/80' }
])

const search = ref('')
const status = ref<string | null>(null)
const selected = ref<Article[]>([])
const showNew = ref(false)
const statusOptions = ['Published', 'Draft', 'Review']

const filtered = computed(() =>
  articles.value.filter((a) => {
    const matchQ = !search.value || (a.title + a.author + a.category).toLowerCase().includes(search.value.toLowerCase())
    const matchS = !status.value || a.status === status.value
    return matchQ && matchS
  })
)

const severity = (s: string) => (s === 'Published' ? 'success' : s === 'Draft' ? 'secondary' : 'warn')

function removeSelected() {
  articles.value = articles.value.filter((a) => !selected.value.some((s) => s.id === a.id))
  selected.value = []
}
</script>

<template>
  <div>
    <PageHeader title="Content" subtitle="Manage articles, authors and publishing status.">
      <template #actions>
        <Button label="New article" icon="pi pi-plus" size="small" @click="showNew = true" />
      </template>
    </PageHeader>

    <div class="app-card overflow-hidden">
      <div class="flex flex-wrap items-center gap-2 border-b p-3" :style="{ borderColor: 'var(--divider)' }">
        <div class="relative">
          <i class="pi pi-search absolute left-2.5 top-1/2 -translate-y-1/2 text-[12px]" style="color: var(--text-muted)" />
          <InputText v-model="search" placeholder="Search articles…" class="h-9 w-[240px] pl-8 text-[13.5px]" />
        </div>
        <Select v-model="status" :options="statusOptions" placeholder="All statuses" showClear class="h-9 w-[168px] text-[13.5px]" />
        <span class="text-[12.5px]" style="color: var(--text-muted)">{{ filtered.length }} of {{ articles.length }} articles</span>

        <div class="ml-auto flex items-center gap-1.5">
          <Button v-if="selected.length" :label="`Delete (${selected.length})`" icon="pi pi-trash" severity="danger" text size="small" @click="removeSelected" />
          <Button label="Export" icon="pi pi-download" severity="secondary" outlined size="small" />
          <Button icon="pi pi-filter" severity="secondary" outlined size="small" />
        </div>
      </div>

      <DataTable
        v-model:selection="selected"
        :value="filtered"
        dataKey="id"
        paginator
        :rows="6"
        :rowsPerPageOptions="[6, 12, 24]"
        removableSort
        class="text-[13.5px]"
      >
        <Column selectionMode="multiple" headerStyle="width: 3rem" />
        <Column field="title" header="Article" sortable style="min-width: 320px">
          <template #body="{ data }">
            <div class="flex items-center gap-3">
              <img :src="data.cover" class="h-10 w-14 shrink-0 rounded-md object-cover" alt="" />
              <div class="min-w-0">
                <router-link to="/detail" class="block truncate font-semibold hover:text-emerald-600" style="color: var(--text-strong)">{{ data.title }}</router-link>
                <span class="text-[11.5px]" style="color: var(--text-muted)">/blog/{{ data.slug }}</span>
              </div>
            </div>
          </template>
        </Column>
        <Column field="category" header="Category" sortable style="width: 130px">
          <template #body="{ data }">
            <span class="rounded-md px-1.5 py-0.5 text-[11.5px] font-medium" style="background: var(--app-bg); color: var(--text-body)">{{ data.category }}</span>
          </template>
        </Column>
        <Column field="author" header="Author" sortable style="width: 170px">
          <template #body="{ data }">
            <div class="flex items-center gap-2">
              <img :src="data.avatar" class="h-6 w-6 rounded-full object-cover" alt="" />
              <span style="color: var(--text-body)">{{ data.author }}</span>
            </div>
          </template>
        </Column>
        <Column field="status" header="Status" sortable style="width: 120px">
          <template #body="{ data }">
            <Tag :value="data.status" :severity="severity(data.status)" />
          </template>
        </Column>
        <Column field="views" header="Views" sortable style="width: 100px">
          <template #body="{ data }">
            <span style="color: var(--text-body)">{{ data.views ? data.views.toLocaleString() : '—' }}</span>
          </template>
        </Column>
        <Column field="updated" header="Updated" sortable style="width: 130px" />
        <Column header="" style="width: 56px">
          <template #body>
            <div class="flex justify-end gap-1">
              <router-link to="/edit"><Button icon="pi pi-pencil" text rounded size="small" severity="secondary" /></router-link>
              <Button icon="pi pi-ellipsis-v" text rounded size="small" severity="secondary" />
            </div>
          </template>
        </Column>
      </DataTable>
    </div>

    <Dialog v-model:visible="showNew" header="New article" :style="{ width: '420px' }" modal>
      <div class="space-y-3 pt-1">
        <div>
          <label class="field-label">Title</label>
          <InputText class="w-full" placeholder="Article title" />
        </div>
        <div>
          <label class="field-label">Category</label>
          <Select :options="['Design', 'Engineering', 'Product', 'Growth', 'Operations']" class="w-full" placeholder="Choose a category" />
        </div>
      </div>
      <template #footer>
        <Button label="Cancel" severity="secondary" text @click="showNew = false" />
        <Button label="Create draft" @click="showNew = false" />
      </template>
    </Dialog>
  </div>
</template>
