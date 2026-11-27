export interface MenuNode {
  id: string
  name: string
  icon?: string
  path?: string
  badge?: string
  children?: MenuNode[]
}

export interface MenuItem {
  label: string
  icon?: string
  to?: string
  badge?: string
}

export interface MenuGroup {
  key: string
  label: string
  icon: string
  items: MenuItem[]
}

function leaves(node: MenuNode): MenuNode[] {
  if (!node.children?.length) return node.path ? [node] : []
  return node.children.flatMap(leaves)
}

/** 把接口返回的菜单树变成侧栏分组。多级子节点会摊平到所属分组里。 */
export function buildMenu(nodes: MenuNode[]): MenuGroup[] {
  return nodes.flatMap((node) => {
    const items = node.children?.length ? leaves(node) : node.path ? [node] : []
    if (!items.length) return []
    return [
      {
        key: node.id,
        label: node.name,
        icon: node.icon || 'pi pi-circle',
        items: items.map((item) => ({
          label: item.name,
          icon: item.icon,
          to: item.path,
          badge: item.badge
        }))
      }
    ]
  })
}

export function findGroupByPath(groups: MenuGroup[], path: string): MenuGroup | undefined {
  return groups.find((group) => group.items.some((item) => item.to && (path === item.to || path.startsWith(`${item.to}/`))))
}
