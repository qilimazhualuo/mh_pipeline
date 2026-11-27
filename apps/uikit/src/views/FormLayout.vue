<script setup lang="ts">
import { ref } from 'vue'
import InputText from 'primevue/inputtext'
import Textarea from 'primevue/textarea'
import Select from 'primevue/select'
import Checkbox from 'primevue/checkbox'
import RadioButton from 'primevue/radiobutton'
import ToggleSwitch from 'primevue/toggleswitch'
import Button from 'primevue/button'
import PageHeader from 'shared/components/common/PageHeader.vue'
import DemoBlock from 'shared/components/common/DemoBlock.vue'

const form = ref({ name: 'Northwind Trading', email: 'ops@northwind.co', country: 'Italy', plan: 'business', notes: '', terms: true, notify: true })
</script>

<template>
  <div>
    <PageHeader title="Form Layout" subtitle="Vertical, horizontal and multi-column arrangements." eyebrow="UI Kit" />

    <div class="grid grid-cols-1 gap-3 xl:grid-cols-2">
      <DemoBlock title="Vertical form" subtitle="Labels above inputs — the default for data entry">
        <div class="space-y-3">
          <div><label class="field-label">Company name</label><InputText v-model="form.name" class="w-full" /></div>
          <div><label class="field-label">Billing email</label><InputText v-model="form.email" class="w-full" /></div>
          <div>
            <label class="field-label">Country</label>
            <Select v-model="form.country" :options="['Italy', 'Germany', 'France', 'China']" class="w-full" />
          </div>
          <div><label class="field-label">Notes</label><Textarea v-model="form.notes" rows="3" class="w-full" placeholder="Anything we should know?" /></div>
          <div class="flex items-center gap-2"><Checkbox v-model="form.terms" binary inputId="t1" /><label for="t1" class="text-[12.5px]" style="color: var(--text-body)">I accept the terms</label></div>
          <div class="flex justify-end gap-2"><Button label="Cancel" severity="secondary" text size="small" /><Button label="Save changes" size="small" /></div>
        </div>
      </DemoBlock>

      <DemoBlock title="Horizontal form" subtitle="Compact rows for settings panels">
        <div class="divide-y" :style="{ borderColor: 'var(--divider)' }">
          <div v-for="(f, i) in [
            { l: 'Display name', v: 'Gene Russell', t: 'text' },
            { l: 'Workspace URL', v: 'northwind.mh.local', t: 'text' },
            { l: 'Support email', v: 'help@northwind.co', t: 'email' }
          ]" :key="f.l" class="grid grid-cols-[120px_1fr] items-center gap-3 py-2.5" :class="i === 0 ? 'pt-0' : ''">
            <label class="text-[12.5px] font-medium" style="color: var(--text-body)">{{ f.l }}</label>
            <InputText :modelValue="f.v" :type="f.t" size="small" class="w-full" />
          </div>
        </div>
        <div class="mt-3 flex items-center justify-between rounded-lg p-2.5" style="background: var(--app-bg)">
          <div>
            <p class="text-[12.5px] font-medium" style="color: var(--text-body)">Email notifications</p>
            <p class="text-[11px]" style="color: var(--text-muted)">Weekly digest and mentions</p>
          </div>
          <ToggleSwitch v-model="form.notify" />
        </div>
      </DemoBlock>

      <DemoBlock title="Two-column grid" subtitle="Use for paired fields of similar weight">
        <div class="grid grid-cols-2 gap-3">
          <div><label class="field-label">First name</label><InputText value="Amelia" class="w-full" /></div>
          <div><label class="field-label">Last name</label><InputText value="Hart" class="w-full" /></div>
          <div><label class="field-label">City</label><InputText value="Milano" class="w-full" /></div>
          <div><label class="field-label">Postal code</label><InputText value="20121" class="w-full" /></div>
        </div>
        <div class="mt-3">
          <label class="field-label">Plan</label>
          <div class="flex flex-wrap gap-4">
            <div v-for="p in [{ v: 'starter', l: 'Starter' }, { v: 'business', l: 'Business' }, { v: 'enterprise', l: 'Enterprise' }]" :key="p.v" class="flex items-center gap-1.5">
              <RadioButton v-model="form.plan" :value="p.v" :inputId="p.v" /><label :for="p.v" class="text-[12.5px]" style="color: var(--text-body)">{{ p.l }}</label>
            </div>
          </div>
        </div>
      </DemoBlock>

      <DemoBlock title="Sectioned form" subtitle="Group long forms with a divider and a heading">
        <div class="mb-2 text-[11px] font-bold uppercase tracking-[0.09em]" style="color: var(--text-muted)">Organisation</div>
        <div class="grid grid-cols-2 gap-3">
          <div class="col-span-2"><label class="field-label">Legal name</label><InputText value="Northwind Trading Co." class="w-full" /></div>
          <div><label class="field-label">VAT</label><InputText value="IT 03948210281" class="w-full" /></div>
          <div><label class="field-label">Employees</label><Select :options="['1–10', '11–50', '51–250', '250+']" modelValue="51–250" class="w-full" /></div>
        </div>
        <div class="my-3 border-t" :style="{ borderColor: 'var(--divider)' }" />
        <div class="mb-2 text-[11px] font-bold uppercase tracking-[0.09em]" style="color: var(--text-muted)">Billing contact</div>
        <div class="grid grid-cols-2 gap-3">
          <div><label class="field-label">Name</label><InputText value="Amelia Hart" class="w-full" /></div>
          <div><label class="field-label">Email</label><InputText value="amelia@northwind.co" class="w-full" /></div>
        </div>
      </DemoBlock>
    </div>
  </div>
</template>
