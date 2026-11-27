<script setup lang="ts">
import { ref } from 'vue'
import Tree from 'primevue/tree'
import type { TreeNode } from 'primevue/treenode'
import PageHeader from 'shared/components/common/PageHeader.vue'
import DemoBlock from 'shared/components/common/DemoBlock.vue'

const selectedKey = ref<Record<string, boolean>>({})
const nodes = ref<TreeNode[]>([
  {
    key: '0', label: 'src', icon: 'pi pi-folder', children: [
      { key: '0-0', label: 'components', icon: 'pi pi-folder', children: [
        { key: '0-0-0', label: 'layout', icon: 'pi pi-folder', children: [
          { key: '0-0-0-0', label: 'AppSidebar.vue', icon: 'pi pi-file' },
          { key: '0-0-0-1', label: 'AppTopbar.vue', icon: 'pi pi-file' }
        ] },
        { key: '0-0-1', label: 'dashboard', icon: 'pi pi-folder', children: [
          { key: '0-0-1-0', label: 'StatCard.vue', icon: 'pi pi-file' },
          { key: '0-0-1-1', label: 'Sparkline.vue', icon: 'pi pi-file' }
        ] }
      ] },
      { key: '0-1', label: 'views', icon: 'pi pi-folder', children: [
        { key: '0-1-0', label: 'dashboards', icon: 'pi pi-folder' },
        { key: '0-1-1', label: 'apps', icon: 'pi pi-folder' }
      ] },
      { key: '0-2', label: 'main.ts', icon: 'pi pi-file' },
      { key: '0-3', label: 'router', icon: 'pi pi-folder' }
    ]
  }
])

const org = [
  { n: 'Amelia Hart', r: 'Design Lead', a: 'img=45', reports: [{ n: 'Sofia Alvarez', r: 'Support', a: 'img=32' }] },
  { n: 'Marcus Lee', r: 'Front-end', a: 'img=33', reports: [{ n: 'Tom Mathias', r: 'Platform', a: 'img=53' }] }
]
</script>

<template>
  <div>
    <PageHeader title="Tree" subtitle="Hierarchical navigation and reporting structures." eyebrow="UI Kit" />
    <div class="grid grid-cols-1 gap-3 xl:grid-cols-2">
      <DemoBlock title="File tree" subtitle="Expandable nodes with icons">
        <Tree v-model:selectionKeys="selectedKey" :value="nodes" selectionMode="single" class="w-full border-0 p-0 text-[13.5px]" />
      </DemoBlock>

      <DemoBlock title="Organisation" subtitle="Simple two-level reporting lines">
        <div class="space-y-3">
          <div v-for="p in org" :key="p.n">
            <div class="flex items-center gap-2 rounded-xl border p-2.5" :style="{ borderColor: 'var(--card-border)' }">
              <img :src="`https://i.pravatar.cc/60?${p.a}`" class="h-8 w-8 rounded-full object-cover" alt="" />
              <div class="flex-1">
                <p class="text-[12.5px] font-semibold" style="color: var(--text-strong)">{{ p.n }}</p>
                <p class="text-[11px]" style="color: var(--text-muted)">{{ p.r }}</p>
              </div>
              <i class="pi pi-angle-down text-[11px]" style="color: var(--text-muted)" />
            </div>
            <div v-for="c in p.reports" :key="c.n" class="ml-4 mt-1.5 flex items-center gap-2 border-l-2 pl-3" style="border-color: var(--divider)">
              <img :src="`https://i.pravatar.cc/60?${c.a}`" class="h-6 w-6 rounded-full object-cover" alt="" />
              <p class="text-[12px]" style="color: var(--text-body)">{{ c.n }} <span style="color: var(--text-muted)">· {{ c.r }}</span></p>
            </div>
          </div>
        </div>
      </DemoBlock>

      <DemoBlock title="Breadcrumb trail" subtitle="Depth indicator for nested pages">
        <nav class="flex items-center gap-1.5 text-[12.5px]">
          <span v-for="(b, i) in ['Workspace', 'Projects', '煤航管网', 'Settings']" :key="b" class="flex items-center gap-1.5">
            <span :class="i === 3 ? 'font-semibold' : ''" :style="i === 3 ? { color: 'var(--text-strong)' } : { color: 'var(--text-muted)' }">{{ b }}</span>
            <i v-if="i < 3" class="pi pi-angle-right text-[9px]" style="color: var(--text-muted)" />
          </span>
        </nav>
      </DemoBlock>

      <DemoBlock title="Nested list" subtitle="Collapsible groups without a tree widget">
        <div v-for="g in [
          { t: 'Configuration', open: true, items: ['General', 'Appearance', 'Localisation'] },
          { t: 'Access', open: false, items: ['Members', 'Roles', 'API tokens'] }
        ]" :key="g.t" class="mb-2 rounded-lg border last:mb-0" :style="{ borderColor: 'var(--card-border)' }">
          <div class="flex items-center gap-2 px-2.5 py-2">
            <i :class="g.open ? 'pi pi-chevron-down' : 'pi pi-chevron-right'" class="text-[10px]" style="color: var(--text-muted)" />
            <span class="text-[12.5px] font-semibold" style="color: var(--text-strong)">{{ g.t }}</span>
          </div>
          <div v-if="g.open" class="border-t px-2.5 py-1.5" :style="{ borderColor: 'var(--divider)' }">
            <p v-for="i in g.items" :key="i" class="py-1 pl-4 text-[12px]" style="color: var(--text-body)">{{ i }}</p>
          </div>
        </div>
      </DemoBlock>
    </div>
  </div>
</template>
