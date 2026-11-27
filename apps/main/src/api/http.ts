import { mockResolve } from '@/api/mock'

export class HttpError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'HttpError'
    this.status = status
  }
}

export interface RequestOptions {
  params?: Record<string, string | number | boolean | null | undefined>
  headers?: Record<string, string>
  signal?: AbortSignal
}

function mockEnabled() {
  const flag = import.meta.env.VITE_USE_MOCK
  if (flag === 'true') return true
  if (flag === 'false') return false
  return import.meta.env.DEV
}

function apiBase() {
  return (import.meta.env.VITE_API_BASE || '/api').replace(/\/$/, '')
}

function buildUrl(url: string, params?: RequestOptions['params']) {
  const full = /^https?:\/\//.test(url) ? url : `${apiBase()}${url.startsWith('/') ? url : `/${url}`}`
  if (!params) return full
  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue
    search.set(key, String(value))
  }
  const query = search.toString()
  return query ? `${full}${full.includes('?') ? '&' : '?'}${query}` : full
}

function unwrap<T>(payload: unknown): T {
  if (payload && typeof payload === 'object' && 'code' in payload && 'data' in payload) {
    const body = payload as { code: number; data: T; message?: string }
    if (body.code !== 0 && body.code !== 200) throw new HttpError(body.code, body.message || '请求失败')
    return body.data
  }
  return payload as T
}

async function request<T>(method: string, url: string, data?: unknown, options?: RequestOptions): Promise<T> {
  if (mockEnabled()) {
    const mocked = mockResolve(method, url, data)
    if (mocked.hit) return unwrap<T>(mocked.data)
  }

  const response = await fetch(buildUrl(url, options?.params), {
    method,
    headers: {
      Accept: 'application/json',
      ...(data === undefined ? {} : { 'Content-Type': 'application/json' }),
      ...options?.headers
    },
    body: data === undefined ? undefined : JSON.stringify(data),
    signal: options?.signal
  })

  if (response.status === 204) return undefined as T
  const text = await response.text()
  let payload: unknown
  if (text) {
    try {
      payload = JSON.parse(text)
    } catch {
      payload = text
    }
  }
  if (!response.ok) {
    const message =
      payload && typeof payload === 'object' && 'message' in payload
        ? String((payload as { message: unknown }).message)
        : response.statusText
    throw new HttpError(response.status, message || '请求失败')
  }
  return unwrap<T>(payload)
}

/**
 * 五个请求方法。batch 语义上是批量提交，传输上走 POST，地址由调用方传入。
 * 开发环境默认走 mock；设置 VITE_USE_MOCK=false 后请求真实后台。
 * 若响应是 { code, data, message }，只把 data 交回调用方。
 */
export const http = {
  get<T>(url: string, options?: RequestOptions) {
    return request<T>('GET', url, undefined, options)
  },
  post<T>(url: string, data?: unknown, options?: RequestOptions) {
    return request<T>('POST', url, data, options)
  },
  put<T>(url: string, data?: unknown, options?: RequestOptions) {
    return request<T>('PUT', url, data, options)
  },
  delete<T>(url: string, data?: unknown, options?: RequestOptions) {
    return request<T>('DELETE', url, data, options)
  },
  batch<T>(url: string, data?: unknown, options?: RequestOptions) {
    return request<T>('POST', url, data, options)
  }
}
