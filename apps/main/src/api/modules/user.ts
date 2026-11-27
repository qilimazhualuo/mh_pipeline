import { http } from '@/api/http'

export interface UserRecord {
  id: string
  name: string
  parentId: string | null
  title?: string
}

export interface UserTreeNode extends UserRecord {
  children: UserTreeNode[]
}

export function fetchUsers() {
  return http.post<UserRecord[]>('/user/list', {})
}

export function toUserTree(list: UserRecord[]): UserTreeNode[] {
  const nodes = new Map<string, UserTreeNode>()
  for (const user of list) nodes.set(user.id, { ...user, children: [] })
  const roots: UserTreeNode[] = []
  for (const node of nodes.values()) {
    const parent = node.parentId ? nodes.get(node.parentId) : undefined
    if (parent) parent.children.push(node)
    else roots.push(node)
  }
  return roots
}

export function toNameMap(list: UserRecord[]): Record<string, string> {
  const map: Record<string, string> = {}
  for (const user of list) map[user.id] = user.name
  return map
}
