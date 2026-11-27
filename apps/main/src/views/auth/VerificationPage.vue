<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import Button from 'primevue/button'

const router = useRouter()
const digits = ref<string[]>(['', '', '', '', '', ''])
const inputs = ref<HTMLInputElement[]>([])

const code = computed(() => digits.value.join(''))
const complete = computed(() => code.value.length === 6)

function onInput(i: number, e: Event) {
  const v = (e.target as HTMLInputElement).value.replace(/\D/g, '').slice(-1)
  digits.value[i] = v
  if (v && i < 5) inputs.value[i + 1]?.focus()
}
function onKey(i: number, e: KeyboardEvent) {
  if (e.key === 'Backspace' && !digits.value[i] && i > 0) inputs.value[i - 1]?.focus()
}
function paste(e: ClipboardEvent) {
  const text = e.clipboardData?.getData('text').replace(/\D/g, '').slice(0, 6)
  if (!text) return
  e.preventDefault()
  text.split('').forEach((c, i) => (digits.value[i] = c))
  inputs.value[Math.min(text.length, 5)]?.focus()
}
function submit() {
  router.push('/dashboards/saas')
}
</script>

<template>
  <div>
    <div class="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
      <i class="pi pi-shield text-[19px]" />
    </div>
    <h1 class="text-[25px] font-bold tracking-[-0.02em]" style="color: var(--text-strong)">Verify your email</h1>
    <p class="mt-1 text-[13.5px] leading-relaxed" style="color: var(--text-muted)">
      We sent a 6-digit code to <span class="font-semibold" style="color: var(--text-body)">gene.russell@mh.local</span>.
    </p>

    <div class="mt-5 flex gap-2">
      <input
        v-for="(d, i) in digits"
        :key="i"
        :ref="(el) => (inputs[i] = el as HTMLInputElement)"
        :value="d"
        inputmode="numeric"
        maxlength="1"
        class="h-12 w-full rounded-[10px] border text-center text-[19px] font-semibold outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
        :style="{ background: 'var(--card-bg)', borderColor: d ? '#10b981' : 'var(--card-border)', color: 'var(--text-strong)' }"
        @input="onInput(i, $event)"
        @keydown="onKey(i, $event)"
        @paste="paste"
      />
    </div>

    <Button label="Verify and continue" class="mt-4 w-full" :disabled="!complete" @click="submit" />

    <div class="mt-4 flex items-center justify-between text-[12.5px]">
      <button class="font-medium" style="color: var(--text-muted)">Didn’t receive it?</button>
      <button class="font-semibold text-emerald-600 hover:underline">Resend code (00:42)</button>
    </div>

    <div class="mt-6 rounded-xl border p-3" :style="{ borderColor: 'var(--card-border)' }">
      <p class="text-[12px] leading-relaxed" style="color: var(--text-muted)">
        <i class="pi pi-info-circle mr-1 text-emerald-600" /> For the demo, any 6 digits will continue.
      </p>
    </div>
  </div>
</template>
