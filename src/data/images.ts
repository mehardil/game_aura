const img = (id: string, width = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=72&fm=webp`

export const covers: Record<string, string> = {
  'apex-legends': img('1542751371-adc38448a05e'),
  warframe: img('1511512578047-dfb367046420'),
  'genshin-impact': img('1618005182384-a83a8bd57fbe'),
  'path-of-exile': img('1519669556878-63bdad8a1a49'),
  'rocket-league': img('1612287230202-1ff1d85d1bdf'),
  'war-thunder': img('1538481199705-c710c4e965fc'),
  'league-of-legends': img('1598550476439-6847785fcea6'),
  'destiny-2': img('1511882150382-421056c89033'),
  smite: img('1614850523459-c2f4c699c52e'),
  trackmania: img('1596394516093-501ba68a0ba6'),
  fortnite: img('1592840496694-26d035b52b48'),
  'albion-online': img('1550745165-9bc0b252726f'),
  'world-of-tanks': img('1552820728-8b83bb6b773f'),
  'fall-guys': img('1593305841991-05c297ba4575'),
  'cyberpunk-2077': img('1580327344181-c1163234e5a0'),
  'elden-ring': img('1605899435973-ca2d1a8861cf'),
  'forza-horizon-5': img('1620641788421-7a1c342ea42e'),
  'god-of-war-ragnarok': img('1547394765-185e1e68f34e'),
  'red-dead-redemption-2': img('1601987177651-8edfe6c20009'),
  'call-of-duty-mw3': img('1593720213428-28a5b9e94613'),
  'age-of-empires-iv': img('1560253023-3ec5d502959f'),
  'ea-sports-fc-25': img('1558591710-4b4a1ae0f04d'),
  'mortal-kombat-1': img('1617802690992-15d93263d3a9'),
  'the-witcher-3': img('1635070041078-e363dbe005cb'),
  'need-for-speed-unbound': img('1614851099511-773084f6911d'),
  'total-war-warhammer-3': img('1526506118085-60ce8714f8c5'),
  'nba-2k25': img('1542751110-97427bbecf20'),
  'helldivers-2': img('1550684848-fac1c5b4e853'),
}

const shotPool = [
  img('1542751371-adc38448a05e', 1600),
  img('1511512578047-dfb367046420', 1600),
  img('1493711662062-fa541adb3fc8', 1600),
  img('1550745165-9bc0b252726f', 1600),
  img('1593305841991-05c297ba4575', 1600),
  img('1580327344181-c1163234e5a0', 1600),
  img('1538481199705-c710c4e965fc', 1600),
  img('1598550476439-6847785fcea6', 1600),
  img('1560253023-3ec5d502959f', 1600),
  img('1519669556878-63bdad8a1a49', 1600),
  img('1547394765-185e1e68f34e', 1600),
  img('1601987177651-8edfe6c20009', 1600),
]

const avatars = [
  img('1500648767791-00dcc994a43e', 240),
  img('1494790108377-be9c29b29330', 240),
  img('1507003211169-0a1dd7228f2d', 240),
  img('1534528741775-53994a69daeb', 240),
  img('1506794778202-cad84cf45f1d', 240),
  img('1527980965255-d3b416303d12', 240),
  img('1544005313-94ddf0286df2', 240),
]

export const images = {
  hero: {
    atmosphere: img('1542751371-adc38448a05e', 2000),
    secondary: img('1580327344181-c1163234e5a0', 1600),
    featured: img('1598550476439-6847785fcea6', 900),
    cardElden: img('1605899435973-ca2d1a8861cf', 900),
    cardCyber: img('1580327344181-c1163234e5a0', 900),
    cardForza: img('1620641788421-7a1c342ea42e', 900),
    cardApex: img('1542751371-adc38448a05e', 900),
  },
  page: {
    games: img('1493711662062-fa541adb3fc8', 2000),
    pricing: img('1558591710-4b4a1ae0f04d', 2000),
    dashboard: img('1614850523459-c2f4c699c52e', 2000),
    auth: img('1618005182384-a83a8bd57fbe', 2000),
    notFound: img('1519669556878-63bdad8a1a49', 1600),
    checkout: img('1547394765-185e1e68f34e', 1600),
  },
  cta: img('1542751110-97427bbecf20', 2000),
  newsletter: img('1550684848-fac1c5b4e853', 1200),
  covers,
  shotPool,
  avatars,
  fallbackGame: img('1618005182384-a83a8bd57fbe', 900),
} as const

export const coverFor = (slug: string, fallback = images.fallbackGame) =>
  covers[slug] ?? fallback

export const shotsFor = (seed: number, count = 3) => {
  const out: string[] = []
  for (let i = 0; i < count; i += 1) {
    out.push(shotPool[(seed + i * 3) % shotPool.length])
  }
  return out
}
