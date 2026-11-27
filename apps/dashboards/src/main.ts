import { createApp, type App as VueApp } from 'vue'
import { createPinia } from 'pinia'
import PrimeVue from 'primevue/config'
import ToastService from 'primevue/toastservice'
import ConfirmationService from 'primevue/confirmationservice'
import Ripple from 'primevue/ripple'
import 'primeicons/primeicons.css'
import 'shared/styles/main.css'
import 'shared/styles/micro-embed.css'
import 'shared/charts'
import { MhPipelinePreset } from 'shared/theme/preset'
import { setupMicroEmbed } from 'shared/micro/embed'
import App from './App.vue'
import router from './router'

let appInstance: VueApp | null = null
let disposeEmbed: (() => void) | undefined

const mountApp = () => {
  appInstance = createApp(App)
  appInstance.use(createPinia())
  appInstance.use(router)
  appInstance.use(PrimeVue, {
    ripple: true,
    theme: {
      preset: MhPipelinePreset,
      options: {
        darkModeSelector: '.dark',
        cssLayer: {
          name: 'primevue',
          order: 'tailwind-base, primevue, tailwind-utilities'
        }
      }
    }
  })
  appInstance.use(ToastService)
  appInstance.use(ConfirmationService)
  appInstance.directive('ripple', Ripple)
  appInstance.mount('#app')
  disposeEmbed = setupMicroEmbed('dashboards')

  const initialPath = window.$wujie?.props?.initialPath
  if (typeof initialPath === 'string' && initialPath) {
    router.push(initialPath)
  }

  window.$wujie?.bus?.$on('dashboards-route-change', (path: unknown) => {
    if (typeof path === 'string') router.push(path)
  })
}

const unmountApp = () => {
  window.$wujie?.bus?.$off('dashboards-route-change')
  disposeEmbed?.()
  disposeEmbed = undefined
  appInstance?.unmount()
  appInstance = null
}

if (window.__POWERED_BY_WUJIE__) {
  window.__WUJIE_MOUNT = mountApp
  window.__WUJIE_UNMOUNT = unmountApp
} else {
  mountApp()
}

