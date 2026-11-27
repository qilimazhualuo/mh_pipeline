import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router'

const childRoutes: RouteRecordRaw[] = [
      { path: '', redirect: 'saas' },
      { path: 'saas', name: 'saas', component: () => import('@/views/saas/SaasDashboard.vue'), meta: { title: 'SaaS 看板' } },
      { path: 'sales', name: 'sales', component: () => import('@/views/sales/SalesDashboard.vue'), meta: { title: '销售看板' } },
      { path: 'analytics', name: 'analytics', component: () => import('@/views/analytics/AnalyticsDashboard.vue'), meta: { title: '分析' } }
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
