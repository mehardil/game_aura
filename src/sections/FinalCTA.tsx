import { useEffect, useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Clock3, PartyPopper, Sparkles, Star } from 'lucide-react'
import { images } from '@/data/images'
import { Button } from '@/components/ui/Button'
import { Magnetic } from '@/components/ui/Magnetic'

const pad = (value: number) => String(Math.max(0, value)).padStart(2, '0')

export function FinalCTA() {
  const reduce = useReducedMotion()
  const target = useMemo(() => {
    const now = new Date()
    return new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59).getTime()
  }, [])
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const delta = Math.max(0, target - now)
  const days = Math.floor(delta / 86_400_000)
  const hours = Math.floor((delta / 3_600_000) % 24)
  const minutes = Math.floor((delta / 60_000) % 60)
  const seconds = Math.floor((delta / 1000) % 60)
  const blocks = [
    { label: 'Days', value: pad(days) },
    { label: 'Hours', value: pad(hours) },
    { label: 'Mins', value: pad(minutes) },
    { label: 'Secs', value: pad(seconds) },
  ]

  return (
    <section className="relative overflow-hidden pb-20 pt-6 md:pb-28">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2.25rem] border border-white/[0.09] px-5 py-14 sm:px-10 sm:py-20 lg:px-16">
          <img
            src={images.cta}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(7,7,13,0.72),#07070d_75%)]" />
          <div className="absolute -left-16 top-0 h-72 w-72 animate-drift rounded-full bg-neon-purple/30 blur-[100px]" />
          <div className="absolute -right-10 bottom-0 h-72 w-72 animate-drift rounded-full bg-neon-pink/20 blur-[110px] [animation-delay:-8s]" />
          <div className="noise absolute inset-0 opacity-[0.05]" />

          <div className="relative mx-auto max-w-4xl text-center">
            <motion.span
              initial={reduce ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-soft backdrop-blur"
            >
              <PartyPopper className="h-3.5 w-3.5 text-neon-pink" />
              Season 04 offer
            </motion.span>

            <motion.h2
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-6 font-display text-[clamp(2.6rem,7vw,5.6rem)] font-semibold leading-[0.94] tracking-[-0.04em]"
            >
              YOUR NEXT WORLD
              <br />
              IS <span className="text-gradient text-shadow-glow">ONE TAP AWAY.</span>
            </motion.h2>

            <p className="mx-auto mt-5 max-w-xl text-[14px] leading-relaxed text-ink-muted sm:text-[15px]">
              Join 12,000+ Pakistani gamers already inside. 500+ games, weekly drops and a squad
              that actually shows up.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
              {blocks.map((block) => (
                <div
                  key={block.label}
                  className="min-w-[68px] rounded-2xl border border-white/10 bg-black/35 px-3 py-2.5 backdrop-blur sm:min-w-[80px] sm:px-4"
                >
                  <p className="font-display text-2xl font-semibold tabular-nums sm:text-3xl">{block.value}</p>
                  <p className="mt-0.5 text-[9px] uppercase tracking-[0.18em] text-ink-faint">{block.label}</p>
                </div>
              ))}
              <span className="ml-1 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-ink-faint">
                <Clock3 className="h-3 w-3" /> Offer ends
              </span>
            </div>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Magnetic strength={0.16} className="w-full sm:w-auto">
                <Button to="/pricing" size="lg" className="w-full sm:w-auto">
                  <Sparkles className="h-4 w-4" /> Start for Rs 800/month
                </Button>
              </Magnetic>
              <Button to="/games" size="lg" variant="secondary" className="w-full sm:w-auto">
                Explore the library <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[10.5px] text-ink-faint">
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-3 w-3 fill-amber-300 text-amber-300" /> 4.9/5 rating
              </span>
              <span className="h-1 w-1 rounded-full bg-ink-faint/50" />
              <span>JazzCash checkout</span>
              <span className="h-1 w-1 rounded-full bg-ink-faint/50" />
              <span>Cancel anytime</span>
              <span className="h-1 w-1 rounded-full bg-ink-faint/50" />
              <span>Instant access</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
