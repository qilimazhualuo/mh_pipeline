import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router'

const childRoutes: RouteRecordRaw[] = [
      { path: '', redirect: 'profile' },
      { path: 'profile', name: 'profile', component: () => import('@/views/ProfilePage.vue'), meta: { title: '个人资料' } },
      { path: 'invoice', name: 'invoice', component: () => import('@/views/InvoicePage.vue'), meta: { title: '发票' } },
      { path: 'help', name: 'help', component: () => import('@/views/HelpPage.vue'), meta: { title: '帮助中心' } },
      { path: 'faq', name: 'faq', component: () => import('@/views/FaqPage.vue'), meta: { title: '常见问题' } },
      { path: 'about', name: 'about', component: () => import('@/views/AboutPage.vue'), meta: { title: '关于我们' } },
      { path: 'contact', name: 'contact', component: () => import('@/views/ContactPage.vue'), meta: { title: '联系我们' } },
      { path: 'empty', name: 'empty', component: () => import('@/views/EmptyPage.vue'), meta: { title: '空状态' } },
      { path: 'error', name: 'error', component: () => import('@/views/ErrorPage.vue'), meta: { title: '错误' } },
      { path: 'access-denied', name: 'access-denied', component: () => import('@/views/AccessDeniedPage.vue'), meta: { title: '拒绝访问' } },
      { path: 'not-found', name: 'not-found-page', component: () => import('@/views/NotFoundPage.vue'), meta: { title: '未找到' } }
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
