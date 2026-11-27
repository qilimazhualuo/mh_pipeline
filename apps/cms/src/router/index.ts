import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router'

const childRoutes: RouteRecordRaw[] = [
      { path: '', name: 'cms', component: () => import('@/views/CmsList.vue'), meta: { title: '内容列表' } },
      { path: 'detail', name: 'cms-detail', component: () => import('@/views/CmsDetail.vue'), meta: { title: '内容详情' } },
      { path: 'edit', name: 'cms-edit', component: () => import('@/views/CmsEdit.vue'), meta: { title: '内容编辑' } }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      component: () => import('@/AppShell.vue'),
      children: childRoutes
    }
  ]
})

export default router
