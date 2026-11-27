import type { Plugin } from 'vite'

export interface AppBaseOptions {
  appRoot: string
  /** 开发态 base，默认 `/` */
  devBase?: string
  /** 宿主应用 package name，默认读插件 .env 的 HOST_APP_NAME */
  hostAppName?: string
  envFile?: string
}

export function appBase(options: AppBaseOptions): Plugin
export function loadAppBaseEnv(envFilePath?: string): { hostAppName: string }
export function resolveAppBase(options: {
  appRoot: string
  command: 'build' | 'serve'
  devBase?: string
  hostAppName?: string
}): string
export function readAppNameFromRoot(appRoot: string): string
