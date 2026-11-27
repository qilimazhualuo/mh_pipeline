import { fetchMenu } from '@/api/modules/menu'
import { buildMenu, type MenuNode } from '@/layouts/menu'
import { localMenu } from '@/layouts/menu.data'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useMenuStore = defineStore('menu', () => {
  const nodes = ref<MenuNode[]>(localMenu)
  const groups = computed(() => buildMenu(nodes.value))

  async function load() {
    try {
      const data = await fetchMenu()
      if (Array.isArray(data) && data.length) nodes.value = data
    } catch {
      nodes.value = localMenu
    }
  }

  return { nodes, groups, load }
})
