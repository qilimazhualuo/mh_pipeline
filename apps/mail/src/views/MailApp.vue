<script setup lang="ts">
import { computed, ref } from 'vue'

interface Mail {
  id: number
  from: string
  email: string
  avatar: string
  subject: string
  preview: string
  body: string[]
  time: string
  unread: boolean
  starred: boolean
  label: string
  attachments?: { name: string; size: string }[]
}

const folders = [
  { key: 'inbox', label: 'Inbox', icon: 'pi pi-inbox', count: 4 },
  { key: 'starred', label: 'Starred', icon: 'pi pi-star', count: 0 },
  { key: 'sent', label: 'Sent', icon: 'pi pi-send', count: 0 },
  { key: 'draft', label: 'Drafts', icon: 'pi pi-file-edit', count: 2 },
  { key: 'archive', label: 'Archive', icon: 'pi pi-box', count: 0 },
  { key: 'trash', label: 'Trash', icon: 'pi pi-trash', count: 0 }
]

const mails = ref<Mail[]>([
  {
    id: 1, from: 'Amelia Hart', email: 'amelia@northwind.co', avatar: 'https://i.pravatar.cc/80?img=45',
    subject: 'Q1 dashboard review — final notes',
    preview: 'I went through the acquisition card again and I think the legend can move below the axis…',
    body: [
      'Hi Gene,',
      'I went through the acquisition card again and I think the legend can move below the axis. It frees about 24px of vertical space, which is enough to keep the KPI row visible on a 900px laptop.',
      'Two more items from the review: the region table needs a stable sort on leads, and the completion ring should read 33% rather than 32.79% — the decimal adds noise without adding meaning.',
      'Can we land these before Thursday? I would like the client demo to use the real numbers rather than the mock.',
      'Thanks,\nAmelia'
    ],
    time: '09:42', unread: true, starred: true, label: 'Work'
  },
  {
    id: 2, from: 'Marcus Lee', email: 'marcus@mh.local', avatar: 'https://i.pravatar.cc/80?img=33',
    subject: 'PrimeVue theme preset merged',
    preview: 'The preset is in main. Tokens now resolve from a single file, so dark mode no longer needs…',
    body: [
      'The preset is in main. Tokens now resolve from a single file, so dark mode no longer needs a second stylesheet.',
      'I also removed the old surface overrides from the layout — they were fighting the preset and producing two slightly different greys in the sidebar.',
      'Build size dropped by 14 kB.'
    ],
    time: '08:15', unread: true, starred: false, label: 'Engineering',
    attachments: [{ name: 'theme-diff.pdf', size: '284 KB' }]
  },
  {
    id: 3, from: 'Priya Nair', email: 'priya@mh.local', avatar: 'https://i.pravatar.cc/80?img=47',
    subject: 'Pricing page copy — second pass',
    preview: 'Shorter headline, same promise. I removed the word "seamless" entirely, which I consider a win.',
    body: [
      'Shorter headline, same promise. I removed the word "seamless" entirely, which I consider a win.',
      'New version: "Ship the console, not the boilerplate." Sub-line stays as is.',
      'Let me know if the tone is too direct for the enterprise segment.'
    ],
    time: 'Yesterday', unread: false, starred: false, label: 'Marketing'
  },
  {
    id: 4, from: 'Tom Mathias', email: 'tom@mh.local', avatar: 'https://i.pravatar.cc/80?img=53',
    subject: 'Incident review: gateway timeouts',
    preview: 'Root cause was a connection pool cap at 40, not the deploy. Full write-up attached.',
    body: [
      'Root cause was a connection pool cap at 40, not the deploy. The deploy merely shifted traffic patterns enough to expose it.',
      'Full write-up attached. Action items are assigned and dated.'
    ],
    time: 'Yesterday', unread: false, starred: true, label: 'Operations',
    attachments: [{ name: 'incident-2041.md', size: '18 KB' }, { name: 'pool-metrics.csv', size: '96 KB' }]
  },
  {
    id: 5, from: 'Sofia Alvarez', email: 'sofia@northwind.co', avatar: 'https://i.pravatar.cc/80?img=32',
    subject: 'Onboarding tickets, January summary',
    preview: 'Forty-one tickets this month, down from sixty-two. The empty-state fix accounts for most of it.',
    body: [
      'Forty-one tickets this month, down from sixty-two. The empty-state fix accounts for most of the drop.',
      'Remaining top issue is file upload size limits — users assume 100 MB and hit the 25 MB cap.'
    ],
    time: 'Mon', unread: false, starred: false, label: 'Support'
  },
  {
    id: 6, from: 'Vercel', email: 'notifications@vercel.com', avatar: 'https://i.pravatar.cc/80?img=8',
    subject: 'Deployment ready: mh-pipeline',
    preview: 'Production deployment finished in 42s. Preview URL is available for 30 days.',
    body: ['Production deployment finished in 42s.', 'Preview URL is available for 30 days.'],
    time: 'Mon', unread: false, starred: false, label: 'Notifications'
  }
])

const activeFolder = ref('inbox')
const selectedId = ref(1)
const query = ref('')
const showCompose = ref(false)
const checked = ref<number[]>([])

const filtered = computed(() => {
  let list = mails.value
  if (activeFolder.value === 'starred') list = list.filter((m) => m.starred)
  if (activeFolder.value === 'draft') list = []
  if (query.value) list = list.filter((m) => (m.subject + m.from).toLowerCase().includes(query.value.toLowerCase()))
  return list
})

const selected = computed(() => mails.value.find((m) => m.id === selectedId.value) || filtered.value[0])

function open(id: number) {
  selectedId.value = id
  const m = mails.value.find((x) => x.id === id)
  if (m) m.unread = false
}

function toggleStar(id: number) {
  const m = mails.value.find((x) => x.id === id)
  if (m) m.starred = !m.starred
}

const allChecked = computed({
  get: () => checked.value.length === filtered.value.length && filtered.value.length > 0,
  set: (v: boolean) => (checked.value = v ? filtered.value.map((m) => m.id) : [])
})
</script>

<template>
  <div class="app-card relative flex h-[calc(100vh-190px)] min-h-[560px] overflow-hidden">
    <!-- Folders -->
    <div class="hidden w-[176px] shrink-0 border-r p-2.5 lg:block" :style="{ borderColor: 'var(--divider)' }">
      <button class="mb-3 flex w-full items-center justify-center gap-1.5 rounded-[9px] bg-emerald-500 py-2 text-[13px] font-semibold text-white hover:bg-emerald-600" @click="showCompose = true">
        <i class="pi pi-pencil text-[11px]" /> Compose
      </button>
      <button
        v-for="f in folders"
        :key="f.key"
        class="mb-[1px] flex w-full items-center gap-2 rounded-lg px-2 py-[6px] text-[13.5px] transition-colors"
        :class="activeFolder === f.key ? 'bg-emerald-50 font-semibold text-emerald-700' : 'hover:bg-slate-50'"
        :style="activeFolder === f.key ? {} : { color: 'var(--text-body)' }"
        @click="activeFolder = f.key"
      >
        <i :class="f.icon" class="w-4 text-[12px] opacity-70" />
        <span class="flex-1 text-left">{{ f.label }}</span>
        <span v-if="f.count" class="text-[11px] font-bold" :style="{ color: 'var(--text-muted)' }">{{ f.count }}</span>
      </button>

      <p class="mb-1 mt-4 px-2 text-[10.5px] font-bold uppercase tracking-[0.09em]" style="color: var(--text-muted)">Labels</p>
      <div v-for="(l, i) in [
        { n: 'Work', c: '#10b981' }, { n: 'Engineering', c: '#38bdf8' }, { n: 'Marketing', c: '#a78bfa' }, { n: 'Support', c: '#fbbf24' }
      ]" :key="l.n" class="flex items-center gap-2 rounded-lg px-2 py-[5px] text-[13px] hover:bg-slate-50" style="color: var(--text-body)">
        <span class="h-1.5 w-1.5 rounded-full" :style="{ background: l.c }" />{{ l.n }}
      </div>

      <div class="mt-4 rounded-xl p-3" style="background: var(--app-bg)">
        <p class="text-[11.5px] font-semibold" style="color: var(--text-strong)">Storage</p>
        <div class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-200"><div class="h-full w-[38%] rounded-full bg-emerald-500" /></div>
        <p class="mt-1 text-[10.5px]" style="color: var(--text-muted)">3.8 GB of 10 GB used</p>
      </div>
    </div>

    <!-- List -->
    <div class="flex w-[330px] shrink-0 flex-col border-r" :style="{ borderColor: 'var(--divider)' }">
      <div class="flex items-center gap-1.5 border-b px-2.5 py-2" :style="{ borderColor: 'var(--divider)' }">
        <input v-model="allChecked" type="checkbox" class="h-3.5 w-3.5 rounded border-slate-300 accent-emerald-500" />
        <div class="relative flex-1">
          <i class="pi pi-search absolute left-2 top-1/2 -translate-y-1/2 text-[11px]" style="color: var(--text-muted)" />
          <input v-model="query" placeholder="Search mail" class="h-7 w-full rounded-md border-0 pl-6 pr-2 text-[12.5px] outline-none" style="background: var(--app-bg); color: var(--text-body)" />
        </div>
        <button class="flex h-6 w-6 items-center justify-center rounded hover:bg-slate-100" style="color: var(--text-muted)"><i class="pi pi-filter text-[11px]" /></button>
      </div>

      <div class="flex-1 overflow-y-auto">
        <button
          v-for="m in filtered"
          :key="m.id"
          class="flex w-full gap-2.5 border-b px-3 py-2.5 text-left transition-colors"
          :class="selectedId === m.id ? 'bg-emerald-50/60' : 'hover:bg-slate-50'"
          :style="{ borderColor: 'var(--divider)' }"
          @click="open(m.id)"
        >
          <input v-model="checked" type="checkbox" :value="m.id" class="mt-1 h-3.5 w-3.5 shrink-0 rounded border-slate-300 accent-emerald-500" @click.stop />
          <img :src="m.avatar" class="h-7 w-7 shrink-0 rounded-full object-cover" alt="" />
          <div class="min-w-0 flex-1">
            <div class="flex items-baseline justify-between gap-2">
              <span class="truncate text-[13px]" :class="m.unread ? 'font-bold' : 'font-medium'" style="color: var(--text-strong)">{{ m.from }}</span>
              <span class="shrink-0 text-[10.5px]" style="color: var(--text-muted)">{{ m.time }}</span>
            </div>
            <p class="truncate text-[12.5px]" :class="m.unread ? 'font-semibold' : ''" style="color: var(--text-body)">{{ m.subject }}</p>
            <p class="line-clamp-1 text-[11.5px]" style="color: var(--text-muted)">{{ m.preview }}</p>
            <div class="mt-1 flex items-center gap-1.5">
              <span class="rounded px-1.5 py-[1px] text-[10px] font-medium" style="background: var(--app-bg); color: var(--text-muted)">{{ m.label }}</span>
              <i v-if="m.attachments" class="pi pi-paperclip text-[10px]" style="color: var(--text-muted)" />
              <i class="pi pi-star-fill ml-auto text-[10px]" :class="m.starred ? 'text-amber-400' : 'text-slate-200'" @click.stop="toggleStar(m.id)" />
            </div>
          </div>
        </button>
        <div v-if="!filtered.length" class="flex flex-col items-center justify-center py-16 text-center">
          <i class="pi pi-inbox text-[27px]" style="color: var(--text-muted)" />
          <p class="mt-2 text-[13px] font-medium" style="color: var(--text-body)">No messages here</p>
          <p class="text-[11.5px]" style="color: var(--text-muted)">Try another folder or clear the search.</p>
        </div>
      </div>
    </div>

    <!-- Reading pane -->
    <div v-if="selected" class="flex min-w-0 flex-1 flex-col">
      <div class="flex items-center gap-1.5 border-b px-3 py-2" :style="{ borderColor: 'var(--divider)' }">
        <button class="flex h-7 w-7 items-center justify-center rounded hover:bg-slate-100" style="color: var(--text-muted)"><i class="pi pi-reply text-[12px]" /></button>
        <button class="flex h-7 w-7 items-center justify-center rounded hover:bg-slate-100" style="color: var(--text-muted)"><i class="pi pi-forward text-[12px]" /></button>
        <button class="flex h-7 w-7 items-center justify-center rounded hover:bg-slate-100" style="color: var(--text-muted)" @click="toggleStar(selected.id)"><i class="pi pi-star text-[12px]" :class="selected.starred ? 'text-amber-400' : ''" /></button>
        <span class="mx-1 h-4 w-px" style="background: var(--divider)" />
        <button class="flex h-7 w-7 items-center justify-center rounded hover:bg-slate-100" style="color: var(--text-muted)"><i class="pi pi-trash text-[12px]" /></button>
        <div class="ml-auto flex items-center gap-2 text-[11.5px]" style="color: var(--text-muted)">
          <i class="pi pi-angle-left cursor-pointer" /><span>2 of 6</span><i class="pi pi-angle-right cursor-pointer" />
        </div>
      </div>

      <div class="flex-1 overflow-y-auto p-5">
        <h1 class="text-[18px] font-bold leading-snug" style="color: var(--text-strong)">{{ selected.subject }}</h1>
        <div class="mt-3 flex items-center gap-2.5 border-b pb-3" :style="{ borderColor: 'var(--divider)' }">
          <img :src="selected.avatar" class="h-8 w-8 rounded-full object-cover" alt="" />
          <div class="min-w-0">
            <p class="text-[13px] font-semibold" style="color: var(--text-strong)">{{ selected.from }}</p>
            <p class="text-[11.5px]" style="color: var(--text-muted)">{{ selected.email }} · to me</p>
          </div>
          <span class="ml-auto text-[11.5px]" style="color: var(--text-muted)">Jan 18, 2026 · {{ selected.time }}</span>
        </div>

        <div class="mt-4 space-y-3 text-[14px] leading-[1.7]" style="color: var(--text-body)">
          <p v-for="(p, i) in selected.body" :key="i" class="whitespace-pre-line">{{ p }}</p>
        </div>

        <div v-if="selected.attachments" class="mt-4 flex flex-wrap gap-2">
          <div v-for="a in selected.attachments" :key="a.name" class="flex items-center gap-2 rounded-lg border px-2.5 py-2" :style="{ borderColor: 'var(--card-border)' }">
            <span class="flex h-7 w-7 items-center justify-center rounded-md bg-slate-100 text-slate-600"><i class="pi pi-file text-[12px]" /></span>
            <div>
              <p class="text-[12px] font-medium" style="color: var(--text-strong)">{{ a.name }}</p>
              <p class="text-[10.5px]" style="color: var(--text-muted)">{{ a.size }}</p>
            </div>
            <button class="ml-2 text-[11px] font-semibold text-emerald-600">Download</button>
          </div>
        </div>

        <div class="mt-5 flex gap-2">
          <button class="btn-ghost h-8 text-[12.5px]"><i class="pi pi-reply text-[11px]" /> Reply</button>
          <button class="btn-ghost h-8 text-[12.5px]"><i class="pi pi-reply text-[11px] scale-x-[-1]" /> Forward</button>
        </div>
      </div>
    </div>

    <!-- Compose drawer -->
    <div v-if="showCompose" class="absolute bottom-0 right-6 z-40 w-[420px] overflow-hidden rounded-t-xl border shadow-pop" :style="{ background: 'var(--card-bg)', borderColor: 'var(--card-border)' }">
      <div class="flex items-center justify-between bg-slate-900 px-3 py-2">
        <span class="text-[13px] font-semibold text-white">New message</span>
        <button class="text-white/60 hover:text-white" @click="showCompose = false"><i class="pi pi-times text-[12px]" /></button>
      </div>
      <div class="space-y-2 p-3">
        <input placeholder="To" class="h-8 w-full border-b bg-transparent text-[13px] outline-none" :style="{ borderColor: 'var(--divider)', color: 'var(--text-body)' }" />
        <input placeholder="Subject" class="h-8 w-full border-b bg-transparent text-[13px] outline-none" :style="{ borderColor: 'var(--divider)', color: 'var(--text-body)' }" />
        <textarea rows="6" placeholder="Write your message…" class="w-full resize-none bg-transparent text-[13px] outline-none" :style="{ color: 'var(--text-body)' }" />
      </div>
      <div class="flex items-center justify-between border-t p-2" :style="{ borderColor: 'var(--divider)' }">
        <div class="flex gap-1">
          <button class="flex h-7 w-7 items-center justify-center rounded hover:bg-slate-100" style="color: var(--text-muted)"><i class="pi pi-paperclip text-[12px]" /></button>
          <button class="flex h-7 w-7 items-center justify-center rounded hover:bg-slate-100" style="color: var(--text-muted)"><i class="pi pi-image text-[12px]" /></button>
        </div>
        <button class="rounded-lg bg-emerald-500 px-3 py-1.5 text-[12.5px] font-semibold text-white">Send</button>
      </div>
    </div>
  </div>
</template>
