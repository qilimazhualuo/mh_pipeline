<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Checkbox from 'primevue/checkbox'
import Button from 'primevue/button'

const router = useRouter()
const form = ref({ name: '', email: '', password: '' })
const agreed = ref(false)
const loading = ref(false)

function submit() {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    router.push('/auth/verification')
  }, 600)
}
</script>

<template>
  <div>
    <h1 class="text-[26px] font-bold tracking-[-0.02em]" style="color: var(--text-strong)">Create your account</h1>
    <p class="mt-1 text-[13.5px]" style="color: var(--text-muted)">Start a 14-day trial. No card required.</p>

    <form class="mt-5 space-y-3" @submit.prevent="submit">
      <div>
        <label class="field-label">Full name</label>
        <InputText v-model="form.name" class="w-full" placeholder="Gene Russell" />
      </div>
      <div>
        <label class="field-label">Work email</label>
        <InputText v-model="form.email" type="email" class="w-full" placeholder="you@company.com" />
      </div>
      <div>
        <label class="field-label">Password</label>
        <Password v-model="form.password" toggleMask class="w-full" inputClass="w-full" placeholder="At least 8 characters" />
        <div class="mt-1.5 flex gap-1">
          <span v-for="i in 4" :key="i" class="h-1 flex-1 rounded-full" :class="form.password.length >= i * 2 ? 'bg-emerald-500' : 'bg-slate-200'" />
        </div>
        <p class="mt-1 text-[11.5px]" style="color: var(--text-muted)">Use 8+ characters with a number and a symbol.</p>
      </div>
      <div class="flex items-start gap-2 pt-1">
        <Checkbox v-model="agreed" binary inputId="terms" class="mt-0.5" />
        <label for="terms" class="text-[12px] leading-relaxed" style="color: var(--text-body)">
          I agree to the <a class="font-semibold text-emerald-600 hover:underline" href="#">Terms of Service</a> and
          <a class="font-semibold text-emerald-600 hover:underline" href="#">Privacy Policy</a>.
        </label>
      </div>
      <Button type="submit" label="Create account" class="w-full" :disabled="!agreed" :loading="loading" />
    </form>

    <p class="mt-5 text-center text-[13px]" style="color: var(--text-muted)">
      Already registered?
      <router-link to="/auth/login" class="font-semibold text-emerald-600 hover:underline">Sign in</router-link>
    </p>
  </div>
</template>
