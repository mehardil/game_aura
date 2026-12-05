import {
  CalendarDays,
  Infinity as InfinityIcon,
  MonitorSmartphone,
  ShieldCheck,
  Sparkles,
  Trophy,
  Wallet,
} from 'lucide-react'
import { images } from '@/data/images'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { SpotlightCard } from '@/components/ui/SpotlightCard'
import { cn } from '@/utils/cn'

const cards = [
  {
    icon: InfinityIcon,
    title: 'Unlimited games',
    copy: '500+ titles and counting. Free-to-play hits plus a rotating vault of premium blockbusters — all under one pass.',
    span: 'md:col-span-2',
    accent: '#8B5CF6',
  },
  {
    icon: CalendarDays,
    title: 'New games weekly',
    copy: 'Every week we drop new titles, seasonal events and bonus XP weekends. Your library never goes stale.',
    accent: '#22D3EE',
  },
  {
    icon: Wallet,
    title: 'Pay with JazzCash',
    copy: 'Local payments, no international card needed. JazzCash and Easypaisa supported at checkout.',
    accent: '#FB3B8C',
  },
  {
    icon: ShieldCheck,
    title: 'Cancel anytime',
    copy: 'No lock-in contracts. Two taps in your dashboard and auto-renew is off. Keep access till the period ends.',
    accent: '#4F7CFF',
  },
  {
    icon: MonitorSmartphone,
    title: 'Mobile + PC',
    copy: 'Start on your phone, finish on your laptop. XP, streak and cloud progress follow your account.',
    accent: '#F472B6',
  },
  {
    icon: Trophy,
    title: 'Exclusive rewards',
    copy: 'Daily streaks, XP levels, achievement badges, weekly tournaments and a spin wheel that actually pays out.',
    span: 'md:col-span-2',
    accent: '#22D3EE',
  },
]

export function WhyUs() {
  return (
    <section className="section-y relative">
      <div className="container-x">
        <SectionHeading
          eyebrow="Why GameAura"
          title={
            <>
              Built for gamers.
              <br className="hidden sm:block" /> Priced for <span className="text-gradient">Pakistan.</span>
            </>
          }
          description="We did not localise a global service. We built this from the ground up for how you actually play, pay and compete."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {cards.map((card, index) => {
            const Icon = card.icon
            return (
              <Reveal key={card.title} delay={index * 0.04} className={cn(card.span)}>
                <SpotlightCard className="flex h-full flex-col gap-4 p-6 sm:p-7">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl border"
                    style={{
                      color: card.accent,
                      borderColor: `${card.accent}33`,
                      background: `${card.accent}12`,
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold">{card.title}</h3>
                    <p className="mt-1.5 max-w-md text-[13px] leading-relaxed text-ink-muted">{card.copy}</p>
                  </div>
                  {index === 0 && (
                    <div className="mt-auto flex gap-2 pt-2">
                      {[images.hero.cardElden, images.hero.cardCyber, images.hero.cardForza, images.hero.cardApex].map(
                        (src, i) => (
                          <img
                            key={src}
                            src={src}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            className={cn(
                              'h-16 w-12 rounded-lg border border-white/10 object-cover sm:h-20 sm:w-16',
                              i === 3 && 'hidden sm:block',
                            )}
                          />
                        ),
                      )}
                      <div className="flex items-end pb-1">
                        <span className="font-display text-3xl font-semibold text-gradient">500+</span>
                      </div>
                    </div>
                  )}
                  {index === 5 && (
                    <div className="mt-auto flex flex-wrap gap-2 pt-2">
                      {['Daily streak', 'XP levels', 'Badges', 'Tournaments', 'Spin wheel'].map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] text-ink-soft"
                        >
                          <Sparkles className="mr-1 inline h-2.5 w-2.5 text-neon-cyan" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </SpotlightCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
