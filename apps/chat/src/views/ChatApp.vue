<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'

interface Msg { id: number; side: 'in' | 'out'; text: string; time: string; seen?: boolean }

const contacts = [
  { id: 1, name: 'Amelia Hart', avatar: 'https://i.pravatar.cc/80?img=45', last: 'Land these before Thursday?', time: '09:42', online: true, unread: 2 },
  { id: 2, name: 'Marcus Lee', avatar: 'https://i.pravatar.cc/80?img=33', last: 'Build size dropped by 14 kB.', time: '08:15', online: true, unread: 0 },
  { id: 3, name: 'Priya Nair', avatar: 'https://i.pravatar.cc/80?img=47', last: 'Tone is fine for enterprise.', time: 'Yesterday', online: false, unread: 0 },
  { id: 4, name: 'Tom Mathias', avatar: 'https://i.pravatar.cc/80?img=53', last: 'Action items are dated.', time: 'Yesterday', online: false, unread: 0 },
  { id: 5, name: 'Sofia Alvarez', avatar: 'https://i.pravatar.cc/80?img=32', last: 'Upload limit is the top issue.', time: 'Mon', online: false, unread: 0 },
  { id: 6, name: 'Design Team', avatar: 'https://i.pravatar.cc/80?img=24', last: 'Sofia: new tokens are live', time: 'Mon', online: true, unread: 5 }
]

const threads: Record<number, Msg[]> = {
  1: [
    { id: 1, side: 'in', text: 'Morning! Did you get a chance to look at the dashboard review notes?', time: '09:20' },
    { id: 2, side: 'out', text: 'Yes — legend below the axis, stable sort on leads, and rounding the ring. All three are quick.', time: '09:24', seen: true },
    { id: 3, side: 'in', text: 'Perfect. The client demo is Thursday at 10, so I would like the real numbers in there.', time: '09:31' },
    { id: 4, side: 'out', text: 'I can connect the staging dataset today. Anything else blocking the demo?', time: '09:35', seen: true },
    { id: 5, side: 'in', text: 'Just the export button — it currently downloads a blank CSV.', time: '09:41' },
    { id: 6, side: 'in', text: 'Land these before Thursday? 🙏', time: '09:42' }
  ],
  2: [
    { id: 1, side: 'in', text: 'The preset is merged to main. Single source of truth for tokens now.', time: '08:05' },
    { id: 2, side: 'out', text: 'Nice. Did that remove the duplicated grey in the sidebar?', time: '08:10', seen: true },
    { id: 3, side: 'in', text: 'Yes, and build size dropped by 14 kB.', time: '08:15' }
  ]
}

const activeId = ref(1)
const draft = ref('')
const scroller = ref<HTMLElement | null>(null)

const activeContact = computed(() => contacts.find((c) => c.id === activeId.value)!)
const messages = computed(() => threads[activeId.value] || [])

async function send() {
  if (!draft.value.trim()) return
  const list = threads[activeId.value] || (threads[activeId.value] = [])
  list.push({ id: Date.now(), side: 'out', text: draft.value.trim(), time: 'now', seen: false })
  draft.value = ''
  await nextTick()
  scroller.value?.scrollTo({ top: scroller.value.scrollHeight, behavior: 'smooth' })
}
</script>

<template>
  <div class="app-card flex h-[calc(100vh-190px)] min-h-[560px] overflow-hidden">
    <!-- Contacts -->
    <div class="hidden w-[264px] shrink-0 flex-col border-r md:flex" :style="{ borderColor: 'var(--divider)' }">
      <div class="flex items-center gap-2 border-b p-2.5" :style="{ borderColor: 'var(--divider)' }">
        <div class="relative flex-1">
          <i class="pi pi-search absolute left-2 top-1/2 -translate-y-1/2 text-[11px]" style="color: var(--text-muted)" />
          <input placeholder="Search people" class="h-7 w-full rounded-md border-0 pl-6 pr-2 text-[12.5px] outline-none" style="background: var(--app-bg); color: var(--text-body)" />
        </div>
        <button class="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-500 text-white"><i class="pi pi-plus text-[11px]" /></button>
      </div>
      <div class="flex-1 overflow-y-auto p-1.5">
        <button
          v-for="c in contacts"
          :key="c.id"
          class="flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left transition-colors"
          :class="activeId === c.id ? 'bg-emerald-50/70' : 'hover:bg-slate-50'"
          @click="activeId = c.id"
        >
          <div class="relative shrink-0">
            <img :src="c.avatar" class="h-8 w-8 rounded-full object-cover" alt="" />
            <span v-if="c.online" class="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
          </div>
          <div class="min-w-0 flex-1">
            <div class="flex items-baseline justify-between gap-1">
              <span class="truncate text-[13px] font-semibold" style="color: var(--text-strong)">{{ c.name }}</span>
              <span class="shrink-0 text-[10px]" style="color: var(--text-muted)">{{ c.time }}</span>
            </div>
            <p class="truncate text-[11.5px]" style="color: var(--text-muted)">{{ c.last }}</p>
          </div>
          <span v-if="c.unread" class="flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-500 px-1 text-[10px] font-bold text-white">{{ c.unread }}</span>
        </button>
      </div>
    </div>

    <!-- Thread -->
    <div class="flex min-w-0 flex-1 flex-col">
      <div class="flex items-center gap-2.5 border-b px-4 py-2.5" :style="{ borderColor: 'var(--divider)' }">
        <div class="relative">
          <img :src="activeContact.avatar" class="h-8 w-8 rounded-full object-cover" alt="" />
          <span v-if="activeContact.online" class="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
        </div>
        <div>
          <p class="text-[14px] font-semibold" style="color: var(--text-strong)">{{ activeContact.name }}</p>
          <p class="text-[11px]" style="color: var(--text-muted)">{{ activeContact.online ? 'Online now' : 'Last seen 2h ago' }}</p>
        </div>
        <div class="ml-auto flex gap-1">
          <button class="flex h-7 w-7 items-center justify-center rounded hover:bg-slate-100" style="color: var(--text-muted)"><i class="pi pi-phone text-[12px]" /></button>
          <button class="flex h-7 w-7 items-center justify-center rounded hover:bg-slate-100" style="color: var(--text-muted)"><i class="pi pi-video text-[12px]" /></button>
          <button class="flex h-7 w-7 items-center justify-center rounded hover:bg-slate-100" style="color: var(--text-muted)"><i class="pi pi-ellipsis-v text-[12px]" /></button>
        </div>
      </div>

      <div ref="scroller" class="flex-1 space-y-2.5 overflow-y-auto p-4" style="background: var(--app-bg)">
        <div class="mb-1 text-center text-[10.5px] font-medium" style="color: var(--text-muted)">Today</div>
        <div v-for="m in messages" :key="m.id" class="flex" :class="m.side === 'out' ? 'justify-end' : 'justify-start'">
          <div class="max-w-[74%]">
            <div
              class="rounded-2xl px-3 py-2 text-[13.5px] leading-relaxed shadow-sm"
              :class="m.side === 'out' ? 'rounded-br-md bg-emerald-500 text-white' : 'rounded-bl-md'"
              :style="m.side === 'in' ? { background: 'var(--card-bg)', color: 'var(--text-body)' } : {}"
            >
              {{ m.text }}
            </div>
            <div class="mt-0.5 flex items-center gap-1 text-[10px] text-slate-400" :class="m.side === 'out' ? 'justify-end' : ''">
              {{ m.time }}<i v-if="m.side === 'out'" class="pi pi-check" :class="m.seen ? 'text-sky-400' : ''" />
            </div>
          </div>
        </div>
      </div>

      <div class="border-t p-2.5" :style="{ borderColor: 'var(--divider)' }">
        <div class="flex items-end gap-2 rounded-xl border px-2 py-1.5" :style="{ borderColor: 'var(--card-border)' }">
          <button class="mb-1 text-[13px]" style="color: var(--text-muted)"><i class="pi pi-paperclip" /></button>
          <textarea
            v-model="draft"
            rows="1"
            placeholder="Write a message…"
            class="max-h-24 flex-1 resize-none bg-transparent py-1 text-[13.5px] outline-none"
            style="color: var(--text-body)"
            @keydown.enter.exact.prevent="send"
          />
          <button class="mb-0.5 flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500 text-white disabled:opacity-40" :disabled="!draft.trim()" @click="send">
            <i class="pi pi-send text-[11px]" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
