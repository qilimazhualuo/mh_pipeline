import { createApp, type App as VueApp } from 'vue'
import { createPinia } from 'pinia'
import PrimeVue from 'primevue/config'
import ToastService from 'primevue/toastservice'
import ConfirmationService from 'primevue/confirmationservice'
import Ripple from 'primevue/ripple'
import 'primeicons/primeicons.css'
import 'shared/styles/main.css'
import 'shared/styles/micro-embed.css'
import { MhPipelinePreset } from 'shared/theme/preset'
import { setupMicroEmbed } from 'shared/micro/embed'
import App from './App.vue'

let appInstance: VueApp | null = null
let disposeEmbed: (() => void) | undefined

const mountApp = () => {
  appInstance = createApp(App)
  appInstance.use(createPinia())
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
  disposeEmbed = setupMicroEmbed('tasklist')
}

const unmountApp = () => {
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

