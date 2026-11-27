/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE?: string
  readonly VITE_WS_BASE?: string
  readonly VITE_USE_MOCK?: string
}

interface Window {
  __POWERED_BY_WUJIE__?: boolean
  __WUJIE_MOUNT?: () => void
  __WUJIE_UNMOUNT?: () => void
  $wujie?: {
    props?: Record<string, unknown>
    bus?: {
      $on: (event: string, fn: (...args: unknown[]) => void) => void
      $off: (event: string, fn?: (...args: unknown[]) => void) => void
      $emit: (event: string, ...args: unknown[]) => void
    }
  }
}
