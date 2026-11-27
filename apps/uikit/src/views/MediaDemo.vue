<script setup lang="ts">
import { ref } from 'vue'
import Galleria from 'primevue/galleria'
import Image from 'primevue/image'
import Avatar from 'primevue/avatar'
import PageHeader from 'shared/components/common/PageHeader.vue'
import DemoBlock from 'shared/components/common/DemoBlock.vue'

const images = [
  { itemImageSrc: 'https://picsum.photos/seed/g1/1200/700', thumbnailImageSrc: 'https://picsum.photos/seed/g1/240/160', alt: 'Dashboard review' },
  { itemImageSrc: 'https://picsum.photos/seed/g2/1200/700', thumbnailImageSrc: 'https://picsum.photos/seed/g2/240/160', alt: 'Workspace' },
  { itemImageSrc: 'https://picsum.photos/seed/g3/1200/700', thumbnailImageSrc: 'https://picsum.photos/seed/g3/240/160', alt: 'Team offsite' }
]
const active = ref(0)
</script>

<template>
  <div>
    <PageHeader title="Media" subtitle="Galleries, images and avatars." eyebrow="UI Kit" />
    <div class="grid grid-cols-1 gap-3 xl:grid-cols-2">
      <DemoBlock title="Gallery" subtitle="Thumbnail strip with a large preview">
        <Galleria :value="images" :numVisible="3" containerStyle="max-width: 100%" :showThumbnails="true" :showIndicators="false">
          <template #item="slotProps">
            <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" class="h-[220px] w-full rounded-lg object-cover" />
          </template>
          <template #thumbnail="slotProps">
            <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" class="h-10 w-14 rounded object-cover" />
          </template>
        </Galleria>
      </DemoBlock>

      <DemoBlock title="Image with preview" subtitle="Click to zoom">
        <Image src="https://picsum.photos/seed/g4/800/480" alt="Preview" preview class="w-full" />
        <p class="mt-1.5 text-[11.5px]" style="color: var(--text-muted)">Preview opens a full-screen overlay.</p>
      </DemoBlock>

      <DemoBlock title="Avatars" subtitle="Shapes, sizes and fallbacks">
        <div class="flex items-end gap-3">
          <Avatar image="https://i.pravatar.cc/80?img=45" shape="circle" size="large" />
          <Avatar image="https://i.pravatar.cc/80?img=33" shape="circle" />
          <Avatar image="https://i.pravatar.cc/80?img=47" shape="circle" size="small" />
          <Avatar label="AF" shape="circle" style="background: #e2e8f0; color: #475569" />
          <Avatar icon="pi pi-user" shape="circle" />
        </div>
        <div class="mt-3 flex -space-x-2">
          <img v-for="a in [45, 33, 47, 32, 53]" :key="a" :src="`https://i.pravatar.cc/80?img=${a}`" class="h-8 w-8 rounded-full border-2 border-white object-cover" alt="" />
          <span class="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-slate-900 text-[11px] font-bold text-white">+9</span>
        </div>
      </DemoBlock>

      <DemoBlock title="Media card" subtitle="Cover, meta and action row">
        <div class="overflow-hidden rounded-xl border" :style="{ borderColor: 'var(--card-border)' }">
          <img src="https://picsum.photos/seed/g5/640/300" class="h-[140px] w-full object-cover" alt="" />
          <div class="p-3">
            <p class="text-[12px] uppercase tracking-wide" style="color: var(--text-muted)">Case study</p>
            <p class="text-[13.5px] font-semibold" style="color: var(--text-strong)">Cutting dashboard load time by 40%</p>
            <div class="mt-2 flex items-center justify-between">
              <span class="text-[11px]" style="color: var(--text-muted)">6 min read</span>
              <button class="text-[11.5px] font-semibold text-emerald-600">Read <i class="pi pi-arrow-right text-[9px]" /></button>
            </div>
          </div>
        </div>
      </DemoBlock>
    </div>
  </div>
</template>
