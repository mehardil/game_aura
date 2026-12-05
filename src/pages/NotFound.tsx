import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, Gamepad2, Ghost, Home, Skull, Trophy } from 'lucide-react'
import { Seo } from '@/components/Seo'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  const reduce = useReducedMotion()

  return (
    <>
      <Seo title="404 — Game Over" path="/404" noindex />
      <section className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-28">
        <div className="absolute left-1/2 top-1/2 -z-10 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-purple/15 blur-[130px]" />
        <div className="absolute left-[20%] top-[30%] -z-10 h-52 w-52 animate-drift rounded-full bg-neon-pink/10 blur-[90px]" />
        <div className="noise absolute inset-0 -z-10 opacity-[0.05]" />

        <div className="container-x">
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <span className="eyebrow">
              <Skull className="h-3 w-3 text-neon-pink" /> Achievement unlocked: got lost
            </span>

            <div className="relative mt-8 select-none">
              <motion.p
                initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[clamp(7rem,26vw,16rem)] font-bold leading-none tracking-[-0.08em] text-transparent"
                style={{ WebkitTextStroke: '1.5px rgba(245,243,255,0.22)' }}
              >
                404
              </motion.p>
              <p className="pointer-events-none absolute inset-0 flex items-center justify-center font-display text-[clamp(7rem,26vw,16rem)] font-bold leading-none tracking-[-0.08em] text-gradient opacity-80 mix-blend-screen">
                404
              </p>
              <motion.span
                animate={reduce ? undefined : { y: [0, -14, 0], rotate: [0, 6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-4 top-2 text-neon-pink/70 sm:right-4"
              >
                <Ghost className="h-9 w-9" />
              </motion.span>
              <motion.span
                animate={reduce ? undefined : { y: [0, 12, 0], rotate: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -left-2 bottom-3 text-neon-cyan/60 sm:left-4"
              >
                <Gamepad2 className="h-8 w-8" />
              </motion.span>
            </div>

            <h1 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
              This level does not exist.
            </h1>
            <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-ink-muted">
              Either the link is broken, the page respawned somewhere else, or you found the one
              corner of GameAura without a game in it. Impressive, honestly.
            </p>

            <div className="mt-7 flex flex-col items-center gap-2.5 sm:flex-row">
              <Button to="/" size="lg">
                <Home className="h-4 w-4" /> Respawn at home
              </Button>
              <Button to="/games" size="lg" variant="secondary">
                <Gamepad2 className="h-4 w-4" /> Browse games
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-[10.5px] text-ink-faint">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5">
                <Trophy className="h-3 w-3 text-amber-300" /> Secret badge: Off the Map
              </span>
              <Link to="/#free-games" className="inline-flex items-center gap-1 transition hover:text-ink">
                <ArrowLeft className="h-3 w-3" /> Or grab today&apos;s free game
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
