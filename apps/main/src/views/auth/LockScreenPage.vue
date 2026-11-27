<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Password from 'primevue/password'
import Button from 'primevue/button'

const router = useRouter()
const password = ref('')
const loading = ref(false)

function unlock() {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    router.push('/dashboards/saas')
  }, 500)
}
</script>

<template>
  <div class="text-center">
    <div class="relative mx-auto mb-4 h-[76px] w-[76px]">
      <img src="https://i.pravatar.cc/160?img=12" class="h-full w-full rounded-full object-cover ring-4 ring-white" alt="" />
      <span class="absolute bottom-0 right-0 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white ring-2 ring-white">
        <i class="pi pi-lock text-[10px]" />
      </span>
    </div>
    <h1 class="text-[23px] font-bold tracking-[-0.02em]" style="color: var(--text-strong)">Gene Russell</h1>
    <p class="mt-1 text-[13.5px]" style="color: var(--text-muted)">Session locked. Enter your password to resume.</p>

    <form class="mt-5 space-y-3 text-left" @submit.prevent="unlock">
      <Password v-model="password" :feedback="false" toggleMask class="w-full" inputClass="w-full" placeholder="Password" />
      <Button type="submit" label="Unlock session" class="w-full" :loading="loading" />
    </form>

    <button class="mt-4 text-[12.5px] font-semibold text-emerald-600 hover:underline" @click="router.push('/auth/login')">
      Sign in with a different account
    </button>

    <p class="mt-6 text-[11.5px]" style="color: var(--text-muted)">Locked at 09:42 · auto-lock after 15 minutes idle</p>
  </div>
</template>
