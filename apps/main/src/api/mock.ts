import { localMenu } from '@/layouts/menu.data'

type MockHandler = (data: unknown) => unknown

const routes: { method: string; url: string; handle: MockHandler }[] = []

export function registerMock(method: string, url: string, handle: MockHandler) {
  routes.push({ method: method.toUpperCase(), url, handle })
}

function pathOf(url: string) {
  const raw = url.split('?')[0]
  if (!raw.startsWith('http')) return raw.replace(/\/$/, '') || '/'
  try {
    return new URL(raw).pathname.replace(/\/$/, '') || '/'
  } catch {
    return raw
  }
}

export function mockResolve(method: string, url: string, data: unknown): { hit: boolean; data?: unknown } {
  const path = pathOf(url)
  const found = routes.find((route) => route.method === method.toUpperCase() && route.url === path)
  if (!found) return { hit: false }
  return { hit: true, data: found.handle(data) }
}

registerMock('POST', '/menu/list', () => structuredClone(localMenu))

registerMock('POST', '/user/list', () => [
  { id: 'u1', name: '林知夏', parentId: null, title: '负责人' },
  { id: 'u2', name: '周启明', parentId: 'u1', title: '销售' },
  { id: 'u3', name: '陈予安', parentId: 'u1', title: '产品' },
  { id: 'u4', name: '苏晚', parentId: 'u2', title: '销售' }
])
