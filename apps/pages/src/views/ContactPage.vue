<script setup lang="ts">
import { ref } from 'vue'
import InputText from 'primevue/inputtext'
import Textarea from 'primevue/textarea'
import Select from 'primevue/select'
import Button from 'primevue/button'
import PageHeader from 'shared/components/common/PageHeader.vue'

const form = ref({ name: '', email: '', topic: null as string | null, message: '' })
const sent = ref(false)

function submit() {
  sent.value = true
}

const cards = [
  { icon: 'pi pi-envelope', t: 'Email', v: 'support@mh.local', s: 'Replies within 1 business day', tone: 'bg-emerald-50 text-emerald-600' },
  { icon: 'pi pi-phone', t: 'Phone', v: '+39 02 4567 1200', s: 'Mon–Fri, 09:00–18:00 CET', tone: 'bg-sky-50 text-sky-600' },
  { icon: 'pi pi-map-marker', t: 'Office', v: 'Via Dante 14, Milano', s: 'Visits by appointment', tone: 'bg-violet-50 text-violet-600' }
]
</script>

<template>
  <div>
    <PageHeader title="Contact us" subtitle="Sales, support and partnership enquiries." />

    <div class="grid grid-cols-1 gap-3 lg:grid-cols-12">
      <div class="space-y-3 lg:col-span-5">
        <div v-for="c in cards" :key="c.t" class="app-card flex items-start gap-3 p-4">
          <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px]" :class="c.tone"><i :class="c.icon" class="text-[15px]" /></span>
          <div>
            <p class="text-[11px] font-bold uppercase tracking-wide" style="color: var(--text-muted)">{{ c.t }}</p>
            <p class="text-[13.5px] font-semibold" style="color: var(--text-strong)">{{ c.v }}</p>
            <p class="text-[11.5px]" style="color: var(--text-muted)">{{ c.s }}</p>
          </div>
        </div>

        <div class="app-card overflow-hidden">
          <div class="relative h-[150px]" style="background: linear-gradient(135deg, #e8f5ef 0%, #eef2f7 100%)">
            <div class="absolute inset-0 opacity-40" style="background-image: linear-gradient(#cbd5e1 1px, transparent 1px), linear-gradient(90deg, #cbd5e1 1px, transparent 1px); background-size: 26px 26px" />
            <div class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <span class="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg ring-4 ring-emerald-500/20"><i class="pi pi-map-marker text-[13px]" /></span>
            </div>
          </div>
          <div class="flex items-center justify-between p-3">
            <div>
              <p class="text-[12.5px] font-semibold" style="color: var(--text-strong)">煤航管网</p>
              <p class="text-[11.5px]" style="color: var(--text-muted)">Via Dante 14, 20121 Milano, Italy</p>
            </div>
            <button class="text-[11.5px] font-semibold text-emerald-600">Directions</button>
          </div>
        </div>
      </div>

      <section class="app-card p-5 lg:col-span-7">
        <div v-if="sent" class="flex min-h-[380px] flex-col items-center justify-center text-center">
          <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600"><i class="pi pi-check text-[21px]" /></span>
          <h2 class="mt-3 text-[17px] font-bold" style="color: var(--text-strong)">Message sent</h2>
          <p class="mt-1 max-w-[320px] text-[13px] leading-relaxed" style="color: var(--text-muted)">Thanks — a member of the team will reply to {{ form.email || 'your inbox' }} shortly.</p>
          <Button label="Send another" severity="secondary" outlined size="small" class="mt-4" @click="sent = false" />
        </div>

        <form v-else class="space-y-3" @submit.prevent="submit">
          <h2 class="card-title">Send a message</h2>
          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div><label class="field-label">Full name</label><InputText v-model="form.name" class="w-full" placeholder="Your name" /></div>
            <div><label class="field-label">Email</label><InputText v-model="form.email" type="email" class="w-full" placeholder="you@company.com" /></div>
          </div>
          <div>
            <label class="field-label">Topic</label>
            <Select v-model="form.topic" :options="['Sales enquiry', 'Technical support', 'Billing', 'Partnership']" class="w-full" placeholder="Select a topic" />
          </div>
          <div>
            <label class="field-label">Message</label>
            <Textarea v-model="form.message" rows="6" class="w-full" placeholder="Describe what you need help with…" />
          </div>
          <div class="flex items-center justify-between pt-1">
            <p class="text-[11.5px]" style="color: var(--text-muted)"><i class="pi pi-lock text-[10px]" /> Your details are never shared.</p>
            <Button type="submit" label="Send message" icon="pi pi-send" />
          </div>
        </form>
      </section>
    </div>
  </div>
</template>
