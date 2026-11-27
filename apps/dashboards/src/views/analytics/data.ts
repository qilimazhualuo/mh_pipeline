/** 分析看板的原始数据。接口接通后由返回值替换。 */
export interface AnalyticsKpi {
  label: string
  value: string
  icon: string
  tone: 'sky' | 'emerald' | 'amber' | 'violet'
  delta: string
  series: number[]
}

export interface AnalyticsPage {
  path: string
  views: number
  avg: string
  bounce: string
  trend: number
}

export interface AnalyticsCountry {
  name: string
  flag: string
  sessions: string
  pct: number
}

export interface AnalyticsDevice {
  label: string
  value: number
  color: string
}

export const analyticsKpis: AnalyticsKpi[] = [
  { label: 'Unique Visitors', value: '184,204', icon: 'pi pi-users', tone: 'sky', delta: '+16.2%', series: [30, 42, 36, 50, 44, 58, 52, 66, 60, 72] },
  { label: 'Page Views', value: '612,880', icon: 'pi pi-eye', tone: 'emerald', delta: '+9.8%', series: [22, 30, 26, 38, 33, 44, 39, 50, 45, 56] },
  { label: 'Bounce Rate', value: '31.4%', icon: 'pi pi-replay', tone: 'amber', delta: '-2.4%', series: [50, 46, 52, 44, 48, 40, 44, 38, 42, 36] },
  { label: 'Avg. Session', value: '4m 32s', icon: 'pi pi-clock', tone: 'violet', delta: '+12s', series: [18, 24, 22, 30, 27, 34, 31, 38, 35, 42] }
]

export const trafficLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
export const trafficSessions = [6400, 8200, 7600, 10400, 9600, 12100, 11200]
export const trafficPrevious = [5200, 6100, 6900, 7800, 8200, 9400, 9100]
export const trafficDelta = '+18.4%'

export const devices: AnalyticsDevice[] = [
  { label: 'Desktop', value: 58, color: '#10b981' },
  { label: 'Mobile', value: 34, color: '#38bdf8' },
  { label: 'Tablet', value: 8, color: '#a78bfa' }
]

export const topPages: AnalyticsPage[] = [
  { path: '/dashboard/saas', views: 48210, avg: '3m 12s', bounce: '24%', trend: 12 },
  { path: '/apps/cms', views: 31840, avg: '2m 04s', bounce: '31%', trend: 6 },
  { path: '/pages/invoice', views: 22410, avg: '4m 48s', bounce: '18%', trend: -3 },
  { path: '/apps/files', views: 18620, avg: '1m 56s', bounce: '42%', trend: 2 },
  { path: '/ecommerce/products', views: 14280, avg: '3m 30s', bounce: '27%', trend: 9 }
]

export const countries: AnalyticsCountry[] = [
  { name: 'United States', flag: '🇺🇸', sessions: '48.2k', pct: 32 },
  { name: 'Germany', flag: '🇩🇪', sessions: '26.4k', pct: 18 },
  { name: 'United Kingdom', flag: '🇬🇧', sessions: '19.8k', pct: 13 },
  { name: 'Japan', flag: '🇯🇵', sessions: '14.1k', pct: 9 },
  { name: 'Brazil', flag: '🇧🇷', sessions: '11.6k', pct: 8 }
]

export const liveVisitors = 248
