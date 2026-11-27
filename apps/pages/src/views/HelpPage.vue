<script setup lang="ts">
import { ref } from 'vue'
import PageHeader from 'shared/components/common/PageHeader.vue'
import Button from 'primevue/button'

const query = ref('')
const categories = [
  { icon: 'pi pi-compass', title: 'Getting started', desc: 'Workspace setup, invites and first project', count: 12, tone: 'bg-emerald-50 text-emerald-600' },
  { icon: 'pi pi-chart-bar', title: 'Dashboards', desc: 'Widgets, filters and data sources', count: 18, tone: 'bg-sky-50 text-sky-600' },
  { icon: 'pi pi-users', title: 'Team & roles', desc: 'Permissions, seats and SSO', count: 9, tone: 'bg-violet-50 text-violet-600' },
  { icon: 'pi pi-credit-card', title: 'Billing', desc: 'Plans, invoices and payment methods', count: 7, tone: 'bg-amber-50 text-amber-600' },
  { icon: 'pi pi-shield', title: 'Security', desc: 'Two-factor, audit log and retention', count: 11, tone: 'bg-rose-50 text-rose-600' },
  { icon: 'pi pi-code', title: 'API & integrations', desc: 'Tokens, webhooks and rate limits', count: 15, tone: 'bg-slate-100 text-slate-600' }
]

const popular = [
  { t: 'Invite teammates and assign roles', v: '4.2k views' },
  { t: 'Connect a PostgreSQL data source', v: '3.8k views' },
  { t: 'Reset a locked account', v: '2.9k views' },
  { t: 'Export a dashboard to PDF', v: '2.1k views' },
  { t: 'Configure SAML single sign-on', v: '1.7k views' }
]
</script>

<template>
  <div>
    <PageHeader title="Help Center" subtitle="Guides, references and answers for 煤航管网." />

    <div class="app-card relative overflow-hidden p-6 text-center">
      <div class="absolute inset-0 opacity-[0.06]" style="background: radial-gradient(circle at 50% 0%, #10b981, transparent 65%)" />
      <div class="relative">
        <h2 class="text-[20px] font-bold" style="color: var(--text-strong)">How can we help?</h2>
        <p class="mt-1 text-[13px]" style="color: var(--text-muted)">Search 72 articles across six categories.</p>
        <div class="mx-auto mt-3 flex max-w-[460px] items-center gap-2 rounded-xl border px-3 py-1.5" :style="{ borderColor: 'var(--card-border)', background: 'var(--card-bg)' }">
          <i class="pi pi-search text-[13px]" style="color: var(--text-muted)" />
          <input v-model="query" placeholder="Search the knowledge base…" class="h-8 flex-1 bg-transparent text-[13.5px] outline-none" style="color: var(--text-body)" />
          <button class="rounded-lg bg-emerald-500 px-3 py-1.5 text-[12.5px] font-semibold text-white">Search</button>
        </div>
        <div class="mt-2 flex flex-wrap justify-center gap-1.5">
          <span v-for="s in ['SSO', 'webhooks', 'billing', 'roles', 'export']" :key="s" class="rounded-full px-2 py-0.5 text-[11px]" style="background: var(--app-bg); color: var(--text-muted)">{{ s }}</span>
        </div>
      </div>
    </div>

    <div class="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <button v-for="c in categories" :key="c.title" class="app-card p-4 text-left transition-shadow hover:shadow-pop">
        <span class="flex h-9 w-9 items-center justify-center rounded-[10px]" :class="c.tone"><i :class="c.icon" class="text-[15px]" /></span>
        <p class="mt-2.5 text-[14px] font-semibold" style="color: var(--text-strong)">{{ c.title }}</p>
        <p class="mt-0.5 text-[12px] leading-snug" style="color: var(--text-muted)">{{ c.desc }}</p>
        <p class="mt-2 flex items-center gap-1 text-[11.5px] font-semibold text-emerald-600">{{ c.count }} articles <i class="pi pi-arrow-right text-[9px]" /></p>
      </button>
    </div>

    <div class="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-12">
      <section class="app-card p-4 lg:col-span-7">
        <h2 class="card-title mb-2">Popular articles</h2>
        <div v-for="(p, i) in popular" :key="p.t" class="flex items-center gap-2.5 border-b py-2.5 last:border-0" :style="{ borderColor: 'var(--divider)' }">
          <span class="text-[11px] font-bold" style="color: var(--text-muted)">{{ String(i + 1).padStart(2, '0') }}</span>
          <p class="flex-1 text-[13px]" style="color: var(--text-body)">{{ p.t }}</p>
          <span class="text-[11px]" style="color: var(--text-muted)">{{ p.v }}</span>
          <i class="pi pi-angle-right text-[10px]" style="color: var(--text-muted)" />
        </div>
      </section>

      <section class="app-card flex flex-col justify-center p-5 text-center lg:col-span-5">
        <div class="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600"><i class="pi pi-comments text-[18px]" /></div>
        <h2 class="mt-2 text-[15px] font-semibold" style="color: var(--text-strong)">Still stuck?</h2>
        <p class="mt-1 text-[12.5px] leading-relaxed" style="color: var(--text-muted)">Our support team replies within one business day, or two hours on Business plans.</p>
        <div class="mt-3 flex justify-center gap-2">
          <router-link to="/contact"><Button label="Contact support" size="small" /></router-link>
          <Button label="Live chat" icon="pi pi-comment" severity="secondary" outlined size="small" />
        </div>
      </section>
    </div>
  </div>
</template>
