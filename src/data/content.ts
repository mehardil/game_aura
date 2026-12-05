import { images } from '@/data/images'

export const partners = [
  'STEAM',
  'PLAYSTATION',
  'XBOX',
  'EPIC GAMES',
  'RIOT',
  'UBISOFT',
  'ROCKSTAR',
  'EA',
  'BETHESDA',
  'CD PROJEKT',
]

export const testimonials = [
  {
    name: 'Hamza Raza',
    city: 'Lahore',
    quote:
      'I was paying for two subscriptions and still buying games. GameAura replaced all of it for less than a pizza. The streak system has me opening it every single day.',
    rating: 5,
    avatar: images.avatars[0],
    tag: 'Level 14 · 86-day streak',
  },
  {
    name: 'Ayesha Khan',
    city: 'Karachi',
    quote:
      'JazzCash checkout took me literally 30 seconds. No card, no drama. My brother and I share the library and the weekly leaderboard gets genuinely competitive.',
    rating: 5,
    avatar: images.avatars[1],
    tag: 'Quarterly Pass',
  },
  {
    name: 'Bilal Sheikh',
    city: 'Islamabad',
    quote:
      'The free game drop every day is dangerous. I have found three games I would never have tried. UI feels like a AAA launcher but runs on my average phone.',
    rating: 5,
    avatar: images.avatars[2],
    tag: 'Level 22 · Founder',
  },
  {
    name: 'Zain Abbas',
    city: 'Faisalabad',
    quote:
      'Elden Ring, Forza and FC 25 included? I cancelled two other services the same night. Support replied on WhatsApp in like four minutes.',
    rating: 4,
    avatar: images.avatars[4],
    tag: 'Yearly Pass',
  },
  {
    name: 'Mahira Noor',
    city: 'Rawalpindi',
    quote:
      'I mostly play on my phone during commutes and the mobile experience is smooth — no lag, no weird layout. The wheel gave me a free week and now I am hooked.',
    rating: 5,
    avatar: images.avatars[3],
    tag: 'Monthly Pass',
  },
  {
    name: 'Danish Iqbal',
    city: 'Multan',
    quote:
      'Honestly the vibe is what sells it. Neon, particles, the little sounds in the UI. It feels premium. And the tournaments actually have real prize pools.',
    rating: 5,
    avatar: images.avatars[5],
    tag: 'Level 18 · 41-day streak',
  },
]

export const leaderboardSeed = [
  { name: 'ShadowFury', score: 18420, streak: 62, accent: '#8B5CF6' },
  { name: 'NovaKing', score: 17110, streak: 48, accent: '#22D3EE' },
  { name: 'AyeshaK', score: 16480, streak: 55, accent: '#F472B6' },
  { name: 'RogueByte', score: 15230, streak: 31, accent: '#4F7CFF' },
  { name: 'HamzaR', score: 14880, streak: 40, accent: '#FB3B8C' },
  { name: 'PixelGhost', score: 13110, streak: 27, accent: '#8B5CF6' },
  { name: 'ZainPlays', score: 12460, streak: 19, accent: '#22D3EE' },
]

export const faqItems = [
  {
    q: 'What exactly is GameAura?',
    a: 'GameAura is a subscription library for gamers in Pakistan. One pass gives you access to hundreds of free-to-play games, a rotating collection of premium blockbusters, daily free game picks, tournaments and a rewards system. Think of it as Netflix for games — one price, every world.',
  },
  {
    q: 'Can I pay with JazzCash?',
    a: 'Yes. JazzCash is our primary payment method. Choose a plan, hit “Pay with JazzCash”, and you will be taken to a secure checkout page. After paying, you will be redirected back automatically — or you can verify manually with your mobile number and transaction ID.',
  },
  {
    q: 'How fast do I get access after paying?',
    a: 'Instantly, in most cases. The payment success page activates your pass automatically. If the redirect fails, use the “Verify my payment” form on the checkout or payment failed page. Our team can also confirm it on WhatsApp within a few minutes.',
  },
  {
    q: 'What is included in the premium games?',
    a: 'The premium vault rotates monthly and includes big single-player and multiplayer titles — from open-world RPGs to racing, sports and shooters. Any game with a lock icon is included in your pass; you do not pay extra.',
  },
  {
    q: 'Can I use one account on multiple devices?',
    a: 'Yes. Your GameAura account works on mobile, tablet, laptop and PC. Cloud saves and progress are tied to your account, so your streak and XP follow you everywhere. We allow up to three active devices per account.',
  },
  {
    q: 'How do I cancel?',
    a: 'There is no lock-in. Open your dashboard, go to subscription, and cancel in two taps. Your pass stays active until the end of the current billing period, and you keep your XP, badges and streak history.',
  },
  {
    q: 'Are the free games really free?',
    a: 'The free-to-play titles come from publishers who make them available for free. GameAura curates and organises them, adds rewards, and covers the premium vault. The free game of the day is playable without a subscription.',
  },
  {
    q: 'Do you offer refunds?',
    a: 'If something goes wrong, message us on WhatsApp within 24 hours of payment and we will make it right. Because digital access is instant, refunds are handled case by case, but we would rather fix your issue than lose you.',
  },
]

export const badgeCatalog = [
  { id: 'first-blood', name: 'First Blood', description: 'Earn your first 100 XP', icon: 'Swords' },
  { id: 'streak-3', name: 'Warming Up', description: 'Keep a 3-day login streak', icon: 'Flame' },
  { id: 'streak-7', name: 'Unbroken', description: 'Keep a 7-day login streak', icon: 'Zap' },
  { id: 'level-5', name: 'Rising Star', description: 'Reach level 5', icon: 'Star' },
  { id: 'level-10', name: 'Aura Farmer', description: 'Reach level 10', icon: 'Gem' },
  { id: 'spinner', name: 'Wheel Whisperer', description: 'Spin the daily wheel', icon: 'Disc3' },
  { id: 'collector', name: 'Collector', description: 'Save 3 games to favourites', icon: 'Heart' },
  { id: 'social', name: 'Squad Builder', description: 'Invite a friend to GameAura', icon: 'Users' },
] as const

export const howItWorks = [
  {
    step: '01',
    title: 'Grab your pass',
    copy: 'Pick a plan and pay with JazzCash in under a minute. No card required, no hidden fees, cancel whenever.',
    icon: 'CreditCard',
    accent: '#8B5CF6',
  },
  {
    step: '02',
    title: 'Unlock the vault',
    copy: 'Your pass instantly unlocks 500+ free-to-play titles and the rotating premium collection. New drops every week.',
    icon: 'Unlock',
    accent: '#22D3EE',
  },
  {
    step: '03',
    title: 'Play anywhere',
    copy: 'Jump in on mobile, laptop or PC. Your XP, streak, badges and cloud saves follow you across devices.',
    icon: 'Gamepad2',
    accent: '#F472B6',
  },
]
