<script setup lang="ts">
import { ref } from 'vue'
import InputText from 'primevue/inputtext'
import Textarea from 'primevue/textarea'
import Select from 'primevue/select'
import Button from 'primevue/button'

const tab = ref('overview')
const tabs = [
  { key: 'overview', label: 'Overview' },
  { key: 'security', label: 'Security' },
  { key: 'notifications', label: 'Notifications' },
  { key: 'billing', label: 'Billing' }
]

const activity = [
  { icon: 'pi pi-check-circle', tone: 'bg-emerald-50 text-emerald-600', text: 'Merged pull request #284 — theme preset cleanup', time: '2h ago' },
  { icon: 'pi pi-comments', tone: 'bg-sky-50 text-sky-600', text: 'Commented on “Round completion ring to whole percent”', time: '5h ago' },
  { icon: 'pi pi-upload', tone: 'bg-violet-50 text-violet-600', text: 'Uploaded Dashboard-review-v4.fig to Design Assets', time: 'Yesterday' },
  { icon: 'pi pi-user-plus', tone: 'bg-amber-50 text-amber-600', text: 'Invited Sofia Alvarez to the workspace', time: 'Jan 16' }
]
</script>

<template>
  <div>
    <div class="app-card overflow-hidden">
      <div class="h-[132px] bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-700" />
      <div class="px-5 pb-4">
        <div class="-mt-9 flex flex-wrap items-end gap-3">
          <img src="https://i.pravatar.cc/160?img=12" class="h-[76px] w-[76px] rounded-2xl border-4 border-white object-cover shadow-sm" alt="" />
          <div class="pb-1">
            <h1 class="flex items-center gap-1.5 text-[20px] font-bold" style="color: var(--text-strong)">
              Gene Russell
              <i class="pi pi-verified text-[14px] text-sky-500" />
            </h1>
            <p class="text-[13px]" style="color: var(--text-muted)">Developer · Platform Engineering · Xi’an</p>
          </div>
          <div class="ml-auto flex gap-2 pb-1">
            <Button label="Message" icon="pi pi-comments" severity="secondary" outlined size="small" />
            <Button label="Edit profile" icon="pi pi-pencil" size="small" />
          </div>
        </div>

        <div class="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1.5 text-[12.5px]" style="color: var(--text-muted)">
          <span><i class="pi pi-envelope mr-1 text-[11px]" /> gene.russell@mh.local</span>
          <span><i class="pi pi-phone mr-1 text-[11px]" /> +86 29 8823 4410</span>
          <span><i class="pi pi-link mr-1 text-[11px]" /> mh.local/team/gene</span>
          <span><i class="pi pi-calendar mr-1 text-[11px]" /> Joined Mar 2023</span>
        </div>
      </div>
    </div>

    <div class="mt-3 flex gap-1 border-b" :style="{ borderColor: 'var(--divider)' }">
      <button
        v-for="t in tabs"
        :key="t.key"
        class="relative px-3 py-2 text-[13.5px] transition-colors"
        :class="tab === t.key ? 'font-semibold' : ''"
        :style="tab === t.key ? { color: 'var(--text-strong)' } : { color: 'var(--text-muted)' }"
        @click="tab = t.key"
      >
        {{ t.label }}
        <span v-if="tab === t.key" class="absolute inset-x-2 -bottom-px h-[2px] rounded-full bg-emerald-500" />
      </button>
    </div>

    <div v-if="tab === 'overview'" class="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
      <div class="space-y-3 xl:col-span-8">
        <section class="app-card p-5">
          <h2 class="card-title mb-3">About</h2>
          <p class="text-[13.5px] leading-relaxed" style="color: var(--text-body)">
            Front-end lead for 煤航管网. Focused on data-dense interfaces, design tokens and the unglamorous
            details that keep dashboards usable at scale. Previously at Northwind and Initech.
          </p>
          <div class="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div v-for="s in [
              { l: 'Projects', v: '12' }, { l: 'Reviews', v: '284' }, { l: 'Followers', v: '1.2k' }, { l: 'Contributions', v: '3,481' }
            ]" :key="s.l" class="rounded-xl p-2.5" style="background: var(--app-bg)">
              <p class="text-[17px] font-bold" style="color: var(--text-strong)">{{ s.v }}</p>
              <p class="text-[11px]" style="color: var(--text-muted)">{{ s.l }}</p>
            </div>
          </div>
        </section>

        <section class="app-card p-5">
          <div class="mb-3 flex items-center justify-between">
            <h2 class="card-title">Activity</h2>
            <button class="text-[12px] font-semibold text-emerald-600">View all</button>
          </div>
          <div v-for="(a, i) in activity" :key="i" class="flex items-start gap-2.5 border-b py-2.5 last:border-0" :style="{ borderColor: 'var(--divider)' }">
            <span class="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg" :class="a.tone"><i :class="a.icon" class="text-[12px]" /></span>
            <p class="flex-1 text-[13px] leading-snug" style="color: var(--text-body)">{{ a.text }}</p>
            <span class="shrink-0 text-[11px]" style="color: var(--text-muted)">{{ a.time }}</span>
          </div>
        </section>
      </div>

      <div class="space-y-3 xl:col-span-4">
        <section class="app-card p-5">
          <h2 class="card-title mb-3">Skills</h2>
          <div class="flex flex-wrap gap-1.5">
            <span v-for="s in ['Vue 3', 'TypeScript', 'PrimeVue', 'Tailwind', 'Design systems', 'Data viz', 'Accessibility', 'Node.js']" :key="s" class="rounded-full px-2.5 py-1 text-[11.5px] font-medium" style="background: var(--app-bg); color: var(--text-body)">{{ s }}</span>
          </div>
        </section>
        <section class="app-card p-5">
          <h2 class="card-title mb-3">Projects</h2>
          <div v-for="p in [
            { n: '煤航管网', r: 'Front-end lead', c: '#10b981' },
            { n: 'Data Migration', r: 'Reviewer', c: '#38bdf8' },
            { n: 'Design Tokens', r: 'Maintainer', c: '#a78bfa' }
          ]" :key="p.n" class="flex items-center gap-2 border-b py-2 last:border-0" :style="{ borderColor: 'var(--divider)' }">
            <span class="h-6 w-6 rounded-md" :style="{ background: p.c + '22' }" />
            <div class="min-w-0">
              <p class="truncate text-[12.5px] font-medium" style="color: var(--text-strong)">{{ p.n }}</p>
              <p class="text-[10.5px]" style="color: var(--text-muted)">{{ p.r }}</p>
            </div>
          </div>
        </section>
      </div>
    </div>

    <div v-else-if="tab === 'security'" class="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
      <section class="app-card p-5 xl:col-span-8">
        <h2 class="card-title mb-3">Password</h2>
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div><label class="field-label">Current password</label><InputText type="password" class="w-full" /></div>
          <div><label class="field-label">New password</label><InputText type="password" class="w-full" /></div>
        </div>
        <Button label="Update password" size="small" class="mt-3" />
        <div class="my-4 border-t" :style="{ borderColor: 'var(--divider)' }" />
        <h2 class="card-title mb-2">Two-factor authentication</h2>
        <div class="flex items-center justify-between rounded-xl p-3" style="background: var(--app-bg)">
          <div>
            <p class="text-[13px] font-medium" style="color: var(--text-body)">Authenticator app</p>
            <p class="text-[11.5px]" style="color: var(--text-muted)">Enabled since Nov 2024</p>
          </div>
          <span class="pill bg-emerald-50 text-emerald-700">Enabled</span>
        </div>
      </section>
      <section class="app-card p-5 xl:col-span-4">
        <h2 class="card-title mb-3">Active sessions</h2>
        <div v-for="s in [
          { d: 'MacBook Pro · Xi’an', t: 'Current session', now: true },
          { d: 'iPhone 15 · Xi’an', t: '2 hours ago', now: false },
          { d: 'Windows · Beijing', t: '3 days ago', now: false }
        ]" :key="s.d" class="mb-2 rounded-lg border p-2.5 last:mb-0" :style="{ borderColor: 'var(--card-border)' }">
          <p class="text-[12.5px] font-medium" style="color: var(--text-strong)">{{ s.d }}</p>
          <p class="text-[11px]" :class="s.now ? 'text-emerald-600' : ''" :style="s.now ? {} : { color: 'var(--text-muted)' }">{{ s.t }}</p>
        </div>
      </section>
    </div>

    <div v-else-if="tab === 'notifications'" class="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
      <section class="app-card p-5 xl:col-span-8">
        <h2 class="card-title mb-3">Email notifications</h2>
        <div v-for="n in [
          { t: 'Mentions and comments', d: 'When someone mentions you in a task or thread', on: true },
          { t: 'Deployment results', d: 'Production deploys and rollbacks', on: true },
          { t: 'Weekly digest', d: 'Summary of project activity every Monday', on: false },
          { t: 'Product updates', d: 'New features and release notes', on: true }
        ]" :key="n.t" class="flex items-center justify-between border-b py-3 last:border-0" :style="{ borderColor: 'var(--divider)' }">
          <div>
            <p class="text-[13px] font-medium" style="color: var(--text-body)">{{ n.t }}</p>
            <p class="text-[11.5px]" style="color: var(--text-muted)">{{ n.d }}</p>
          </div>
          <span class="relative inline-flex h-5 w-9 cursor-pointer rounded-full transition-colors" :class="n.on ? 'bg-emerald-500' : 'bg-slate-300'">
            <span class="absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all" :class="n.on ? 'left-[18px]' : 'left-0.5'" />
          </span>
        </div>
      </section>
    </div>

    <div v-else class="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
      <section class="app-card p-5 xl:col-span-8">
        <h2 class="card-title mb-3">Billing details</h2>
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div><label class="field-label">Company</label><InputText value="Northwind Trading Co." class="w-full" /></div>
          <div><label class="field-label">VAT number</label><InputText value="IT 03948210281" class="w-full" /></div>
          <div class="sm:col-span-2"><label class="field-label">Address</label><Textarea value="Via Dante 14, 20121 Milano, Italy" rows="2" class="w-full" /></div>
          <div><label class="field-label">Country</label><Select :options="['Italy', 'Germany', 'France', 'China']" modelValue="Italy" class="w-full" /></div>
          <div><label class="field-label">Currency</label><Select :options="['EUR', 'USD', 'CNY']" modelValue="EUR" class="w-full" /></div>
        </div>
        <Button label="Save changes" size="small" class="mt-3" />
      </section>
      <section class="app-card p-5 xl:col-span-4">
        <h2 class="card-title mb-3">Current plan</h2>
        <p class="text-[21px] font-bold" style="color: var(--text-strong)">Business <span class="text-[12px] font-medium" style="color: var(--text-muted)">/ $49 per seat</span></p>
        <p class="mt-1 text-[12px]" style="color: var(--text-muted)">12 seats · renews Feb 1, 2026</p>
        <router-link to="/invoice"><Button label="View invoices" severity="secondary" outlined size="small" class="mt-3 w-full" /></router-link>
      </section>
    </div>
  </div>
</template>
