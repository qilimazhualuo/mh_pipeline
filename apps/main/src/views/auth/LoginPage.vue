<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Checkbox from 'primevue/checkbox'
import Button from 'primevue/button'

const router = useRouter()
const email = ref('gene.russell@mh.local')
const password = ref('mh2026')
const remember = ref(true)
const loading = ref(false)

function submit() {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    router.push('/dashboards/saas')
  }, 600)
}
</script>

<template>
  <div>
    <h1 class="text-[26px] font-bold tracking-[-0.02em]" style="color: var(--text-strong)">Welcome back</h1>
    <p class="mt-1 text-[13.5px]" style="color: var(--text-muted)">Sign in to continue to your workspace.</p>

    <div class="mt-5 grid grid-cols-2 gap-2">
      <button class="btn-ghost h-9 text-[13px]"><i class="pi pi-google text-[14px]" /> Google</button>
      <button class="btn-ghost h-9 text-[13px]"><i class="pi pi-github text-[14px]" /> GitHub</button>
    </div>

    <div class="my-4 flex items-center gap-2">
      <span class="h-px flex-1" style="background: var(--divider)" />
      <span class="text-[11.5px] uppercase tracking-wide" style="color: var(--text-muted)">or with email</span>
      <span class="h-px flex-1" style="background: var(--divider)" />
    </div>

    <form class="space-y-3" @submit.prevent="submit">
      <div>
        <label class="field-label">Email address</label>
        <InputText v-model="email" type="email" class="w-full" placeholder="you@company.com" />
      </div>
      <div>
        <div class="flex items-center justify-between">
          <label class="field-label">Password</label>
          <router-link to="/auth/forgot-password" class="mb-1.5 text-[12px] font-semibold text-emerald-600 hover:underline">Forgot?</router-link>
        </div>
        <Password v-model="password" :feedback="false" toggleMask class="w-full" inputClass="w-full" placeholder="••••••••" />
      </div>
      <div class="flex items-center gap-2">
        <Checkbox v-model="remember" binary inputId="remember" />
        <label for="remember" class="select-none text-[12.5px]" style="color: var(--text-body)">Keep me signed in for 30 days</label>
      </div>
      <Button type="submit" label="Sign in" class="w-full" :loading="loading" />
    </form>

    <p class="mt-5 text-center text-[13px]" style="color: var(--text-muted)">
      Don’t have an account?
      <router-link to="/auth/register" class="font-semibold text-emerald-600 hover:underline">Create one</router-link>
    </p>

    <div class="mt-6 rounded-xl border p-3 text-[12px] leading-relaxed" :style="{ borderColor: 'var(--card-border)', color: 'var(--text-muted)' }">
      <span class="font-semibold" style="color: var(--text-body)">Demo credentials</span> — any email and password will sign you in.
    </div>
  </div>
</template>
