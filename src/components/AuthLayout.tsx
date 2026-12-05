import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Check, Sparkles, Star } from 'lucide-react'
import { images } from '@/data/images'
import { Logo } from '@/components/Logo'

interface AuthLayoutProps {
  badge: string
  title: ReactNode
  subtitle: string
  children: ReactNode
  footer: ReactNode
}

const proofs = ['500+ games included', 'Pay with JazzCash', 'Cancel anytime']

export function AuthLayout({ badge, title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="absolute -left-24 top-20 h-80 w-80 rounded-full bg-neon-purple/20 blur-[120px]" />
      <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-neon-pink/15 blur-[130px]" />

      <div className="container-x relative flex min-h-screen flex-col py-7">
        <div className="flex items-center justify-between">
          <Logo />
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-[12px] text-ink-soft transition hover:bg-white/[0.07] hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to home
          </Link>
        </div>

        <div className="grid flex-1 items-center gap-14 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div className="hidden lg:block">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="eyebrow">
                <Sparkles className="h-3 w-3 text-neon-cyan" />
                Level up your library
              </span>
              <h2 className="mt-6 max-w-lg font-display text-5xl font-semibold leading-[0.98] tracking-[-0.04em] xl:text-6xl">
                One pass.
                <br />
                <span className="text-gradient">Every world.</span>
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink-muted">
                Join 12,000+ Pakistani gamers unlocking free-to-play hits, premium blockbusters
                and weekly drops for the price of one coffee a week.
              </p>

              <ul className="mt-7 space-y-3">
                {proofs.map((proof) => (
                  <li key={proof} className="flex items-center gap-2.5 text-[13px] text-ink-soft">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
                      <Check className="h-3 w-3" />
                    </span>
                    {proof}
                  </li>
                ))}
              </ul>

              <div className="relative mt-12 h-56 max-w-md">
                <motion.div
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute left-0 top-0 w-52 overflow-hidden rounded-2xl border border-white/10 shadow-card"
                >
                  <img src={images.hero.cardElden} alt="" className="h-32 w-full object-cover" />
                  <div className="bg-[#0c0c16] p-3">
                    <p className="text-[11px] font-semibold text-ink">Elden Ring</p>
                    <p className="text-[9px] text-ink-faint">Premium vault · Included</p>
                  </div>
                </motion.div>
                <motion.div
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                  className="absolute left-28 top-16 w-52 overflow-hidden rounded-2xl border border-neon-purple/30 shadow-glow"
                >
                  <img src={images.hero.cardCyber} alt="" className="h-32 w-full object-cover" />
                  <div className="bg-[#0c0c16] p-3">
                    <p className="text-[11px] font-semibold text-ink">Cyberpunk 2077</p>
                    <p className="flex items-center gap-1 text-[9px] text-ink-faint">
                      <Star className="h-2.5 w-2.5 fill-amber-300 text-amber-300" /> 4.7 · Included
                    </p>
                  </div>
                </motion.div>
                <div className="absolute bottom-0 right-0 rounded-2xl border border-white/10 bg-[#0c0c16]/90 px-4 py-3 backdrop-blur">
                  <p className="font-display text-2xl font-semibold text-gradient">12,430</p>
                  <p className="text-[9px] uppercase tracking-wider text-ink-faint">Playing now</p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="card-glow rounded-[2rem] border border-white/[0.08] bg-[#0a0a13]/85 p-6 shadow-card backdrop-blur-2xl sm:p-8">
              <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-neon-cyan">
                {badge}
              </span>
              <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                {title}
              </h1>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink-muted">{subtitle}</p>
              <div className="mt-7">{children}</div>
              <div className="mt-6 border-t border-white/[0.07] pt-5 text-center text-[12.5px] text-ink-muted">
                {footer}
              </div>
            </div>
            <p className="mt-4 text-center text-[10.5px] text-ink-faint">
              Protected by GameAura · Demo authentication for this build
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
