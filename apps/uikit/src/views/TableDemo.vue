<script setup lang="ts">
import { ref } from 'vue'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Tag from 'primevue/tag'
import InputText from 'primevue/inputtext'
import PageHeader from 'shared/components/common/PageHeader.vue'
import DemoBlock from 'shared/components/common/DemoBlock.vue'

interface Row { id: number; name: string; role: string; team: string; status: string; score: number; avatar: string }

const rows = ref<Row[]>([
  { id: 1, name: 'Amelia Hart', role: 'Design Lead', team: 'Design', status: 'Active', score: 94, avatar: 'img=45' },
  { id: 2, name: 'Marcus Lee', role: 'Front-end', team: 'Engineering', status: 'Active', score: 88, avatar: 'img=33' },
  { id: 3, name: 'Priya Nair', role: 'Product Manager', team: 'Product', status: 'Away', score: 91, avatar: 'img=47' },
  { id: 4, name: 'Tom Mathias', role: 'Platform', team: 'Engineering', status: 'Active', score: 76, avatar: 'img=53' },
  { id: 5, name: 'Sofia Alvarez', role: 'Support', team: 'Operations', status: 'Inactive', score: 82, avatar: 'img=32' }
])
const selected = ref<Row[]>([])
const search = ref('')
const tone = (s: string) => (s === 'Active' ? 'success' : s === 'Away' ? 'warn' : 'secondary')
</script>

<template>
  <div>
    <PageHeader title="Table" subtitle="Sorting, selection, pagination and custom cells." eyebrow="UI Kit" />
    <div class="space-y-3">
      <DemoBlock title="Data table" subtitle="Sortable columns, multi-select and custom body templates">
        <div class="mb-3 flex items-center gap-2">
          <InputText v-model="search" placeholder="Search people…" size="small" class="w-[220px]" />
          <Tag :value="`${selected.length} selected`" severity="secondary" />
          <span class="ml-auto text-[11.5px]" style="color: var(--text-muted)">{{ rows.length }} records</span>
        </div>
        <DataTable v-model:selection="selected" :value="rows.filter(r => r.name.toLowerCase().includes(search.toLowerCase()))" dataKey="id" :rows="5" paginator removableSort size="small">
          <Column selectionMode="multiple" headerStyle="width: 2.5rem" />
          <Column field="name" header="Name" sortable>
            <template #body="{ data }">
              <div class="flex items-center gap-2">
                <img :src="`https://i.pravatar.cc/40?${data.avatar}`" class="h-6 w-6 rounded-full object-cover" alt="" />
                <span class="font-medium" style="color: var(--text-strong)">{{ data.name }}</span>
              </div>
            </template>
          </Column>
          <Column field="role" header="Role" sortable />
          <Column field="team" header="Team" sortable />
          <Column field="status" header="Status" sortable>
            <template #body="{ data }"><Tag :value="data.status" :severity="tone(data.status)" /></template>
          </Column>
          <Column field="score" header="Score" sortable>
            <template #body="{ data }">
              <div class="flex items-center gap-2">
                <div class="h-1.5 w-16 overflow-hidden rounded-full" style="background: var(--app-bg)">
                  <div class="h-full rounded-full" :class="data.score > 85 ? 'bg-emerald-500' : 'bg-amber-400'" :style="{ width: data.score + '%' }" />
                </div>
                <span class="text-[12px]" style="color: var(--text-body)">{{ data.score }}</span>
              </div>
            </template>
          </Column>
        </DataTable>
      </DemoBlock>

      <div class="grid grid-cols-1 gap-3 xl:grid-cols-2">
        <DemoBlock title="Simple table" subtitle="Plain markup for full control">
          <table class="w-full text-left text-[13px]">
            <thead>
              <tr class="border-b text-[10.5px] uppercase tracking-wide" :style="{ borderColor: 'var(--divider)', color: 'var(--text-muted)' }">
                <th class="pb-2 font-bold">Project</th><th class="pb-2 font-bold">Owner</th><th class="pb-2 text-right font-bold">Progress</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="p in [
                { n: '煤航管网', o: 'Amelia', v: 72 },
                { n: 'Data Migration', o: 'Marcus', v: 48 },
                { n: 'Design Tokens', o: 'Priya', v: 91 }
              ]" :key="p.n" class="border-b last:border-0" :style="{ borderColor: 'var(--divider)' }">
                <td class="py-2 font-medium" style="color: var(--text-strong)">{{ p.n }}</td>
                <td class="py-2" style="color: var(--text-body)">{{ p.o }}</td>
                <td class="py-2 text-right font-semibold" style="color: var(--text-body)">{{ p.v }}%</td>
              </tr>
            </tbody>
          </table>
        </DemoBlock>

        <DemoBlock title="Row states" subtitle="Hover, selected and disabled rows">
          <div class="overflow-hidden rounded-lg border" :style="{ borderColor: 'var(--card-border)' }">
            <div v-for="(r, i) in [
              { l: 'Default row', s: '' },
              { l: 'Hovered row', s: 'bg-slate-50' },
              { l: 'Selected row', s: 'bg-emerald-50' },
              { l: 'Disabled row', s: 'opacity-50' }
            ]" :key="r.l" class="flex items-center justify-between border-b px-3 py-2 text-[12.5px] last:border-0" :class="r.s" :style="{ borderColor: 'var(--divider)', color: 'var(--text-body)' }">
              <span>{{ r.l }}</span><span style="color: var(--text-muted)">${{ (i + 1) * 120 }}</span>
            </div>
          </div>
        </DemoBlock>
      </div>
    </div>
  </div>
</template>
