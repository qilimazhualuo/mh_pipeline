import { dirname } from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { appBase } from 'vite-plugin-app-base'
import { sharedChunks } from 'vite-plugin-shared-chunks'

const appRoot = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [
    appBase({
      appRoot,
      devBase: '/'
    }),
    vue(),
    sharedChunks()
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      shared: fileURLToPath(new URL('../../packages/shared/src', import.meta.url))
    }
  },
  optimizeDeps: {
    include: ['vite-plugin-app-base', 'vite-plugin-shared-chunks']
  },
  server: {
    port: 3000,
    strictPort: true,
    host: true,
    fs: {
      allow: [fileURLToPath(new URL('../..', import.meta.url))]
    },
    proxy: {
      // 子应用静态资源：前缀 = package name，指向各子应用 vite 端口
      '/cms': { target: 'http://127.0.0.1:3001', changeOrigin: true, ws: true },
      '/chat': { target: 'http://127.0.0.1:3002', changeOrigin: true, ws: true },
      '/files': { target: 'http://127.0.0.1:3003', changeOrigin: true, ws: true },
      '/mail': { target: 'http://127.0.0.1:3004', changeOrigin: true, ws: true },
      '/tasklist': { target: 'http://127.0.0.1:3005', changeOrigin: true, ws: true },
      '/calendar': { target: 'http://127.0.0.1:3006', changeOrigin: true, ws: true },
      '/dashboards': { target: 'http://127.0.0.1:3007', changeOrigin: true, ws: true },
      '/pages': { target: 'http://127.0.0.1:3008', changeOrigin: true, ws: true },
      '/uikit': { target: 'http://127.0.0.1:3009', changeOrigin: true, ws: true },
      '/ecommerce': { target: 'http://127.0.0.1:3010', changeOrigin: true, ws: true }
    }
  },
  build: {
    chunkSizeWarningLimit: 1200
  }
})
