import type { MenuNode } from '@/layouts/menu'

/** 本地菜单：path 首段 = 微前端子应用 package name（与 monoRepo 一致） */
export const localMenu: MenuNode[] = [
  {
    id: 'dashboards',
    name: '仪表盘',
    icon: 'pi pi-home',
    children: [
      { id: 'saas', name: 'SaaS 看板', icon: 'pi pi-chart-bar', path: '/dashboards/saas' },
      { id: 'sales', name: '销售看板', icon: 'pi pi-chart-line', path: '/dashboards/sales' },
      { id: 'analytics', name: '分析', icon: 'pi pi-chart-pie', path: '/dashboards/analytics' }
    ]
  },
  {
    id: 'apps',
    name: '应用',
    icon: 'pi pi-th-large',
    children: [
      { id: 'cms', name: '内容列表', icon: 'pi pi-list', path: '/cms' },
      { id: 'cms-detail', name: '内容详情', icon: 'pi pi-file', path: '/cms/detail' },
      { id: 'cms-edit', name: '内容编辑', icon: 'pi pi-pencil', path: '/cms/edit' },
      { id: 'chat', name: '聊天', icon: 'pi pi-comments', path: '/chat' },
      { id: 'files', name: '文件', icon: 'pi pi-folder', path: '/files' },
      { id: 'mail', name: '邮件', icon: 'pi pi-envelope', path: '/mail', badge: '4' },
      { id: 'tasks', name: '任务', icon: 'pi pi-check-square', path: '/tasklist' },
      { id: 'calendar', name: '日历', icon: 'pi pi-calendar', path: '/calendar' }
    ]
  },
  {
    id: 'pages',
    name: '页面',
    icon: 'pi pi-star',
    children: [
      { id: 'profile', name: '个人资料', icon: 'pi pi-user', path: '/pages/profile' },
      { id: 'invoice', name: '发票', icon: 'pi pi-file-edit', path: '/pages/invoice' },
      { id: 'help', name: '帮助中心', icon: 'pi pi-question-circle', path: '/pages/help' },
      { id: 'faq', name: '常见问题', icon: 'pi pi-comment', path: '/pages/faq' },
      { id: 'about', name: '关于我们', icon: 'pi pi-info-circle', path: '/pages/about' },
      { id: 'contact', name: '联系我们', icon: 'pi pi-send', path: '/pages/contact' },
      { id: 'empty', name: '空状态', icon: 'pi pi-inbox', path: '/pages/empty' },
      { id: 'error', name: '错误', icon: 'pi pi-exclamation-triangle', path: '/pages/error' },
      { id: 'denied', name: '拒绝访问', icon: 'pi pi-lock', path: '/pages/access-denied' },
      { id: 'missing', name: '未找到', icon: 'pi pi-search', path: '/pages/not-found' }
    ]
  },
  {
    id: 'uikit',
    name: '组件',
    icon: 'pi pi-palette',
    children: [
      { id: 'form', name: '表单布局', icon: 'pi pi-table', path: '/uikit/form-layout' },
      { id: 'input', name: '输入', icon: 'pi pi-pencil', path: '/uikit/input' },
      { id: 'button', name: '按钮', icon: 'pi pi-link', path: '/uikit/button' },
      { id: 'table', name: '表格', icon: 'pi pi-table', path: '/uikit/table' },
      { id: 'list', name: '列表', icon: 'pi pi-list', path: '/uikit/list' },
      { id: 'tree', name: '树', icon: 'pi pi-sitemap', path: '/uikit/tree' },
      { id: 'panel', name: '面板', icon: 'pi pi-clone', path: '/uikit/panel' },
      { id: 'overlay', name: '浮层', icon: 'pi pi-window-maximize', path: '/uikit/overlay' },
      { id: 'media', name: '媒体', icon: 'pi pi-image', path: '/uikit/media' },
      { id: 'menu', name: '菜单', icon: 'pi pi-bars', path: '/uikit/menu' },
      { id: 'message', name: '消息', icon: 'pi pi-bell', path: '/uikit/message' },
      { id: 'file', name: '文件上传', icon: 'pi pi-upload', path: '/uikit/file' },
      { id: 'chart', name: '图表', icon: 'pi pi-chart-bar', path: '/uikit/chart' },
      { id: 'timeline', name: '时间线', icon: 'pi pi-history', path: '/uikit/timeline' },
      { id: 'misc', name: '其他', icon: 'pi pi-cog', path: '/uikit/misc' }
    ]
  },
  {
    id: 'ecommerce',
    name: '电商',
    icon: 'pi pi-shopping-cart',
    children: [
      { id: 'overview', name: '商品概览', icon: 'pi pi-box', path: '/ecommerce/overview' },
      { id: 'products', name: '商品列表', icon: 'pi pi-th-large', path: '/ecommerce/products' },
      { id: 'product', name: '商品详情', icon: 'pi pi-eye', path: '/ecommerce/product/1' },
      { id: 'cart', name: '购物车', icon: 'pi pi-shopping-cart', path: '/ecommerce/cart' },
      { id: 'checkout', name: '结账', icon: 'pi pi-credit-card', path: '/ecommerce/checkout' },
      { id: 'orders', name: '订单记录', icon: 'pi pi-receipt', path: '/ecommerce/orders' }
    ]
  },
  {
    id: 'auth',
    name: '认证',
    icon: 'pi pi-shield',
    children: [
      { id: 'login', name: '登录', icon: 'pi pi-sign-in', path: '/auth/login' },
      { id: 'register', name: '注册', icon: 'pi pi-user-plus', path: '/auth/register' },
      { id: 'forgot', name: '忘记密码', icon: 'pi pi-question', path: '/auth/forgot-password' },
      { id: 'reset', name: '重置密码', icon: 'pi pi-key', path: '/auth/reset-password' },
      { id: 'verify', name: '验证', icon: 'pi pi-verified', path: '/auth/verification' },
      { id: 'lock', name: '锁屏', icon: 'pi pi-lock', path: '/auth/lock' }
    ]
  }
]
