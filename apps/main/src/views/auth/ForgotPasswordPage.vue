<script setup lang="ts">
import { ref } from 'vue'
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'

const email = ref('')
const sent = ref(false)
const loading = ref(false)

function submit() {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    sent.value = true
  }, 600)
}
</script>

<template>
  <div>
    <div class="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
      <i class="pi pi-envelope text-[19px]" />
    </div>
    <h1 class="text-[25px] font-bold tracking-[-0.02em]" style="color: var(--text-strong)">Forgot password?</h1>
    <p class="mt-1 text-[13.5px] leading-relaxed" style="color: var(--text-muted)">
      Enter the email tied to your account and we’ll send a reset link.
    </p>

    <div v-if="sent" class="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
      <p class="flex items-center gap-2 text-[13.5px] font-semibold text-emerald-700">
        <i class="pi pi-check-circle" /> Reset link sent
      </p>
      <p class="mt-1 text-[12.5px] leading-relaxed text-emerald-800/80">
        Check <span class="font-semibold">{{ email || 'your inbox' }}</span> for instructions. The link expires in 30 minutes.
      </p>
      <button class="mt-3 text-[12.5px] font-semibold text-emerald-700 hover:underline" @click="sent = false">Use a different email</button>
    </div>

    <form v-else class="mt-4 space-y-3" @submit.prevent="submit">
      <div>
        <label class="field-label">Email address</label>
        <InputText v-model="email" type="email" class="w-full" placeholder="you@company.com" />
      </div>
      <Button type="submit" label="Send reset link" class="w-full" :loading="loading" />
    </form>

    <router-link to="/auth/login" class="mt-5 flex items-center justify-center gap-1.5 text-[13px] font-semibold text-emerald-600 hover:underline">
      <i class="pi pi-arrow-left text-[11px]" /> Back to sign in
    </router-link>
  </div>
</template>
