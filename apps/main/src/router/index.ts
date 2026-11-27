import { createRouter, createWebHashHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { siteConfig } from '@/config/site'
import { localMenu } from '@/layouts/menu.data'
import type { MenuNode } from '@/layouts/menu'
import AppLayout from '@/layouts/AppLayout.vue'
import AuthLayout from '@/layouts/AuthLayout.vue'

function findMenuTitle(path: string, nodes: MenuNode[] = localMenu): string | undefined {
  for (const node of nodes) {
    if (node.path === path) return node.name
    if (node.children?.length) {
      const hit = findMenuTitle(path, node.children)
      if (hit) return hit
    }
  }
  return undefined
}

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: AppLayout,
    children: [
      { path: '', redirect: '/dashboards/saas' },
      // 业务路径一律交给微前端子应用（须放在 children 最后）
      {
        path: ':pathMatch(.*)*',
        name: 'sub-app',
        component: () => import('@/views/SubApp.vue'),
        meta: { title: '子应用' }
      }
    ]
  },
  {
    path: '/auth',
    component: AuthLayout,
    children: [
      { path: '', redirect: '/auth/login' },
      { path: 'login', name: 'login', component: () => import('@/views/auth/LoginPage.vue'), meta: { title: '登录' } },
      { path: 'register', name: 'register', component: () => import('@/views/auth/RegisterPage.vue'), meta: { title: '注册' } },
      { path: 'forgot-password', name: 'forgot', component: () => import('@/views/auth/ForgotPasswordPage.vue'), meta: { title: '忘记密码' } },
      { path: 'reset-password', name: 'reset', component: () => import('@/views/auth/ResetPasswordPage.vue'), meta: { title: '重置密码' } },
      { path: 'verification', name: 'verification', component: () => import('@/views/auth/VerificationPage.vue'), meta: { title: '验证' } },
      { path: 'lock', name: 'lock', component: () => import('@/views/auth/LockScreenPage.vue'), meta: { title: '锁屏' } }
    ]
  },
  { path: '/landing', name: 'landing', component: () => import('@/views/LandingPage.vue'), meta: { title: '首页' } }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
})

router.afterEach((to) => {
  const menuTitle = findMenuTitle(to.path)
  if (menuTitle) to.meta.title = menuTitle
  const t = to.meta.title as string | undefined
  document.title = t || siteConfig.name
})

export default router
