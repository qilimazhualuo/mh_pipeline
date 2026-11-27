import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router'

const childRoutes: RouteRecordRaw[] = [
      { path: '', redirect: 'form-layout' },
      { path: 'form-layout', name: 'form-layout', component: () => import('@/views/FormLayout.vue'), meta: { title: '表单布局' } },
      { path: 'input', name: 'input', component: () => import('@/views/InputDemo.vue'), meta: { title: '输入' } },
      { path: 'button', name: 'button', component: () => import('@/views/ButtonDemo.vue'), meta: { title: '按钮' } },
      { path: 'table', name: 'table', component: () => import('@/views/TableDemo.vue'), meta: { title: '表格' } },
      { path: 'list', name: 'list', component: () => import('@/views/ListDemo.vue'), meta: { title: '列表' } },
      { path: 'tree', name: 'tree', component: () => import('@/views/TreeDemo.vue'), meta: { title: '树' } },
      { path: 'panel', name: 'panel', component: () => import('@/views/PanelDemo.vue'), meta: { title: '面板' } },
      { path: 'overlay', name: 'overlay', component: () => import('@/views/OverlayDemo.vue'), meta: { title: '浮层' } },
      { path: 'media', name: 'media', component: () => import('@/views/MediaDemo.vue'), meta: { title: '媒体' } },
      { path: 'menu', name: 'menu-demo', component: () => import('@/views/MenuDemo.vue'), meta: { title: '菜单' } },
      { path: 'message', name: 'message', component: () => import('@/views/MessageDemo.vue'), meta: { title: '消息' } },
      { path: 'file', name: 'file', component: () => import('@/views/FileDemo.vue'), meta: { title: '文件上传' } },
      { path: 'chart', name: 'chart', component: () => import('@/views/ChartDemo.vue'), meta: { title: '图表' } },
      { path: 'timeline', name: 'timeline', component: () => import('@/views/TimelineDemo.vue'), meta: { title: '时间线' } },
      { path: 'misc', name: 'misc', component: () => import('@/views/MiscDemo.vue'), meta: { title: '其他' } }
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
