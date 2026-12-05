import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { WarpCarousel, type WarpCard } from '@/components/ui/warp-carousel'

const STAT_CARDS: WarpCard[] = [
  {
    title: 'Games\nin the vault',
    value: '500',
    unit: '+',
    footer: 'Free-to-play + premium',
    detail: 'slider',
    labels: ['Free', 'Premium'],
    numeral: ['#c4b5fd', '#f5f3ff'],
    accent: '#8B5CF6',
    glow: '#6D4AFF',
    mesh: [
      '#090416', '#120a28', '#1b0f3d', '#241452', '#311a6b', '#3f2085',
      '#512aa6', '#6d4aff', '#8b5cf6', '#a78bfa', '#c4b5fd', '#e9d5ff',
      '#0c051d', '#1f0d47', '#33176f', '#4c2099', '#6328c4', '#7c3aed',
      '#9f67ff', '#b794ff', '#d8c8ff', '#0a0314', '#1a0b36', '#2b115c',
      '#3d1785', '#5a23b0', '#8b5cf6', '#c4b5fd', '#08030f', '#150829',
      '#2a1050', '#452080', '#6d4aff', '#a78bfa', '#ddd0ff', '#06020c',
      '#110620', '#210c3d', '#3a1768', '#5b2a9e', '#8b5cf6', '#c4b5fd',
    ],
  },
  {
    title: 'Monthly\nprice',
    value: '800',
    unit: 'Rs',
    footer: 'Cancel anytime',
    detail: 'ring',
    numeral: ['#67e8f9', '#ecfeff'],
    accent: '#22D3EE',
    glow: '#4F7CFF',
    mesh: [
      '#020d14', '#03131f', '#04192a', '#052135', '#063049', '#08415f',
      '#0a557a', '#0b6f9c', '#0f8fbd', '#22d3ee', '#4f7cff', '#67e8f9',
      '#a5f3fc', '#ecfeff', '#042633', '#063a4d', '#0a5b73', '#0f86a6',
      '#17b8d9', '#3ddcf2', '#7ceeff', '#031c2a', '#052e42', '#084a63',
      '#0c6f8f', '#119dc4', '#22d3ee', '#8af2ff', '#020a10', '#041724',
      '#062638', '#094258', '#0d6685', '#128cb4', '#1fc0e0', '#5eead4',
      '#a5f3fc', '#01070c', '#03121c', '#052233', '#083650', '#0b5172',
    ],
  },
  {
    title: 'Active\ngamers',
    value: '12.4',
    unit: 'K',
    footer: 'Playing right now',
    detail: 'wave',
    numeral: ['#f9a8d4', '#fff1f7'],
    accent: '#F472B6',
    glow: '#FB3B8C',
    mesh: [
      '#17030d', '#260614', '#36081c', '#470b25', '#5c0f30', '#75133d',
      '#94184e', '#b81c63', '#e11d78', '#fb3b8c', '#f472b6', '#f9a8d4',
      '#fbcfe8', '#fff1f7', '#2b0a1e', '#4a1030', '#6f1647', '#981f60',
      '#c2287a', '#ec4899', '#f472b6', '#f9a8d4', '#1c0512', '#330a1e',
      '#4d0f2d', '#6a1440', '#8f1a58', '#b81f70', '#e11d78', '#f472b6',
      '#fbcfe8', '#14040e', '#280818', '#3d0b24', '#570f33', '#741345',
      '#971a5b', '#c02074', '#ec4899', '#f9a8d4', '#fff1f7', '#1a0510',
    ],
  },
  {
    title: 'Uptime\nthis month',
    value: '99.9',
    unit: '%',
    footer: 'Smooth on every device',
    detail: 'cross',
    labels: ['Rated', '4.9', '24/7'],
    numeral: ['#fde68a', '#fffbeb'],
    accent: '#FBBF24',
    glow: '#F59E0B',
    mesh: [
      '#0a1204', '#101b06', '#17260a', '#1e330d', '#294712', '#345c17',
      '#43731d', '#5b8f25', '#7aae31', '#a3c94a', '#34d399', '#6ee7b7',
      '#fbbf24', '#fde68a', '#fffbeb', '#101f08', '#1c340d', '#2a4d13',
      '#3a691a', '#4f8a22', '#6bab2d', '#8fca45', '#b7e46f', '#f59e0b',
      '#fbbf24', '#fde68a', '#0c1605', '#16280a', '#223d0f', '#305816',
      '#41751e', '#579526', '#72b532', '#94d34a', '#10b981', '#34d399',
      '#6ee7b7', '#a7f3d0', '#fcd34d', '#fde68a', '#fffbeb', '#0a1004',
    ],
  },
]

export function StatsCarousel() {
  return (
    <section className="section-y relative">
      <div className="container-x">
        <SectionHeading
          eyebrow="By the numbers"
          title={
            <>
              One pass.
              <br className="hidden sm:block" /> <span className="text-gradient">Every world.</span>
            </>
          }
          description="The library, the price and the players behind Pakistan's premium gaming subscription."
          align="center"
          className="mx-auto"
        />

        <Reveal className="mt-10 sm:mt-12">
          <div className="relative h-[460px] overflow-hidden rounded-4xl border border-white/[0.08] bg-bg-soft shadow-card sm:h-[540px] lg:h-[620px]">
            <WarpCarousel
              cards={STAT_CARDS}
              background="#07070D"
              ariaLabel="GameAura by the numbers"
              interval={4.2}
              step={1}
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
