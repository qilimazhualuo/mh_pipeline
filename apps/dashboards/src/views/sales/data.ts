/** 销售看板的原始数据。接口接通后由返回值替换。 */
export type ShelfId = 'fresh' | 'moving' | 'kept'

export interface SalesMetric {
  label: string
  value: string
  delta: string
  up: boolean
  icon: string
  tint: string
}

export interface ShelfItem {
  name: string
  group: string
  delta: string
  swatch: string
}

export interface SalesOrder {
  name: string
  group: string
  price: string
  swatch: string
}

export interface SalesNote {
  name: string
  ago: string
  text: string
  side: 'left' | 'right'
}

export interface SalesPerson {
  name: string
  ago: string
}

export interface WeekSeries {
  label: string
  color: string
  values: number[]
}

export const salesSegments = ['全部品类', '日用', '服饰', '家居', '包袋']
export const salesPeriods = ['本季度', '本月', '近 30 天']

export const salesMetrics: SalesMetric[] = [
  { label: '订单', value: '1,086', delta: '184', up: true, icon: 'pi pi-shopping-bag', tint: 'bg-emerald-50 text-emerald-600' },
  { label: '营收', value: '$86.4k', delta: '9%', up: true, icon: 'pi pi-wallet', tint: 'bg-sky-50 text-sky-600' },
  { label: '账户', value: '640', delta: '37', up: true, icon: 'pi pi-users', tint: 'bg-amber-50 text-amber-600' },
  { label: '备注', value: '128', delta: '6', up: false, icon: 'pi pi-comment', tint: 'bg-violet-50 text-violet-600' }
]

export const shelfTabs = [
  { id: 'fresh', label: '新品' },
  { id: 'moving', label: '热销' },
  { id: 'kept', label: '常备' }
] as const

export const shelves: Record<ShelfId, ShelfItem[]> = {
  fresh: [
    { name: 'Cedar Runner', group: '日用', delta: '+18%', swatch: '#a7f3d0' },
    { name: 'Harbor Tote', group: '包袋', delta: '+11%', swatch: '#bae6fd' },
    { name: 'Glass Bottle', group: '家居', delta: '+7%', swatch: '#fde68a' },
    { name: 'Field Cap', group: '服饰', delta: '+4%', swatch: '#ddd6fe' }
  ],
  moving: [
    { name: 'Linen Shirt', group: '服饰', delta: '+22%', swatch: '#fecdd3' },
    { name: 'Stone Mug', group: '家居', delta: '+15%', swatch: '#e2e8f0' },
    { name: 'Trail Socks', group: '日用', delta: '+9%', swatch: '#bbf7d0' },
    { name: 'City Sling', group: '包袋', delta: '+6%', swatch: '#bfdbfe' }
  ],
  kept: [
    { name: 'Oak Lamp', group: '家居', delta: '+3%', swatch: '#fde68a' },
    { name: 'Notebook Set', group: '日用', delta: '+8%', swatch: '#ddd6fe' },
    { name: 'Wool Scarf', group: '服饰', delta: '+5%', swatch: '#fecdd3' },
    { name: 'Canvas Pouch', group: '包袋', delta: '+2%', swatch: '#bae6fd' }
  ]
}

export const salesOrders: SalesOrder[] = [
  { name: 'Oak Desk Lamp', group: '家居', price: '$84', swatch: '#fde68a' },
  { name: 'Ink Pen Pair', group: '日用', price: '$28', swatch: '#ddd6fe' },
  { name: 'Navy Crewneck', group: '服饰', price: '$64', swatch: '#bfdbfe' },
  { name: 'Travel Flask', group: '包袋', price: '$36', swatch: '#a7f3d0' },
  { name: 'Ceramic Bowl', group: '家居', price: '$42', swatch: '#fecdd3' },
  { name: 'Field Notebook', group: '日用', price: '$18', swatch: '#e2e8f0' }
]

export const salesNotes: SalesNote[] = [
  { name: 'Maya Chen', ago: '4分钟前', text: '春季尺码已经确认，今晚把修订表发过来。', side: 'left' },
  { name: 'Owen Blake', ago: '18分钟前', text: '仓库确认周五可以取货。', side: 'right' },
  { name: 'Priya Nair', ago: '1小时前', text: '周末收工前我会先看一遍退货队列。', side: 'left' }
]

export const weekLabels = ['一', '二', '三', '四', '五', '六', '日']
export const weekSeries: WeekSeries[] = [
  { label: '直销', color: '#10b981', values: [12, 14, 11, 16, 18, 15, 13] },
  { label: '门店', color: '#7dd3fc', values: [8, 9, 10, 8, 11, 12, 9] },
  { label: '批发', color: '#cbd5e1', values: [6, 5, 7, 6, 8, 7, 6] }
]
export const weekSummary = { amount: '72k', delta: '较上周 +12%' }

export const salesChannels = [
  { label: '平台', pct: 36 },
  { label: '批发', pct: 52 },
  { label: '自有站点', pct: 71 },
  { label: '合作方', pct: 24 },
  { label: '柜台', pct: 18 }
]

export const packingNote = {
  title: '打包备注',
  text: '周五取货覆盖西仓。围巾补货先停着，等盘点结果出来再发。'
}

export const salesLeaders = [
  { name: 'Cedar Runner', group: '日用' },
  { name: 'Linen Shirt', group: '服饰' },
  { name: 'Harbor Tote', group: '包袋' },
  { name: 'Stone Mug', group: '家居' },
  { name: 'Trail Socks', group: '日用' }
]

export const salesBuyers: SalesPerson[] = [
  { name: 'Lena Ortiz', ago: '8分钟前' },
  { name: 'Samir Rahman', ago: '26分钟前' },
  { name: 'June Park', ago: '1小时前' },
  { name: 'Chris Adler', ago: '3小时前' }
]

export const salesPartners: SalesPerson[] = [
  { name: 'Northline Co.', ago: '12分钟前' },
  { name: 'Harbor Supply', ago: '40分钟前' },
  { name: 'Field & Co.', ago: '2小时前' },
  { name: 'Atelier West', ago: '5小时前' }
]
