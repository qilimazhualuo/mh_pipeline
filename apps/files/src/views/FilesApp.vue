<script setup lang="ts">
import { computed, ref } from 'vue'
import PageHeader from 'shared/components/common/PageHeader.vue'
import Button from 'primevue/button'

const breadcrumb = ref<string[]>(['Home'])
const view = ref<'grid' | 'list'>('grid')

const folders = [
  { name: 'Design Assets', files: 148, size: '2.4 GB', color: 'bg-sky-50 text-sky-600', icon: 'pi pi-palette', updated: '2h ago', members: 6 },
  { name: 'Product Docs', files: 92, size: '816 MB', color: 'bg-emerald-50 text-emerald-600', icon: 'pi pi-file', updated: 'Yesterday', members: 4 },
  { name: 'Client Deliverables', files: 37, size: '1.1 GB', color: 'bg-amber-50 text-amber-600', icon: 'pi pi-briefcase', updated: 'Jan 16', members: 9 },
  { name: 'Engineering', files: 264, size: '3.7 GB', color: 'bg-violet-50 text-violet-600', icon: 'pi pi-code', updated: 'Jan 15', members: 12 }
]

const files = [
  { name: 'Dashboard-review-v4.fig', type: 'Figma', size: '18.4 MB', owner: 'Amelia Hart', avatar: 'img=45', updated: '2h ago', icon: 'pi pi-palette', tone: 'text-rose-500' },
  { name: 'Theme-tokens.json', type: 'JSON', size: '42 KB', owner: 'Marcus Lee', avatar: 'img=33', updated: '5h ago', icon: 'pi pi-code', tone: 'text-amber-500' },
  { name: 'Q1-forecast.xlsx', type: 'Spreadsheet', size: '1.2 MB', owner: 'Priya Nair', avatar: 'img=47', updated: 'Yesterday', icon: 'pi pi-file-excel', tone: 'text-emerald-600' },
  { name: 'Onboarding-flow.mp4', type: 'Video', size: '84.6 MB', owner: 'Sofia Alvarez', avatar: 'img=32', updated: 'Yesterday', icon: 'pi pi-video', tone: 'text-sky-500' },
  { name: 'Brand-guidelines.pdf', type: 'PDF', size: '6.8 MB', owner: 'Amelia Hart', avatar: 'img=45', updated: 'Jan 16', icon: 'pi pi-file-pdf', tone: 'text-rose-500' },
  { name: 'Incident-2041.md', type: 'Markdown', size: '18 KB', owner: 'Tom Mathias', avatar: 'img=53', updated: 'Jan 15', icon: 'pi pi-file', tone: 'text-slate-500' }
]

const query = ref('')
const filteredFiles = computed(() => files.filter((f) => f.name.toLowerCase().includes(query.value.toLowerCase())))
const selected = ref<string[]>([])
const totalSize = computed(() => '8.1 GB')
</script>

<template>
  <div>
    <PageHeader title="Files" subtitle="Shared workspace for the product team.">
      <template #actions>
        <Button label="New folder" icon="pi pi-folder-plus" severity="secondary" outlined size="small" />
        <Button label="Upload" icon="pi pi-upload" size="small" />
      </template>
    </PageHeader>

    <div class="grid grid-cols-1 gap-3 xl:grid-cols-12">
      <aside class="space-y-3 xl:col-span-3">
        <section class="app-card p-3">
          <p class="mb-2 px-1 text-[11px] font-bold uppercase tracking-[0.09em]" style="color: var(--text-muted)">Quick access</p>
          <button v-for="(q, i) in [
            { n: 'Recent', icon: 'pi pi-clock', c: 12 },
            { n: 'Starred', icon: 'pi pi-star', c: 6 },
            { n: 'Shared with me', icon: 'pi pi-users', c: 24 },
            { n: 'Trash', icon: 'pi pi-trash', c: 0 }
          ]" :key="q.n" class="flex w-full items-center gap-2 rounded-lg px-2 py-[6px] text-[13px] hover:bg-slate-50" :class="i === 0 ? 'bg-emerald-50 font-semibold text-emerald-700' : ''" :style="i === 0 ? {} : { color: 'var(--text-body)' }">
            <i :class="q.icon" class="w-4 text-[12px] opacity-70" />
            <span class="flex-1 text-left">{{ q.n }}</span>
            <span class="text-[11px]" style="color: var(--text-muted)">{{ q.c }}</span>
          </button>
        </section>

        <section class="app-card p-4">
          <p class="text-[11px] font-bold uppercase tracking-[0.09em]" style="color: var(--text-muted)">Storage</p>
          <p class="mt-1 text-[20px] font-bold" style="color: var(--text-strong)">{{ totalSize }} <span class="text-[12px] font-medium" style="color: var(--text-muted)">of 20 GB</span></p>
          <div class="mt-2 h-1.5 overflow-hidden rounded-full" style="background: var(--app-bg)">
            <div class="h-full w-[41%] rounded-full bg-emerald-500" />
          </div>
          <div class="mt-2 space-y-1 text-[11.5px]" style="color: var(--text-muted)">
            <div class="flex justify-between"><span>Design</span><span>2.4 GB</span></div>
            <div class="flex justify-between"><span>Engineering</span><span>3.7 GB</span></div>
            <div class="flex justify-between"><span>Documents</span><span>1.1 GB</span></div>
          </div>
          <button class="mt-3 w-full rounded-lg border py-1.5 text-[12px] font-semibold" :style="{ borderColor: 'var(--card-border)', color: 'var(--text-body)' }">Upgrade storage</button>
        </section>

        <section class="app-card p-4">
          <p class="mb-2 text-[11px] font-bold uppercase tracking-[0.09em]" style="color: var(--text-muted)">Members</p>
          <div class="flex -space-x-2">
            <img v-for="a in [45, 33, 47, 32, 53]" :key="a" :src="`https://i.pravatar.cc/40?img=${a}`" class="h-7 w-7 rounded-full border-2 border-white object-cover" alt="" />
            <span class="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-slate-100 text-[10px] font-bold text-slate-600">+7</span>
          </div>
        </section>
      </aside>

      <div class="space-y-3 xl:col-span-9">
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="f in folders" :key="f.name" class="app-card cursor-pointer p-4 transition-shadow hover:shadow-pop">
            <div class="flex items-start justify-between">
              <span class="flex h-9 w-9 items-center justify-center rounded-[10px]" :class="f.color"><i :class="f.icon" class="text-[15px]" /></span>
              <i class="pi pi-ellipsis-v text-[11px]" style="color: var(--text-muted)" />
            </div>
            <p class="mt-2.5 truncate text-[13.5px] font-semibold" style="color: var(--text-strong)">{{ f.name }}</p>
            <p class="text-[11.5px]" style="color: var(--text-muted)">{{ f.files }} files · {{ f.size }}</p>
            <div class="mt-2 flex items-center justify-between">
              <div class="flex -space-x-1.5">
                <img v-for="a in [45, 33, 47]" :key="a" :src="`https://i.pravatar.cc/40?img=${a}`" class="h-5 w-5 rounded-full border border-white object-cover" alt="" />
              </div>
              <span class="text-[10.5px]" style="color: var(--text-muted)">{{ f.updated }}</span>
            </div>
          </div>
        </div>

        <section class="app-card overflow-hidden">
          <div class="flex flex-wrap items-center gap-2 border-b p-3" :style="{ borderColor: 'var(--divider)' }">
            <div class="flex items-center gap-1 text-[12.5px]" style="color: var(--text-muted)">
              <span v-for="(b, i) in breadcrumb" :key="b" class="flex items-center gap-1">
                <span :class="i === breadcrumb.length - 1 ? 'font-semibold' : ''" :style="i === breadcrumb.length - 1 ? { color: 'var(--text-strong)' } : {}">{{ b }}</span>
                <i v-if="i < breadcrumb.length - 1" class="pi pi-angle-right text-[10px]" />
              </span>
            </div>
            <div class="relative ml-2">
              <i class="pi pi-search absolute left-2.5 top-1/2 -translate-y-1/2 text-[11px]" style="color: var(--text-muted)" />
              <input v-model="query" placeholder="Search files" class="h-8 w-[190px] rounded-lg border pl-7 pr-2 text-[12.5px] outline-none" :style="{ borderColor: 'var(--card-border)', background: 'var(--card-bg)', color: 'var(--text-body)' }" />
            </div>
            <div class="ml-auto flex items-center gap-1 rounded-lg p-0.5" style="background: var(--app-bg)">
              <button class="flex h-7 w-7 items-center justify-center rounded-md" :class="view === 'grid' ? 'bg-white shadow-sm' : ''" @click="view = 'grid'"><i class="pi pi-th-large text-[11px]" /></button>
              <button class="flex h-7 w-7 items-center justify-center rounded-md" :class="view === 'list' ? 'bg-white shadow-sm' : ''" @click="view = 'list'"><i class="pi pi-list text-[11px]" /></button>
            </div>
          </div>

          <div v-if="view === 'grid'" class="grid grid-cols-2 gap-3 p-3 sm:grid-cols-3 xl:grid-cols-4">
            <button
              v-for="f in filteredFiles"
              :key="f.name"
              class="group rounded-xl border p-3 text-left transition-all hover:border-emerald-300 hover:shadow-sm"
              :class="selected.includes(f.name) ? 'border-emerald-400 bg-emerald-50/40' : ''"
              :style="{ borderColor: selected.includes(f.name) ? '' : 'var(--card-border)' }"
              @click="selected = selected.includes(f.name) ? selected.filter((n) => n !== f.name) : [...selected, f.name]"
            >
              <div class="flex h-16 items-center justify-center rounded-lg" style="background: var(--app-bg)">
                <i :class="[f.icon, f.tone, 'text-[23px]']" />
              </div>
              <p class="mt-2 truncate text-[12.5px] font-medium" style="color: var(--text-strong)">{{ f.name }}</p>
              <p class="text-[11px]" style="color: var(--text-muted)">{{ f.size }} · {{ f.updated }}</p>
            </button>
          </div>

          <table v-else class="w-full text-left text-[13px]">
            <thead>
              <tr class="border-b text-[11px] uppercase tracking-wide" :style="{ borderColor: 'var(--divider)', color: 'var(--text-muted)' }">
                <th class="px-3 py-2 font-semibold">Name</th>
                <th class="px-3 py-2 font-semibold">Type</th>
                <th class="px-3 py-2 font-semibold">Owner</th>
                <th class="px-3 py-2 font-semibold">Size</th>
                <th class="px-3 py-2 text-right font-semibold">Updated</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="f in filteredFiles" :key="f.name" class="border-b last:border-0 hover:bg-slate-50" :style="{ borderColor: 'var(--divider)' }">
                <td class="px-3 py-2">
                  <div class="flex items-center gap-2">
                    <i :class="f.icon" class="text-[14px]" :style="{ color: 'var(--text-muted)' }" />
                    <span class="font-medium" style="color: var(--text-strong)">{{ f.name }}</span>
                  </div>
                </td>
                <td class="px-3 py-2" style="color: var(--text-muted)">{{ f.type }}</td>
                <td class="px-3 py-2">
                  <div class="flex items-center gap-1.5">
                    <img :src="`https://i.pravatar.cc/40?${f.avatar}`" class="h-5 w-5 rounded-full object-cover" alt="" />
                    <span style="color: var(--text-body)">{{ f.owner }}</span>
                  </div>
                </td>
                <td class="px-3 py-2" style="color: var(--text-body)">{{ f.size }}</td>
                <td class="px-3 py-2 text-right" style="color: var(--text-muted)">{{ f.updated }}</td>
              </tr>
            </tbody>
          </table>
        </section>
      </div>
    </div>
  </div>
</template>
