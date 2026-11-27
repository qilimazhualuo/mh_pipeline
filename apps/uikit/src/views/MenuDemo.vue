<script setup lang="ts">
import { ref } from 'vue'
import Menubar from 'primevue/menubar'
import Menu from 'primevue/menu'
import Steps from 'primevue/steps'
import Button from 'primevue/button'
import PageHeader from 'shared/components/common/PageHeader.vue'
import DemoBlock from 'shared/components/common/DemoBlock.vue'

const activeStep = ref(1)
const steps = [
  { label: 'Account' }, { label: 'Workspace' }, { label: 'Invite team' }, { label: 'Done' }
]

const menubarItems = [
  { label: 'File', items: [{ label: 'New project', icon: 'pi pi-plus' }, { label: 'Import', icon: 'pi pi-upload' }] },
  { label: 'Edit', items: [{ label: 'Undo', icon: 'pi pi-replay' }, { label: 'Preferences', icon: 'pi pi-cog' }] },
  { label: 'View', items: [{ label: 'Compact density' }, { label: 'Full width' }] },
  { label: 'Help', items: [{ label: 'Documentation', icon: 'pi pi-book' }, { label: 'Shortcuts', icon: 'pi pi-key' }] }
]

const menu = ref()
const menuItems = [
  { label: 'Actions', items: [{ label: 'Edit', icon: 'pi pi-pencil' }, { label: 'Duplicate', icon: 'pi pi-copy' }] },
  { label: 'Danger', items: [{ label: 'Delete', icon: 'pi pi-trash' }] }
]
</script>

<template>
  <div>
    <PageHeader title="Menu" subtitle="Navigation bars, popup menus and step indicators." eyebrow="UI Kit" />
    <div class="space-y-3">
      <DemoBlock title="Menubar" subtitle="Horizontal application menu">
        <Menubar :model="menubarItems" class="!border-0 !bg-transparent !p-0">
          <template #end>
            <div class="flex items-center gap-2">
              <Button icon="pi pi-search" text rounded size="small" severity="secondary" />
              <Button label="New" icon="pi pi-plus" size="small" />
            </div>
          </template>
        </Menubar>
      </DemoBlock>

      <div class="grid grid-cols-1 gap-3 xl:grid-cols-2">
        <DemoBlock title="Popup menu" subtitle="Triggered from a context button">
          <button class="btn-ghost h-9 text-[13.5px]" @click="menu.toggle($event)"><i class="pi pi-bars text-[12px]" /> Open menu</button>
          <Menu ref="menu" :model="menuItems" :popup="true" class="w-[180px] text-[13.5px]" />
        </DemoBlock>

        <DemoBlock title="Contextual list" subtitle="Grouped actions with section labels">
          <div class="w-[200px] rounded-xl border p-1.5" :style="{ borderColor: 'var(--card-border)' }">
            <p class="px-2 pb-1 pt-1 text-[10.5px] font-bold uppercase tracking-wide" style="color: var(--text-muted)">Actions</p>
            <button v-for="i in [{ l: 'Edit', ic: 'pi pi-pencil' }, { l: 'Duplicate', ic: 'pi pi-copy' }]" :key="i.l" class="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] hover:bg-slate-50" style="color: var(--text-body)">
              <i :class="i.ic" class="text-[12px] opacity-70" />{{ i.l }}
            </button>
            <p class="px-2 pb-1 pt-2 text-[10.5px] font-bold uppercase tracking-wide" style="color: var(--text-muted)">Danger</p>
            <button class="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] text-rose-600 hover:bg-rose-50">
              <i class="pi pi-trash text-[12px]" /> Delete
            </button>
          </div>
        </DemoBlock>
      </div>

      <DemoBlock title="Steps" subtitle="Progress through a linear flow">
        <Steps :model="steps" :activeStep="activeStep" class="!bg-transparent !p-0" />
        <div class="mt-3 flex gap-2">
          <Button label="Previous" severity="secondary" outlined size="small" :disabled="activeStep === 0" @click="activeStep = Math.max(0, activeStep - 1)" />
          <Button label="Next" size="small" :disabled="activeStep === steps.length - 1" @click="activeStep = Math.min(steps.length - 1, activeStep + 1)" />
        </div>
      </DemoBlock>
    </div>
  </div>
</template>
