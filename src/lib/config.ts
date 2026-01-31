export const config = {
  siteId: import.meta.env.VITE_SITE_ID || '',
  siteName: import.meta.env.VITE_SITE_NAME || 'Live Your Best',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://final-test-1769866700.com.br',
  siteDescription: import.meta.env.VITE_SITE_DESCRIPTION || 'Discover lifestyle tips, wellness advice, and inspiration for living your best life.',
  locale: import.meta.env.VITE_LOCALE || 'en-US',
  apiUrl: import.meta.env.VITE_API_URL || 'https://painel.bvx.my.srv.br',
  contentApiBaseUrl: import.meta.env.VITE_CONTENT_API_BASE_URL || 'https://painel.bvx.my.srv.br',
  posthog: {
    key: import.meta.env.VITE_POSTHOG_KEY || '',
    host: import.meta.env.VITE_POSTHOG_HOST || 'https://us.i.posthog.com',
  },
  revive: {
    url: import.meta.env.VITE_REVIVE_URL || '',
    id: parseInt(import.meta.env.VITE_REVIVE_ID || '0'),
    zones: {
      header: parseInt(import.meta.env.VITE_REVIVE_ZONE_HEADER || '1'),
      sidebar: parseInt(import.meta.env.VITE_REVIVE_ZONE_SIDEBAR || '2'),
      inArticle1: parseInt(import.meta.env.VITE_REVIVE_ZONE_INARTICLE_1 || '3'),
      inArticle2: parseInt(import.meta.env.VITE_REVIVE_ZONE_INARTICLE_2 || '4'),
      stickyFooter: parseInt(import.meta.env.VITE_REVIVE_ZONE_STICKY_FOOTER || '5'),
    },
  },
  categories: [
    { slug: 'wellness', name: 'Wellness', icon: 'Heart' },
    { slug: 'self-improvement', name: 'Self Improvement', icon: 'Sparkles' },
    { slug: 'health', name: 'Health & Fitness', icon: 'Activity' },
    { slug: 'mindfulness', name: 'Mindfulness', icon: 'Brain' },
    { slug: 'productivity', name: 'Productivity', icon: 'Target' },
  ],
} as const
