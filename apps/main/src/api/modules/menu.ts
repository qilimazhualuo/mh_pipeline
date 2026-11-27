import { http } from '@/api/http'
import type { MenuNode } from '@/layouts/menu'

export function fetchMenu() {
  return http.post<MenuNode[]>('/menu/list', {})
}
