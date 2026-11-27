<script setup lang="ts">
import BrandLogo from '@/components/common/BrandLogo.vue'
import { siteConfig } from '@/config/site'
import { useLayoutStore } from '@/stores/layout'

const layout = useLayoutStore()
</script>

<template>
  <div class="flex min-h-screen w-full" style="background: var(--app-bg)">
    <!-- Brand panel -->
    <aside class="relative hidden w-[46%] max-w-[620px] shrink-0 overflow-hidden bg-slate-900 lg:flex lg:flex-col">
      <div class="absolute inset-0 opacity-90" style="background: radial-gradient(120% 80% at 0% 0%, #0f766e 0%, #0f172a 58%, #020617 100%)" />
      <div class="absolute -right-24 top-24 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
      <div class="absolute -bottom-24 left-4 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl" />

      <div class="relative flex items-center gap-2.5 p-8">
        <BrandLogo :size="34" variant="light" />
        <span class="text-[16px] font-bold text-white">{{ siteConfig.name }}</span>
      </div>

      <div class="relative flex flex-1 flex-col justify-center px-12 pb-16">
        <p class="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-emerald-300">
          <i class="pi pi-sparkles text-[10px]" /> Enterprise ready
        </p>
        <h2 class="max-w-[420px] text-[31px] font-bold leading-[1.18] tracking-[-0.02em] text-white">
          One workspace for every<br />operational decision.
        </h2>
        <p class="mt-3 max-w-[380px] text-[14px] leading-relaxed text-slate-300/80">
          Dashboards, pipelines and customer records in a single, consistent interface — built on Vue 3 and PrimeVue.
        </p>

        <div class="mt-8 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm">
          <img src="https://i.pravatar.cc/80?img=32" class="h-9 w-9 rounded-full object-cover" alt="" />
          <div>
            <p class="text-[13px] leading-snug text-slate-200">
              “We replaced three internal tools in a quarter. The team actually enjoys using it.”
            </p>
            <p class="mt-1 text-[11.5px] text-slate-400">Amelia Hart · VP Operations, Northwind</p>
          </div>
        </div>

        <div class="mt-8 flex gap-6">
          <div><p class="text-[19px] font-bold text-white">12k+</p><p class="text-[11.5px] text-slate-400">Teams onboard</p></div>
          <div><p class="text-[19px] font-bold text-white">99.98%</p><p class="text-[11.5px] text-slate-400">Uptime SLA</p></div>
          <div><p class="text-[19px] font-bold text-white">SOC 2</p><p class="text-[11.5px] text-slate-400">Certified</p></div>
        </div>
      </div>

      <p class="relative px-8 pb-6 text-[11.5px] text-slate-500">{{ siteConfig.copyright }}</p>
    </aside>

    <!-- Form panel -->
    <main class="relative flex flex-1 flex-col">
      <div class="flex items-center justify-between p-5 lg:justify-end">
        <div class="flex items-center gap-2 lg:hidden">
          <BrandLogo :size="28" />
          <span class="text-[15px] font-bold" style="color: var(--text-strong)">{{ siteConfig.name }}</span>
        </div>
        <div class="flex items-center gap-1">
          <button class="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-slate-100" style="color: var(--text-muted)" @click="layout.toggleTheme()">
            <i :class="layout.dark ? 'pi pi-sun' : 'pi pi-moon'" class="text-[14px]" />
          </button>
          <router-link to="/pages/help" class="flex h-8 items-center gap-1.5 rounded-lg px-2 text-[12.5px] font-medium" style="color: var(--text-muted)">
            <i class="pi pi-question-circle text-[13px]" /> Need help?
          </router-link>
        </div>
      </div>

      <div class="flex flex-1 items-center justify-center px-4 pb-12">
        <div class="w-full max-w-[392px]">
          <router-view />
        </div>
      </div>
    </main>
  </div>
</template>
