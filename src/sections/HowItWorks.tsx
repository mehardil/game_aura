import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CreditCard, Gamepad2, Unlock, Zap } from 'lucide-react'
import { howItWorks } from '@/data/content'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/utils/cn'

gsap.registerPlugin(ScrollTrigger)

const iconMap = {
  CreditCard,
  Unlock,
  Gamepad2,
} as const

export function HowItWorks() {
  const rootRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const trigger = ScrollTrigger.create({
        trigger: rootRef.current,
        start: 'top 62%',
        end: 'bottom 82%',
        scrub: 0.6,
        onUpdate: (self) => {
          const progress = Math.max(0.02, self.progress)
          if (lineRef.current) {
            lineRef.current.style.transform = `scaleY(${progress})`
          }
          setActive(self.progress < 0.34 ? 0 : self.progress < 0.68 ? 1 : 2)
        },
      })
      return () => trigger.kill()
    })

    return () => mm.revert()
  }, [])

  return (
    <section className="section-y relative overflow-hidden">
      <div className="container-x">
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              From payment to play
              <br className="hidden sm:block" /> in <span className="text-gradient">60 seconds.</span>
            </>
          }
          description="No downloads, no activation keys, no waiting. Three steps between you and your next world."
        />

        <div ref={rootRef} className="relative mt-12 hidden lg:block lg:h-[240vh]">
          <div className="sticky top-24 flex min-h-[calc(100vh-8rem)] items-center">
            <div className="grid w-full grid-cols-12 items-center gap-14">
              <div className="col-span-5">
                <div className="rounded-4xl border border-white/[0.08] bg-white/[0.025] p-8 backdrop-blur">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-faint">
                    Average setup
                  </p>
                  <p className="mt-3 font-display text-[7rem] font-semibold leading-none tracking-tighter text-gradient">
                    60<span className="text-4xl">s</span>
                  </p>
                  <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-ink-muted">
                    The average Pakistani gamer goes from JazzCash to their first match in under a
                    minute. No card required.
                  </p>
                  <div className="mt-7 grid grid-cols-2 gap-4">
                    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                      <p className="font-display text-2xl font-semibold">500+</p>
                      <p className="mt-1 text-[10px] uppercase tracking-wider text-ink-faint">Titles unlocked</p>
                    </div>
                    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                      <p className="font-display text-2xl font-semibold">0</p>
                      <p className="mt-1 text-[10px] uppercase tracking-wider text-ink-faint">Hidden fees</p>
                    </div>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1.5 text-[11px] text-emerald-300">
                    <Zap className="h-3.5 w-3.5" />
                    Instant activation
                  </div>
                </div>
              </div>

              <div className="relative col-span-7">
                <div className="absolute left-[27px] top-2 h-[calc(100%-1rem)] w-px bg-white/[0.09]" />
                <div
                  ref={lineRef}
                  className="absolute left-[27px] top-2 z-0 h-[calc(100%-1rem)] w-px origin-top bg-gradient-to-b from-neon-purple via-neon-cyan to-neon-pink shadow-[0_0_18px_rgba(139,92,246,0.8)]"
                  style={{ transform: 'scaleY(0.02)' }}
                />

                <div className="space-y-12">
                  {howItWorks.map((step, index) => {
                    const Icon = iconMap[step.icon as keyof typeof iconMap]
                    const isActive = active >= index
                    return (
                      <div
                        key={step.step}
                        className={cn(
                          'relative flex gap-7 pl-0 transition-all duration-500',
                          isActive ? 'opacity-100' : 'opacity-35',
                        )}
                      >
                        <div
                          className={cn(
                            'relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border bg-bg-card transition-all duration-500',
                            isActive
                              ? 'border-neon-purple/40 text-neon-cyan shadow-[0_0_30px_-8px_rgba(139,92,246,0.7)]'
                              : 'border-white/10 text-ink-faint',
                          )}
                        >
                          <Icon className="h-6 w-6" />
                        </div>
                        <div className="pt-0.5">
                          <span className="font-display text-[10px] font-bold uppercase tracking-[0.24em] text-ink-faint">
                            Step {step.step}
                          </span>
                          <h3 className="mt-1.5 font-display text-2xl font-semibold">{step.title}</h3>
                          <p className="mt-2 max-w-md text-[13.5px] leading-relaxed text-ink-muted">
                            {step.copy}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative mt-10 space-y-4 lg:hidden">
          <div className="absolute bottom-6 left-6 top-6 w-px bg-gradient-to-b from-neon-purple via-neon-cyan to-neon-pink opacity-50" />
          {howItWorks.map((step, index) => {
            const Icon = iconMap[step.icon as keyof typeof iconMap]
            return (
              <Reveal key={step.step} delay={index * 0.06}>
                <div className="relative flex gap-5 rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5">
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-neon-purple/30 bg-bg-card text-neon-cyan">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink-faint">
                      Step {step.step}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-semibold">{step.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-ink-muted">{step.copy}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
