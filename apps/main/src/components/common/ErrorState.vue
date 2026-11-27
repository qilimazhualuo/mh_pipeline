<script setup lang="ts">
defineProps<{ code: string; title: string; description: string; icon?: string }>()
</script>

<template>
  <div class="flex min-h-[62vh] flex-col items-center justify-center px-4 text-center">
    <div class="relative mb-5">
      <p class="select-none text-[93px] font-bold leading-none tracking-[-0.04em] text-slate-100">{{ code }}</p>
      <span class="absolute inset-0 flex items-center justify-center">
        <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-card ring-1 ring-slate-100">
          <i :class="icon || 'pi pi-exclamation-triangle'" class="text-[20px] text-emerald-500" />
        </span>
      </span>
    </div>
    <h1 class="text-[22px] font-bold tracking-[-0.02em]" style="color: var(--text-strong)">{{ title }}</h1>
    <p class="mt-1.5 max-w-[420px] text-[13.5px] leading-relaxed" style="color: var(--text-muted)">{{ description }}</p>
    <div class="mt-5 flex flex-wrap justify-center gap-2">
      <router-link to="/dashboards/saas" class="btn-brand h-9 text-[13.5px]"><i class="pi pi-home text-[12px]" /> Back to dashboard</router-link>
      <button class="btn-ghost h-9 text-[13.5px]" @click="$router.back()"><i class="pi pi-arrow-left text-[12px]" /> Go back</button>
    </div>
    <p class="mt-5 text-[11.5px]" style="color: var(--text-muted)">
      Need a hand? <router-link to="/pages/contact" class="font-semibold text-emerald-600 hover:underline">Contact support</router-link>
    </p>
  </div>
</template>
