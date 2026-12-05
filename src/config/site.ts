import type { Plan, PlanId } from '@/types'

const env = import.meta.env

export const siteConfig = {
  name: 'GameAura',
  legalName: 'GameAura Gaming',
  tagline: 'Unlimited worlds. One pass.',
  description:
    "Pakistan's premium gaming subscription. Hundreds of free-to-play hits and blockbuster titles, weekly drops, XP rewards and tournaments — Rs 800/month.",
  url: env.VITE_SITE_URL || 'https://gameaura.pk',
  supportEmail: 'support@gameaura.pk',
  whatsapp: (env.VITE_WHATSAPP_NUMBER || '923001234567').replace(/\D/g, ''),
  jazzcashUrl: env.VITE_JAZZCASH_PAYMENT_URL || '',
  defaultTrailerId: env.VITE_DEFAULT_TRAILER_ID || '',
  currency: 'Rs',
  priceMonthly: 800,
  socials: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'X / Twitter', href: 'https://x.com' },
    { label: 'YouTube', href: 'https://youtube.com' },
    { label: 'Discord', href: 'https://discord.com' },
  ],
  nav: [
    { label: 'Games', to: '/games' },
    { label: 'Pricing', to: '/pricing' },
    { label: 'Leaderboard', to: '/#leaderboard' },
    { label: 'FAQ', to: '/#faq' },
  ],
} as const

export const plans: Plan[] = [
  {
    id: 'monthly',
    name: 'Monthly Pass',
    price: 800,
    perMonth: 800,
    interval: 'month',
    badge: 'Most popular',
    featured: true,
    blurb: 'The full library. Zero commitment.',
    perks: [
      '500+ free-to-play & premium games',
      'New drops every week',
      'Full XP, streaks & badges',
      'Weekly tournament access',
      'Mobile + PC cloud saves',
      'Cancel anytime',
    ],
  },
  {
    id: 'quarterly',
    name: 'Quarterly Pass',
    price: 2100,
    perMonth: 700,
    interval: '3 months',
    save: 'Save 12%',
    blurb: 'Three months of nonstop worlds.',
    perks: [
      'Everything in Monthly',
      'Priority new-release access',
      'Exclusive seasonal skin pack',
      '2× XP weekends',
      'Early tournament entry',
    ],
  },
  {
    id: 'yearly',
    name: 'Yearly Pass',
    price: 7200,
    perMonth: 600,
    interval: 'year',
    save: 'Save 25%',
    blurb: 'The best value for real gamers.',
    perks: [
      'Everything in Quarterly',
      'Legendary founder badge',
      'Two bonus referral passes',
      '10% off game merch store',
      'VIP WhatsApp support',
    ],
  },
]

export const planById = (id?: string | null): Plan =>
  plans.find((p) => p.id === id) ?? plans[0]

export const isPlanId = (id?: string | null): id is PlanId =>
  id === 'monthly' || id === 'quarterly' || id === 'yearly'

export const whatsappLink = (message?: string) =>
  `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    message || 'Hi GameAura! I need help with my subscription.',
  )}`

export const GENRES = ['Action', 'Racing', 'RPG', 'Shooter', 'Strategy', 'Sports'] as const

export const comparison: { feature: string; plans: [string | boolean, string | boolean, string | boolean] }[] = [
  { feature: 'Full game library', plans: [true, true, true] },
  { feature: 'Weekly game drops', plans: [true, true, true] },
  { feature: 'XP, streaks & badges', plans: [true, true, true] },
  { feature: 'Weekly tournaments', plans: [true, true, true] },
  { feature: 'Mobile + PC access', plans: [true, true, true] },
  { feature: 'Priority new releases', plans: [false, true, true] },
  { feature: '2× XP weekends', plans: [false, true, true] },
  { feature: 'Founder badge + merch discount', plans: [false, false, true] },
  { feature: 'VIP WhatsApp support', plans: [false, false, true] },
]
