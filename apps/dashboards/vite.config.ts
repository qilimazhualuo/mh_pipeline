import { dirname } from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { appBase } from 'vite-plugin-app-base'

const appRoot = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [
    appBase({
      appRoot,
      devBase: '/dashboards/'
    }),
    vue()
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      shared: fileURLToPath(new URL('../../packages/shared/src', import.meta.url))
    }
  },
  optimizeDeps: {
    include: ['vite-plugin-app-base']
  },
  server: {
    port: 3007,
    strictPort: true,
    host: true,
    cors: true,
    headers: { 'Access-Control-Allow-Origin': '*' },
    fs: { allow: [fileURLToPath(new URL('../..', import.meta.url))] }
  }
})
