<script setup lang="ts">
import { ref } from 'vue'
import PageHeader from 'shared/components/common/PageHeader.vue'
import Accordion from 'primevue/accordion'
import AccordionPanel from 'primevue/accordionpanel'
import AccordionHeader from 'primevue/accordionheader'
import AccordionContent from 'primevue/accordioncontent'

const active = ref('0')
const cats = ['All', 'Account', 'Billing', 'Data', 'Security']
const cat = ref('All')

const faqs = [
  {
    cat: 'Account', q: 'How do I invite teammates to a workspace?',
    a: 'Open Settings → Team, choose “Invite”, and enter the email addresses. Invitees receive a link valid for seven days. Seats are billed pro-rata from the day the invitation is accepted.'
  },
  {
    cat: 'Billing', q: 'Can I change plans mid-cycle?',
    a: 'Yes. Upgrades take effect immediately and are charged pro-rata; downgrades apply at the start of the next billing period. No credit is issued for unused time on the current plan.'
  },
  {
    cat: 'Data', q: 'How often do dashboards refresh?',
    a: 'Aggregated widgets refresh every five minutes. Raw tables can be refreshed manually, subject to a 30-second cache. Streaming sources update in near real time through the event pipeline.'
  },
  {
    cat: 'Security', q: 'Do you support SAML single sign-on?',
    a: 'SAML 2.0 and OIDC are supported on Business and Enterprise plans. Configuration requires a metadata URL or an uploaded certificate, and can be scoped to a verified email domain.'
  },
  {
    cat: 'Account', q: 'What happens when a seat is removed?',
    a: 'The member immediately loses access, but their content stays in the workspace and is reassigned to the workspace owner. Removed members are retained in the audit log for 12 months.'
  },
  {
    cat: 'Data', q: 'Can I export raw data?',
    a: 'Any table can be exported to CSV, subject to role permissions. Exports larger than 250 MB are generated asynchronously and delivered by email with a signed download link.'
  },
  {
    cat: 'Security', q: 'Where is data stored?',
    a: 'Data is stored in the region selected at workspace creation. EU workspaces are hosted in Frankfurt; APAC workspaces in Singapore. Cross-region replication is optional and disabled by default.'
  }
]

const filtered = () => (cat.value === 'All' ? faqs : faqs.filter((f) => f.cat === cat.value))
</script>

<template>
  <div>
    <PageHeader title="Frequently asked questions" subtitle="Answers to the questions support receives most often.">
      <template #actions>
        <router-link to="/contact"><button class="btn-ghost h-9 text-[13.5px]"><i class="pi pi-comments text-[12px]" /> Ask a question</button></router-link>
      </template>
    </PageHeader>

    <div class="mx-auto max-w-[820px]">
      <div class="mb-3 flex flex-wrap gap-1.5">
        <button
          v-for="c in cats"
          :key="c"
          class="rounded-full border px-3 py-1 text-[12.5px] font-medium transition-colors"
          :class="cat === c ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'hover:bg-slate-50'"
          :style="cat === c ? {} : { borderColor: 'var(--card-border)', color: 'var(--text-body)' }"
          @click="cat = c"
        >
          {{ c }}
        </button>
      </div>

      <Accordion v-model:value="active" class="app-card overflow-hidden border-0">
        <AccordionPanel v-for="(f, i) in filtered()" :key="f.q" :value="String(i)">
          <AccordionHeader>
            <span class="flex items-center gap-2 text-[14px]">
              <span class="rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide" style="background: var(--app-bg); color: var(--text-muted)">{{ f.cat }}</span>
              {{ f.q }}
            </span>
          </AccordionHeader>
          <AccordionContent>
            <p class="text-[13.5px] leading-relaxed" style="color: var(--text-body)">{{ f.a }}</p>
          </AccordionContent>
        </AccordionPanel>
      </Accordion>

      <div class="app-card mt-3 flex flex-wrap items-center gap-3 p-4">
        <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white"><i class="pi pi-book text-[14px]" /></div>
        <div class="flex-1">
          <p class="text-[13.5px] font-semibold" style="color: var(--text-strong)">Prefer documentation?</p>
          <p class="text-[12px]" style="color: var(--text-muted)">The developer reference covers every endpoint and event.</p>
        </div>
        <button class="btn-ghost h-8 text-[12.5px]">Open docs <i class="pi pi-external-link text-[10px]" /></button>
      </div>
    </div>
  </div>
</template>
