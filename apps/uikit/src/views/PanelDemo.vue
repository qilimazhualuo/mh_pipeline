<script setup lang="ts">
import { ref } from 'vue'
import Panel from 'primevue/panel'
import Fieldset from 'primevue/fieldset'
import Accordion from 'primevue/accordion'
import AccordionPanel from 'primevue/accordionpanel'
import AccordionHeader from 'primevue/accordionheader'
import AccordionContent from 'primevue/accordioncontent'
import Divider from 'primevue/divider'
import ScrollPanel from 'primevue/scrollpanel'
import PageHeader from 'shared/components/common/PageHeader.vue'
import DemoBlock from 'shared/components/common/DemoBlock.vue'

const open = ref('0')
</script>

<template>
  <div>
    <PageHeader title="Panel" subtitle="Containers for grouped content and progressive disclosure." eyebrow="UI Kit" />
    <div class="grid grid-cols-1 gap-3 xl:grid-cols-2">
      <DemoBlock title="Collapsible panel" subtitle="Header with actions">
        <Panel header="Deployment settings" toggleable>
          <div class="space-y-2 text-[13px]" style="color: var(--text-body)">
            <div class="flex justify-between"><span style="color: var(--text-muted)">Region</span><span>eu-central-1</span></div>
            <div class="flex justify-between"><span style="color: var(--text-muted)">Instance</span><span>Standard · 2 vCPU</span></div>
            <div class="flex justify-between"><span style="color: var(--text-muted)">Auto-scaling</span><span>Enabled (2–8)</span></div>
          </div>
        </Panel>
        <Fieldset legend="Billing contact" class="mt-3">
          <p class="text-[13px]" style="color: var(--text-body)">Amelia Hart · amelia@northwind.co · +39 333 812 4410</p>
        </Fieldset>
      </DemoBlock>

      <DemoBlock title="Accordion" subtitle="One section open at a time">
        <Accordion v-model:value="open">
          <AccordionPanel value="0">
            <AccordionHeader>What is included in Business?</AccordionHeader>
            <AccordionContent><p class="text-[13px] leading-relaxed" style="color: var(--text-body)">Twelve seats, priority support, SSO and a 99.9% uptime SLA.</p></AccordionContent>
          </AccordionPanel>
          <AccordionPanel value="1">
            <AccordionHeader>Can seats be added later?</AccordionHeader>
            <AccordionContent><p class="text-[13px] leading-relaxed" style="color: var(--text-body)">Yes — seats are billed pro-rata from the day they are accepted.</p></AccordionContent>
          </AccordionPanel>
          <AccordionPanel value="2">
            <AccordionHeader>How does data retention work?</AccordionHeader>
            <AccordionContent><p class="text-[13px] leading-relaxed" style="color: var(--text-body)">Deleted records are recoverable for 30 days, then purged permanently.</p></AccordionContent>
          </AccordionPanel>
        </Accordion>
      </DemoBlock>

      <DemoBlock title="Scroll panel" subtitle="Fixed height with independent scrolling">
        <ScrollPanel style="width: 100%; height: 180px">
          <div class="pr-2">
            <p v-for="i in 12" :key="i" class="border-b py-1.5 text-[12.5px] last:border-0" :style="{ borderColor: 'var(--divider)', color: 'var(--text-body)' }">
              Log entry {{ String(i).padStart(2, '0') }} — {{ ['deploy started', 'build passed', 'migration applied', 'health check ok'][i % 4] }}
            </p>
          </div>
        </ScrollPanel>
      </DemoBlock>

      <DemoBlock title="Dividers & sections" subtitle="Use spacing, not boxes, for simple grouping">
        <p class="text-[13px]" style="color: var(--text-body)">Section one content sits above a divider.</p>
        <Divider />
        <p class="text-[13px]" style="color: var(--text-body)">Section two follows with the same rhythm.</p>
        <Divider type="dashed" />
        <div class="flex items-center gap-3">
          <span class="text-[12.5px]" style="color: var(--text-body)">Left</span>
          <Divider layout="vertical" />
          <span class="text-[12.5px]" style="color: var(--text-body)">Right</span>
        </div>
      </DemoBlock>
    </div>
  </div>
</template>
