import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const packageDir = dirname(fileURLToPath(import.meta.url))
const binaryName = process.platform === 'win32' ? 'dev-panel.exe' : 'dev-panel'
const binaryPath = resolve(packageDir, 'target/release', binaryName)
const forwardArgs = process.argv.slice(2)

if (existsSync(binaryPath)) {
    const result = spawnSync(binaryPath, forwardArgs, {
        cwd: packageDir,
        stdio: 'inherit',
        windowsHide: false,
    })
    process.exit(result.status ?? 1)
}

console.error(`[dev-panel] 缺少 ${binaryPath}，改走 cargo build --release`)
const buildResult = spawnSync('cargo', ['build', '--release'], {
    cwd: packageDir,
    stdio: 'inherit',
    shell: process.platform === 'win32',
    windowsHide: true,
})
if (buildResult.status !== 0) {
    process.exit(buildResult.status ?? 1)
}
if (!existsSync(binaryPath)) {
    console.error(`[dev-panel] 构建后仍找不到 ${binaryPath}`)
    process.exit(1)
}
const runResult = spawnSync(binaryPath, forwardArgs, {
    cwd: packageDir,
    stdio: 'inherit',
    windowsHide: false,
})
process.exit(runResult.status ?? 1)
