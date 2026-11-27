<script setup lang="ts">
import BrandLogo from '@/components/common/BrandLogo.vue'
import { siteConfig } from '@/config/site'
import { useLayoutStore } from '@/stores/layout'

const layout = useLayoutStore()

const features = [
  { icon: 'pi pi-chart-bar', t: 'Dashboards that scale', d: 'Sixty-plus widgets tuned for dense operational data, not demos.' },
  { icon: 'pi pi-table', t: 'Tables that behave', d: 'Stable sorting, server pagination and empty states designed up front.' },
  { icon: 'pi pi-moon', t: 'Dark mode by default', d: 'Every token resolves in both themes — no second stylesheet.' },
  { icon: 'pi pi-code', t: 'Typed end to end', d: 'Vue 3, TypeScript, PrimeVue 4 and Tailwind, with aliases already wired.' },
  { icon: 'pi pi-mobile', t: 'Responsive shell', d: 'Collapsible rail, tabbed navigation and graceful breakpoints.' },
  { icon: 'pi pi-shield', t: 'Auth screens included', d: 'Six production-shaped flows, from lock screen to verification.' }
]

const tiers = [
  { n: 'Starter', p: '$0', d: 'For evaluation', f: ['1 workspace', '3 projects', 'Community support'], cta: 'Start free', hot: false },
  { n: 'Business', p: '$49', d: 'per seat / month', f: ['Unlimited projects', 'SSO and audit log', 'Priority support'], cta: 'Choose Business', hot: true },
  { n: 'Enterprise', p: 'Custom', d: 'annual contract', f: ['Dedicated region', 'Custom SLA', 'Solution architect'], cta: 'Talk to sales', hot: false }
]
</script>

<template>
  <div class="min-h-screen" style="background: var(--card-bg)">
    <header class="sticky top-0 z-30 border-b backdrop-blur" :style="{ borderColor: 'var(--divider)', background: 'color-mix(in srgb, var(--card-bg) 88%, transparent)' }">
      <div class="mx-auto flex h-[62px] max-w-[1180px] items-center gap-3 px-5">
        <BrandLogo :size="30" />
        <span class="text-[15px] font-bold" style="color: var(--text-strong)">{{ siteConfig.name }}</span>
        <nav class="ml-6 hidden items-center gap-5 text-[13.5px] md:flex" style="color: var(--text-body)">
          <a href="#features" class="hover:text-emerald-600">Features</a>
          <a href="#pricing" class="hover:text-emerald-600">Pricing</a>
          <router-link to="/pages/about" class="hover:text-emerald-600">Company</router-link>
          <router-link to="/pages/help" class="hover:text-emerald-600">Docs</router-link>
        </nav>
        <div class="ml-auto flex items-center gap-2">
          <button class="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-slate-100" style="color: var(--text-muted)" @click="layout.toggleTheme()">
            <i :class="layout.dark ? 'pi pi-sun' : 'pi pi-moon'" class="text-[14px]" />
          </button>
          <router-link to="/auth/login" class="text-[13.5px] font-medium" style="color: var(--text-body)">Sign in</router-link>
          <router-link to="/dashboards/saas" class="btn-brand h-8 px-3 text-[13px]">Open demo <i class="pi pi-arrow-right text-[10px]" /></router-link>
        </div>
      </div>
    </header>

    <!-- Hero -->
    <section class="relative overflow-hidden">
      <div class="absolute inset-0 opacity-[0.5]" style="background: radial-gradient(70% 50% at 50% 0%, #d1fae8 0%, transparent 70%)" />
      <div class="relative mx-auto max-w-[1180px] px-5 pb-10 pt-16 text-center">
        <p class="mx-auto inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11.5px] font-semibold text-emerald-700" :style="{ borderColor: '#a7f3d5' }">
          <i class="pi pi-sparkles text-[10px]" /> {{ siteConfig.name }} 1.0 — Vue 3 + PrimeVue 4
        </p>
        <h1 class="mx-auto mt-4 max-w-[760px] text-[43px] font-bold leading-[1.12] tracking-[-0.03em]" style="color: #0f172a">
          The admin console your<br class="hidden sm:block" /> operations team deserves
        </h1>
        <p class="mx-auto mt-3 max-w-[520px] text-[15px] leading-relaxed" style="color: #52606f">
          Dashboards, tables, auth flows and a component library — assembled into one coherent shell you can extend, not fight.
        </p>
        <div class="mt-5 flex flex-wrap justify-center gap-2">
          <router-link to="/dashboards/saas" class="btn-brand h-10 px-5 text-[14px]">Explore the demo <i class="pi pi-arrow-right text-[11px]" /></router-link>
          <router-link to="/auth/register" class="btn-ghost h-10 px-5 text-[14px]">Create an account</router-link>
        </div>
        <p class="mt-2 text-[11.5px]" style="color: #7c8798">No credit card · 42 prebuilt pages · MIT-friendly structure</p>

        <div class="mx-auto mt-8 max-w-[980px] overflow-hidden rounded-2xl border bg-white shadow-pop" style="border-color: #e6ebf2">
          <div class="flex items-center gap-1.5 border-b px-3 py-2" style="border-color: #eef2f6; background: #f8fafc">
            <span class="h-2 w-2 rounded-full bg-rose-400" /><span class="h-2 w-2 rounded-full bg-amber-400" /><span class="h-2 w-2 rounded-full bg-emerald-400" />
            <span class="ml-2 rounded bg-white px-2 py-0.5 text-[10.5px] text-slate-400">mh.local/dashboards/saas</span>
          </div>
          <div class="grid grid-cols-[132px_1fr]">
            <div class="border-r p-2" style="border-color: #eef2f6; background: #fbfcfd">
              <div v-for="i in 7" :key="i" class="mb-1 flex items-center gap-1.5 rounded px-1.5 py-1">
                <span class="h-2 w-2 rounded-sm" :style="{ background: i === 1 ? '#10b981' : '#dbe3ec' }" />
                <span class="h-1.5 rounded" :style="{ width: 50 + (i % 3) * 14 + 'px', background: i === 1 ? '#d1fae8' : '#eef2f7' }" />
              </div>
            </div>
            <div class="p-3">
              <div class="mb-2 grid grid-cols-4 gap-2">
                <div v-for="i in 4" :key="i" class="rounded-lg border p-1.5" style="border-color: #eef2f6">
                  <div class="h-1.5 w-8 rounded bg-slate-100" />
                  <div class="mt-1 h-2.5 w-10 rounded" :style="{ background: ['#bae6fd', '#fde68a', '#a7f3d0', '#ddd6fe'][i - 1] }" />
                </div>
              </div>
              <div class="grid grid-cols-[2fr_1fr] gap-2">
                <div class="flex h-[120px] items-end gap-1.5 rounded-lg border p-2" style="border-color: #eef2f6">
                  <div v-for="(h, i) in [40, 62, 48, 76, 58, 84, 70]" :key="i" class="flex-1 rounded-sm" :style="{ height: h + '%', background: i === 5 ? '#10b981' : '#e2e8f0' }" />
                </div>
                <div class="space-y-1.5 rounded-lg border p-2" style="border-color: #eef2f6">
                  <div v-for="i in 4" :key="i" class="flex items-center gap-1.5">
                    <span class="h-3 w-3 rounded-full bg-slate-100" />
                    <span class="h-1.5 flex-1 rounded bg-slate-100" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Logos -->
    <section class="border-y py-5" :style="{ borderColor: 'var(--divider)', background: 'var(--app-bg)' }">
      <div class="mx-auto flex max-w-[980px] flex-wrap items-center justify-center gap-x-10 gap-y-3 px-5 opacity-60">
        <span v-for="l in ['NORTHWIND', 'INITECH', 'GLOBEX', 'ACME', 'UMBRELLA']" :key="l" class="text-[13px] font-bold tracking-[0.18em]" style="color: var(--text-body)">{{ l }}</span>
      </div>
    </section>

    <!-- Features -->
    <section id="features" class="mx-auto max-w-[1180px] px-5 py-14">
      <div class="mx-auto max-w-[520px] text-center">
        <h2 class="text-[27px] font-bold tracking-[-0.02em]" style="color: var(--text-strong)">Everything is already wired</h2>
        <p class="mt-2 text-[14px] leading-relaxed" style="color: var(--text-muted)">Router, theme preset, layout shell and charts are configured. Start with a page, not with plumbing.</p>
      </div>
      <div class="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="f in features" :key="f.t" class="app-card p-5">
          <span class="flex h-9 w-9 items-center justify-center rounded-[10px] bg-emerald-50 text-emerald-600"><i :class="f.icon" class="text-[15px]" /></span>
          <p class="mt-3 text-[14px] font-semibold" style="color: var(--text-strong)">{{ f.t }}</p>
          <p class="mt-1 text-[12.5px] leading-relaxed" style="color: var(--text-muted)">{{ f.d }}</p>
        </div>
      </div>
    </section>

    <!-- Pricing -->
    <section id="pricing" class="border-y py-14" :style="{ borderColor: 'var(--divider)', background: 'var(--app-bg)' }">
      <div class="mx-auto max-w-[1180px] px-5">
        <div class="mx-auto max-w-[480px] text-center">
          <h2 class="text-[27px] font-bold tracking-[-0.02em]" style="color: var(--text-strong)">Straightforward pricing</h2>
          <p class="mt-2 text-[14px]" style="color: var(--text-muted)">Per seat, billed monthly. Cancel at any time.</p>
        </div>
        <div class="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
          <div v-for="t in tiers" :key="t.n" class="app-card relative p-5" :class="t.hot ? 'ring-2 ring-emerald-500' : ''">
            <span v-if="t.hot" class="absolute right-4 top-4 rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-bold text-white">POPULAR</span>
            <p class="text-[13px] font-semibold uppercase tracking-wide" style="color: var(--text-muted)">{{ t.n }}</p>
            <p class="mt-1 text-[29px] font-bold" style="color: var(--text-strong)">{{ t.p }}</p>
            <p class="text-[11.5px]" style="color: var(--text-muted)">{{ t.d }}</p>
            <ul class="mt-4 space-y-1.5">
              <li v-for="f in t.f" :key="f" class="flex items-center gap-1.5 text-[12.5px]" style="color: var(--text-body)">
                <i class="pi pi-check text-[10px] text-emerald-600" />{{ f }}
              </li>
            </ul>
            <router-link to="/auth/register" class="mt-4 block">
              <button class="h-9 w-full rounded-[10px] text-[13px] font-semibold" :class="t.hot ? 'bg-emerald-500 text-white' : 'border'" :style="t.hot ? {} : { borderColor: 'var(--card-border)', color: 'var(--text-body)' }">{{ t.cta }}</button>
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="mx-auto max-w-[1180px] px-5 py-14">
      <div class="relative overflow-hidden rounded-2xl bg-slate-900 p-10 text-center">
        <div class="absolute inset-0" style="background: radial-gradient(60% 90% at 50% 0%, #0f766e 0%, transparent 70%)" />
        <div class="relative">
          <h2 class="text-[25px] font-bold tracking-[-0.02em] text-white">Ship the console, not the boilerplate</h2>
          <p class="mx-auto mt-2 max-w-[440px] text-[13.5px] text-slate-300/80">Clone the template, keep the parts you need, delete the rest. Every page is a single file.</p>
          <div class="mt-4 flex flex-wrap justify-center gap-2">
            <router-link to="/dashboards/saas" class="rounded-[10px] bg-white px-4 py-2 text-[13.5px] font-semibold text-slate-900">Open the dashboard</router-link>
            <router-link to="/auth/login" class="rounded-[10px] border border-white/25 px-4 py-2 text-[13.5px] font-semibold text-white">Sign in</router-link>
          </div>
        </div>
      </div>
    </section>

    <footer class="border-t py-6" :style="{ borderColor: 'var(--divider)' }">
      <div class="mx-auto flex max-w-[1180px] flex-wrap items-center gap-3 px-5 text-[12px]" style="color: var(--text-muted)">
        <BrandLogo :size="22" />
        <span class="font-semibold" style="color: var(--text-body)">{{ siteConfig.name }}</span>
        <span>{{ siteConfig.copyright }}</span>
        <div class="ml-auto flex gap-4">
          <router-link to="/pages/about" class="hover:text-emerald-600">About</router-link>
          <router-link to="/pages/contact" class="hover:text-emerald-600">Contact</router-link>
          <router-link to="/pages/help" class="hover:text-emerald-600">Help</router-link>
        </div>
      </div>
    </footer>
  </div>
</template>
