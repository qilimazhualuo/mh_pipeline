<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import Password from 'primevue/password'
import Button from 'primevue/button'

const router = useRouter()
const password = ref('')
const confirm = ref('')
const loading = ref(false)

const score = computed(() => {
  const v = password.value
  let s = 0
  if (v.length >= 8) s++
  if (/[A-Z]/.test(v)) s++
  if (/\d/.test(v)) s++
  if (/[^A-Za-z0-9]/.test(v)) s++
  return s
})
const labels = ['Too weak', 'Weak', 'Fair', 'Strong', 'Excellent']
const mismatch = computed(() => confirm.value.length > 0 && confirm.value !== password.value)

function submit() {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    router.push('/auth/login')
  }, 600)
}
</script>

<template>
  <div>
    <h1 class="text-[25px] font-bold tracking-[-0.02em]" style="color: var(--text-strong)">Set a new password</h1>
    <p class="mt-1 text-[13.5px]" style="color: var(--text-muted)">Choose a password you haven’t used before.</p>

    <form class="mt-5 space-y-3" @submit.prevent="submit">
      <div>
        <label class="field-label">New password</label>
        <Password v-model="password" toggleMask class="w-full" inputClass="w-full" placeholder="Enter new password" />
        <div class="mt-2 flex items-center gap-2">
          <div class="flex flex-1 gap-1">
            <span v-for="i in 4" :key="i" class="h-1 flex-1 rounded-full transition-colors" :class="score >= i ? (score <= 1 ? 'bg-rose-400' : score === 2 ? 'bg-amber-400' : 'bg-emerald-500') : 'bg-slate-200'" />
          </div>
          <span class="w-[64px] text-right text-[11.5px] font-medium" :style="{ color: 'var(--text-muted)' }">{{ labels[score] }}</span>
        </div>
      </div>
      <div>
        <label class="field-label">Confirm password</label>
        <Password v-model="confirm" :feedback="false" toggleMask class="w-full" inputClass="w-full" placeholder="Repeat new password" />
        <p v-if="mismatch" class="mt-1 text-[11.5px] text-rose-500"><i class="pi pi-exclamation-circle text-[10px]" /> Passwords do not match</p>
      </div>
      <Button type="submit" label="Update password" class="w-full" :disabled="score < 2 || mismatch || !confirm" :loading="loading" />
    </form>

    <router-link to="/auth/login" class="mt-5 flex items-center justify-center gap-1.5 text-[13px] font-semibold text-emerald-600 hover:underline">
      <i class="pi pi-arrow-left text-[11px]" /> Back to sign in
    </router-link>
  </div>
</template>
