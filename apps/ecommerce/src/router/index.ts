import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router'

const childRoutes: RouteRecordRaw[] = [
      { path: '', redirect: 'overview' },
      { path: 'overview', name: 'ec-overview', component: () => import('@/views/ProductOverview.vue'), meta: { title: '商品概览' } },
      { path: 'products', name: 'ec-products', component: () => import('@/views/ProductList.vue'), meta: { title: '商品列表' } },
      { path: 'product/:id', name: 'ec-product', component: () => import('@/views/ProductDetail.vue'), meta: { title: '商品详情' } },
      { path: 'cart', name: 'ec-cart', component: () => import('@/views/ShoppingCart.vue'), meta: { title: '购物车' } },
      { path: 'checkout', name: 'ec-checkout', component: () => import('@/views/CheckoutPage.vue'), meta: { title: '结账' } },
      { path: 'orders', name: 'ec-orders', component: () => import('@/views/OrderHistory.vue'), meta: { title: '订单记录' } }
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
