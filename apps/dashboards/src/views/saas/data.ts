/** SaaS 看板的原始数据。接口接通后由返回值替换。 */
export interface SaasStat {
  label: string
  value: string
  icon: string
  tone: 'sky' | 'amber' | 'emerald' | 'violet'
  delta: string
  series: number[]
}

export interface SaasCustomer {
  initials: string
  name: string
  role: string
  tone: string
}

export interface SaasOnboarding {
  icon: string
  title: string
  action: string
}

export interface SaasRole {
  role: string
  leads: number
  avatars: number[]
}

export interface SaasRegion {
  flag: string
  name: string
  leads: number
  delta: number
  heat: 'LOW' | 'HIGH'
}

export interface SaasPost {
  tag: string
  title: string
  date: string
  excerpt: string
}

export interface SaasQuote {
  name: string
  avatar: number
  faces: number[]
  text: string
  progress: number
}

export interface SaasTimelineItem {
  icon: string
  tone: string
  who: string
  text: string
  time: string
  quote?: SaasQuote
  files?: string[]
}

export const saasRange = 'Jan 1 – Jan 31'
export const saasStats: SaasStat[] = [
  { label: 'Users Signed Up', value: '3,882', icon: 'pi pi-users', tone: 'sky', delta: '+12.4%', series: [12, 22, 18, 30, 25, 38, 33, 44, 36, 50, 42, 58] },
  { label: 'Lifetime Value', value: '532', icon: 'pi pi-wallet', tone: 'amber', delta: '+6.1%', series: [30, 26, 34, 28, 40, 33, 46, 39, 52, 44, 58, 50] },
  { label: 'Conversion Rate', value: '12.6%', icon: 'pi pi-percentage', tone: 'emerald', delta: '+1.8%', series: [20, 28, 24, 36, 30, 40, 34, 48, 42, 52, 46, 60] },
  { label: 'Active Trials', value: '440', icon: 'pi pi-sparkles', tone: 'violet', delta: '+4.2%', series: [16, 24, 20, 32, 26, 36, 30, 42, 34, 46, 40, 52] }
]

export const acquisitionLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
export const referralCounts = [4800, 3000, 6100, 4300, 4900, 3000, 3200]
export const organicCounts = [2100, 1400, 900, 1500, 1250, 2100, 1500]

export const saasCustomers: SaasCustomer[] = [
  { initials: 'BS', name: 'Brooklyn Simmons', role: 'Manager at Mitsubishi', tone: 'bg-emerald-50 text-emerald-700' },
  { initials: 'LA', name: 'Leslie Alexander', role: 'Customer Success at General Electric', tone: 'bg-amber-50 text-amber-700' },
  { initials: 'JB', name: 'Jerome Bell', role: 'Mario Cartier at Nintendo', tone: 'bg-sky-50 text-sky-700' },
  { initials: 'JJ', name: 'Jim Jones', role: 'Reliability Engineer at eBay', tone: 'bg-indigo-50 text-indigo-700' },
  { initials: 'AB', name: 'Annette Black', role: 'Delivery Woman at Pizza Hut', tone: 'bg-rose-50 text-rose-700' },
  { initials: 'AF', name: 'Albert Flores', role: 'Team Leader at Insomniac Games', tone: 'bg-violet-50 text-violet-700' }
]

export const profileCompletion = 32.79

export const saasOnboarding: SaasOnboarding[] = [
  { icon: 'pi pi-user-edit', title: 'Add your personal information', action: 'Go Profile Edit' },
  { icon: 'pi pi-phone', title: 'Verify your phone', action: 'Send Verification SMS' },
  { icon: 'pi pi-id-card', title: 'Verify your Face ID', action: 'Upload Pictures' },
  { icon: 'pi pi-file-check', title: 'Give permissions for personal data', action: 'View Agreement' }
]

export const saasRoles: SaasRole[] = [
  { role: 'Finance', leads: 128, avatars: [1, 2, 3, 4] },
  { role: 'Management', leads: 96, avatars: [5, 6, 7, 8] },
  { role: 'Human Resources', leads: 74, avatars: [9, 10, 11, 12] },
  { role: 'Development', leads: 61, avatars: [13, 14, 15, 16] },
  { role: 'Design', leads: 48, avatars: [17, 18, 19, 20] },
  { role: 'R&D', leads: 39, avatars: [21, 22, 23, 24] },
  { role: 'Reliability', leads: 27, avatars: [25, 26, 27, 28] },
  { role: 'Social Media', leads: 18, avatars: [29, 30, 31, 32] }
]

export const saasRegions: SaasRegion[] = [
  { flag: '🇮🇹', name: 'Italy', leads: 90, delta: 12, heat: 'LOW' },
  { flag: '🇫🇷', name: 'France', leads: 61, delta: 8, heat: 'HIGH' },
  { flag: '🇩🇪', name: 'Germany', leads: 46, delta: 5, heat: 'HIGH' },
  { flag: '🇳🇱', name: 'Netherlands', leads: 28, delta: -19, heat: 'LOW' },
  { flag: '🇪🇸', name: 'Spain', leads: 17, delta: -7, heat: 'HIGH' },
  { flag: '🇧🇷', name: 'Brazil', leads: 37, delta: -7, heat: 'LOW' },
  { flag: '🇲🇽', name: 'Mexico', leads: 27, delta: 4, heat: 'HIGH' }
]

export const saasPosts: SaasPost[] = [
  { tag: 'Conversion', title: 'What is the Customer Journey?', date: 'Jan 15 · 4 days 36 mins', excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' },
  { tag: 'Retention', title: 'Designing onboarding that sticks', date: 'Jan 12 · 6 days 12 mins', excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' }
]

export const blogPager = { index: '4/8', avatars: [11, 22, 33, 44] }

export const saasTimeline: SaasTimelineItem[] = [
  {
    icon: 'pi pi-twitter',
    tone: 'bg-sky-50 text-sky-600',
    who: 'Tom Mathias',
    text: 'retweeted a tweet about your following keyword.',
    time: '46m',
    quote: {
      name: 'Jeff Atwood',
      avatar: 53,
      faces: [14, 15, 16],
      text: 'Hooray! I suck at hardware but I was able to get the pi zero W, plus usb case, plus two color e-ink hat, to work!',
      progress: 58
    }
  },
  { icon: 'pi pi-star', tone: 'bg-amber-50 text-amber-600', who: 'Scott Wesley', text: 'starred NS0021 on customer list.', time: '1h 51m' },
  {
    icon: 'pi pi-cloud',
    tone: 'bg-emerald-50 text-emerald-600',
    who: 'Jorge Gomez',
    text: 'shared design files on cloud.',
    time: '12h',
    files: ['01.Mh-Remastered.fig', '02.Mh-Marketing.fig']
  }
]

export const revenueLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
export const revenueSeries = [
  { label: 'MRR', color: '#0ea5e9', values: [12, 26, 44, 62, 78, 91] },
  { label: 'Expansion', color: '#7dd3fc', values: [8, 14, 24, 42, 60, 72] },
  { label: 'New', color: '#bae6fd', values: [10, 12, 20, 30, 52, 86] }
]
export const revenueDelta = '+18.2% MoM'
