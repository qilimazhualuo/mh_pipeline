/**
 * 同时启动 main + 全部微前端子应用。
 * 用法：yarn dev:apps
 */
import { spawn } from 'node:child_process'

const apps = [
  'main',
  'cms',
  'chat',
  'files',
  'mail',
  'tasklist',
  'calendar',
  'dashboards',
  'pages',
  'uikit',
  'ecommerce',
]

const children = []

const run = (packageName) => {
  const child = spawn('yarn', ['workspace', packageName, 'run', 'dev'], {
    stdio: 'inherit',
    shell: true,
    env: process.env,
  })
  child.on('exit', (code, signal) => {
    if (signal) {
      console.log(`[dev-all] ${packageName} 被信号终止: ${signal}`)
      return
    }
    if (code && code !== 0) {
      console.error(`[dev-all] ${packageName} 退出码 ${code}`)
    }
  })
  children.push(child)
}

console.log(`[dev-all] 启动 ${apps.length} 个应用: ${apps.join(', ')}`)
for (const name of apps) run(name)

const shutdown = () => {
  for (const child of children) {
    if (!child.killed) child.kill()
  }
  process.exit(0)
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
