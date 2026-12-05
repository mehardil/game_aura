import { HaloArchHero, type HaloArchStat, type HaloArchWord } from '@/components/ui/halo-arch-hero'

const headline: HaloArchWord[][] = [
  [{ text: 'Unlimited worlds. ' }, { text: 'One pass', underline: true }, { text: '.' }],
  [{ text: '500+ games for ' }, { text: 'Rs 800', underline: true }, { text: ' a month.' }],
]

const stats: HaloArchStat[] = [
  { value: 500, suffix: '+', label: 'Games' },
  { value: 12.4, decimals: 1, suffix: 'K', label: 'Gamers' },
  { value: 99.9, decimals: 1, suffix: '%', label: 'Uptime' },
]

export function Hero() {
  return (
    <section id="home" aria-label="GameAura hero" className="relative pt-[76px]">
      <HaloArchHero
        height="calc(100svh - 76px)"
        name="GameAura"
        nameSuffix=""
        showNav={false}
        loadingLabel="Loading worlds"
        headline={headline}
        stats={stats}
      />
    </section>
  )
}
