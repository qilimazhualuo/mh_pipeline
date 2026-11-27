import { fetchUsers, toNameMap, toUserTree, type UserRecord } from '@/api/modules/user'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const list = ref<UserRecord[]>([])
  const error = ref('')
  const tree = computed(() => toUserTree(list.value))
  const nameById = computed(() => toNameMap(list.value))

  function nameOf(id: string) {
    return nameById.value[id] ?? ''
  }

  async function load() {
    error.value = ''
    try {
      list.value = await fetchUsers()
    } catch (err) {
      error.value = err instanceof Error ? err.message : '用户加载失败'
    }
  }

  return { list, tree, nameById, error, nameOf, load }
})
