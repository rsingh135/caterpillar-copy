export type ThemeName = 'midnight' | 'cat-yellow' | 'graphite'

export type ThemeOption = {
  id: ThemeName
  label: string
  accent: string
}

export type HeroCommand = {
  label: string
  command: string
}

export type HeroAction = {
  label: string
  command: string
}

export type SignalCard = {
  title: string
  detail: string
  action: string
  href: string
}

export type NewsItem = {
  date: string
  title: string
  summary: string
  href: string
}

export type ResourceCard = {
  title: string
  detail: string
  href: string
}

export type CatMenuItem = {
  label: string
  href: string
}

export type TaskCard = {
  title: string
  description: string
  command: string
}

export type AiOperation = {
  operation: string
  description: string
  output: string
}

export type AiIndexPayload = {
  site: {
    name: string
    version: string
    mode: 'frontend-only'
    routes: string[]
    inspiration: string[]
  }
  interfaces: {
    chat: { type: string; entrypoint: string }
    voice: { type: string; fallback: string }
    theme: { storage: string; options: ThemeName[] }
    feedback: { storage: string; entrypoint: string }
    commandPalette: { trigger: string; entrypoint: string }
  }
  operations: AiOperation[]
  contentDomains: string[]
  agentEndpoints: {
    capabilityMap: string
    openApi: string
    pluginManifest: string
  }
}

export const themeOptions: ThemeOption[] = [
  { id: 'midnight', label: 'Midnight', accent: '#f0c90b' },
  { id: 'cat-yellow', label: 'Cat Yellow', accent: '#ffcc00' },
  { id: 'graphite', label: 'Graphite', accent: '#90a4ae' },
]

export const catMenuItems: CatMenuItem[] = [
  { label: 'Company', href: 'https://www.caterpillar.com/en/company.html' },
  { label: 'Brands', href: 'https://www.caterpillar.com/en/company/brands.html' },
  { label: 'Investors', href: 'https://www.caterpillar.com/en/investors.html' },
  { label: 'News', href: 'https://www.caterpillar.com/en/news.html' },
  { label: 'Careers', href: 'https://www.caterpillar.com/en/careers.html' },
]

export const heroCopy = {
  date: '2026-02-27',
  title: 'Cat At CONEXPO 2026 // Machine View',
  subtitle:
    'The future of construction starts here. A machine-first interpretation of Caterpillar corporate content and product signals.',
}

export const heroActions: HeroAction[] = [
  {
    label: 'Explore the Details',
    command: 'open campaign.conexpo2026 --priority high',
  },
  {
    label: 'Open Agent Console',
    command: 'console.focus --mode chat',
  },
]

export const companyOverview =
  'Connecting people to water, energy, food, work, school and one another. Caterpillar is a leading manufacturer of construction and mining equipment, off-highway diesel and natural gas engines, industrial gas turbines, and diesel-electric locomotives.'

export const quickLinks = [
  { label: 'About Caterpillar', href: 'https://www.caterpillar.com/en/company.html' },
  { label: 'Cat Products & Services', href: 'https://www.cat.com/global-selector.html' },
  { label: 'Corporate News', href: 'https://www.caterpillar.com/en/news.html' },
]

export const socialLinks = [
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UCetJvfhHNboF_Tl3auMOs5w' },
  { label: 'Instagram', href: 'https://www.instagram.com/caterpillarinc/' },
  { label: 'X / Twitter', href: 'https://twitter.com/caterpillarinc' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/caterpillar-inc' },
  { label: 'Facebook', href: 'https://www.facebook.com/caterpillarinc/' },
]

export const brandHighlights = [
  'Cat',
  'Caterpillar',
  'Caterpillar Financial',
  'Industrial engines and power systems',
]

export const featuredResources: ResourceCard[] = [
  {
    title: 'Careers',
    detail: 'Search and apply for jobs and learn what it is like to work at Caterpillar.',
    href: 'https://www.caterpillar.com/en/careers.html',
  },
  {
    title: 'Investors',
    detail: 'Keep up with financial and investor information about Caterpillar.',
    href: 'https://www.caterpillar.com/en/investors.html',
  },
  {
    title: 'Media Contacts',
    detail: 'Find media resources and contact information from Caterpillar Inc.',
    href: 'https://www.caterpillar.com/en/news/media-contacts.html',
  },
  {
    title: 'Sustainability',
    detail: 'Track sustainability efforts and climate-related goals across operations.',
    href: 'https://www.caterpillar.com/en/company/sustainability.html',
  },
  {
    title: 'Our Culture',
    detail: 'Learn about the workplace culture and representation commitments.',
    href: 'https://www.caterpillar.com/en/company/culture.html',
  },
  {
    title: 'Family of Brands',
    detail: 'Explore the broader portfolio of brands, products, and solutions.',
    href: 'https://www.caterpillar.com/en/company/brands.html',
  },
]

export const utilityResources: ResourceCard[] = [
  {
    title: 'Employee Resources',
    detail: 'Internal pathways and resource links for team members.',
    href: 'https://www.caterpillar.com/en/company/working-together/employees.html',
  },
  {
    title: 'Retiree & Alumni',
    detail: 'Programs and benefits links for retirees and alumni communities.',
    href: 'https://www.caterpillar.com/en/company/working-together/retirees-alumni.html',
  },
  {
    title: 'Suppliers',
    detail: 'Supplier onboarding details and collaboration resources.',
    href: 'https://www.caterpillar.com/en/company/working-together/suppliers.html',
  },
]

export const heroCommands: HeroCommand[] = [
  { label: 'Products', command: 'query productCapabilities --region global' },
  { label: 'News', command: 'monitor corporateEvents --window 30d' },
  { label: 'Sustainability', command: 'inspect sustainabilitySignals --scope emissions' },
  { label: 'Careers', command: 'search talentPipeline --segment engineering' },
]

export const signalCards: SignalCard[] = [
  {
    title: 'Products & Services',
    detail:
      'Construction and mining equipment, engines, components, and service support surfaced as machine-readable capabilities.',
    action: 'Query ProductCapabilities',
    href: 'https://www.cat.com/global-selector.html',
  },
  {
    title: 'Sustainability',
    detail:
      'Track decarbonization initiatives, energy transitions, and customer climate-related performance goals.',
    action: 'Inspect SustainabilitySignals',
    href: 'https://www.caterpillar.com/en/company/sustainability.html',
  },
  {
    title: 'Investors & News',
    detail:
      'Monitor press releases, events, and financial communication with structured event timelines.',
    action: 'Monitor CorporateEvents',
    href: 'https://www.caterpillar.com/en/investors.html',
  },
  {
    title: 'Careers & Culture',
    detail:
      'Explore hiring, teams, and values through skills metadata and role-specific matching prompts.',
    action: 'Search TalentSignals',
    href: 'https://www.caterpillar.com/en/careers.html',
  },
]

export const newsItems: NewsItem[] = [
  {
    date: '2026-02-19',
    title: 'Caterpillar CEO and Group President to Join CONEXPO Fireside Chat',
    summary:
      'Leadership commentary from a major industry event represented as machine-readable event context.',
    href: 'https://www.caterpillar.com/en/news/corporate-press-releases/h/conexpo-fireside-chat-2026.html',
  },
  {
    date: '2026-02-17',
    title: 'Caterpillar Bolsters Mining Technology Solutions',
    summary:
      'Mining software capability expansion modeled as operational technology signals.',
    href: 'https://www.caterpillar.com/en/news/corporate-press-releases/h/rpm-global-acquisition.html',
  },
  {
    date: '2026-02-11',
    title: 'Caterpillar CFO to Participate in Barclays Industrial Conference',
    summary:
      'Investor-facing communication transformed into concise summary cards for agent ingestion.',
    href: 'https://www.caterpillar.com/en/news/corporate-press-releases/h/barclays-fireside-chat.html',
  },
]

export const aiOperations: AiOperation[] = [
  {
    operation: 'product.search',
    description: 'Find products and service coverage by sector and region.',
    output: 'products[], supportLinks[], confidenceScore',
  },
  {
    operation: 'news.monitor',
    description: 'Return recent corporate updates with dates and relevance tags.',
    output: 'events[], sourceUrls[], eventTypes[]',
  },
  {
    operation: 'sustainability.inspect',
    description: 'Summarize sustainability themes and related initiatives.',
    output: 'initiatives[], goals[], status',
  },
  {
    operation: 'feedback.capture',
    description: 'Capture visitor feedback from machine-mode interactions.',
    output: 'feedbackId, sentiment, submittedAt',
  },
]

export const agentRoutes = ['/machine', '/human', '/ai'] as const

export const aiContentDomains = [
  'products-services',
  'sustainability',
  'investors-news',
  'careers-culture',
]

export const aiIndexBase: Omit<AiIndexPayload, 'operations'> = {
  site: {
    name: 'Caterpillar Machine Mode',
    version: '2.1.0',
    mode: 'frontend-only',
    routes: [...agentRoutes],
    inspiration: ['https://www.caterpillar.com/', 'https://parallel.ai/'],
  },
  interfaces: {
    chat: {
      type: 'mocked-local-console',
      entrypoint: '/machine',
    },
    voice: {
      type: 'browser-speech-api',
      fallback: 'text-input',
    },
    theme: {
      storage: 'localStorage',
      options: ['midnight', 'cat-yellow', 'graphite'],
    },
    feedback: {
      storage: 'localStorage',
      entrypoint: '/machine',
    },
    commandPalette: {
      trigger: 'Cmd/Ctrl+K',
      entrypoint: '/machine',
    },
  },
  contentDomains: aiContentDomains,
  agentEndpoints: {
    capabilityMap: '/api/agent.json',
    openApi: '/openapi.json',
    pluginManifest: '/.well-known/ai-plugin.json',
  },
}

export const taskCards: TaskCard[] = [
  {
    title: 'Monitor Latest Corporate Signals',
    description: 'Pull and summarize recent releases for investor and media tracking.',
    command: 'run news.monitor --window 7d --priority high',
  },
  {
    title: 'Query Product Capability By Sector',
    description: 'Return product-service coverage with links for dealer support.',
    command: 'run product.search --sector construction --region north-america',
  },
  {
    title: 'Sustainability Snapshot',
    description: 'Generate compact sustainability signal digest for machine workflows.',
    command: 'run sustainability.inspect --scope enterprise --format compact',
  },
]

export const quickReplies: Record<string, string> = {
  products:
    'Top categories include construction equipment, mining equipment, engines, components, and service support through the Cat network.',
  sustainability:
    'Sustainability signals include emissions reduction strategy, energy efficiency, and customer enablement initiatives.',
  careers:
    'Career tracks include engineering, software, manufacturing, field services, and operations leadership roles, plus employee and alumni resources.',
  investors:
    'Investor module highlights latest updates, leadership events, media contacts, and financial communication links.',
}
