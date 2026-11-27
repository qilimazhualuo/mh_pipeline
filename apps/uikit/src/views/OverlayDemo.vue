<script setup lang="ts">
import { ref } from 'vue'
import Dialog from 'primevue/dialog'
import Drawer from 'primevue/drawer'
import Popover from 'primevue/popover'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import PageHeader from 'shared/components/common/PageHeader.vue'
import DemoBlock from 'shared/components/common/DemoBlock.vue'

const showDialog = ref(false)
const showDrawer = ref(false)
const showConfirm = ref(false)
const pop = ref()

const items = [
  { icon: 'pi pi-user', label: 'View profile' },
  { icon: 'pi pi-pencil', label: 'Edit details' },
  { icon: 'pi pi-copy', label: 'Duplicate' },
  { icon: 'pi pi-trash', label: 'Delete', danger: true }
]
</script>

<template>
  <div>
    <PageHeader title="Overlay" subtitle="Dialogs, drawers, popovers and confirmations." eyebrow="UI Kit" />
    <div class="grid grid-cols-1 gap-3 xl:grid-cols-2">
      <DemoBlock title="Dialog" subtitle="Centered modal for focused tasks">
        <Button label="Open dialog" size="small" @click="showDialog = true" />
        <Dialog v-model:visible="showDialog" header="Rename project" :style="{ width: '380px' }" modal>
          <div class="space-y-2 pt-1">
            <label class="field-label">Project name</label>
            <InputText value="煤航管网" class="w-full" />
            <p class="text-[11.5px]" style="color: var(--text-muted)">Renaming does not change the project URL.</p>
          </div>
          <template #footer>
            <Button label="Cancel" severity="secondary" text size="small" @click="showDialog = false" />
            <Button label="Save" size="small" @click="showDialog = false" />
          </template>
        </Dialog>
      </DemoBlock>

      <DemoBlock title="Drawer" subtitle="Side panel that preserves context">
        <Button label="Open drawer" severity="secondary" outlined size="small" @click="showDrawer = true" />
        <Drawer v-model:visible="showDrawer" header="Filters" position="right" :style="{ width: '320px' }">
          <div class="space-y-3">
            <div><label class="field-label">Status</label><InputText placeholder="Active" class="w-full" /></div>
            <div><label class="field-label">Owner</label><InputText placeholder="Any owner" class="w-full" /></div>
            <div><label class="field-label">Created after</label><InputText placeholder="2026-01-01" class="w-full" /></div>
          </div>
          <template #footer>
            <div class="flex w-full gap-2">
              <Button label="Reset" severity="secondary" outlined size="small" class="flex-1" />
              <Button label="Apply" size="small" class="flex-1" />
            </div>
          </template>
        </Drawer>
      </DemoBlock>

      <DemoBlock title="Popover" subtitle="Anchored menu for row actions">
        <button class="btn-ghost h-9 text-[13.5px]" @click="pop.toggle($event)">Row actions <i class="pi pi-angle-down text-[10px]" /></button>
        <Popover ref="pop">
          <div class="w-[176px] p-1">
            <button v-for="i in items" :key="i.label" class="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[13px] hover:bg-slate-50" :class="i.danger ? 'text-rose-600' : ''" :style="i.danger ? {} : { color: 'var(--text-body)' }">
              <i :class="i.icon" class="text-[12px] opacity-70" />{{ i.label }}
            </button>
          </div>
        </Popover>
      </DemoBlock>

      <DemoBlock title="Confirmation" subtitle="Destructive action guard">
        <Button label="Delete workspace" severity="danger" outlined size="small" @click="showConfirm = true" />
        <div v-if="showConfirm" class="mt-3 rounded-xl border border-rose-200 bg-rose-50/60 p-3">
          <p class="text-[13px] font-semibold text-rose-700">Delete “Northwind” workspace?</p>
          <p class="mt-0.5 text-[12px] text-rose-700/80">All 14 projects and 3,482 records will be removed. This cannot be undone.</p>
          <div class="mt-2 flex gap-2">
            <Button label="Yes, delete" severity="danger" size="small" @click="showConfirm = false" />
            <Button label="Cancel" severity="secondary" text size="small" @click="showConfirm = false" />
          </div>
        </div>
      </DemoBlock>
    </div>
  </div>
</template>
