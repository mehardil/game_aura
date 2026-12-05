import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Lock, Sparkles } from 'lucide-react'
import { premiumGames } from '@/data/games'
import { GENRES } from '@/config/site'
import { useAuth } from '@/context/AuthContext'
import { GameCard } from '@/components/ui/GameCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'

const filters = ['All', ...GENRES]

export function PremiumCollection() {
  const [filter, setFilter] = useState<string>('All')
  const [visible, setVisible] = useState(8)
  const { isSubscribed } = useAuth()

  const filtered = useMemo(() => {
    if (filter === 'All') return premiumGames
    return premiumGames.filter((game) => game.genre === filter)
  }, [filter])

  useEffect(() => {
    setVisible(8)
  }, [filter])

  return (
    <section id="vault" className="section-y relative scroll-mt-24">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="The premium vault"
            title={
              <>
                Games you&apos;d normally
                <br className="hidden sm:block" /> pay <span className="text-gradient">Rs 8,000</span> for.
              </>
            }
            description="Big-budget worlds, included in your pass. The vault rotates monthly — every locked title below is one subscription away."
          />
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            {!isSubscribed && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-neon-pink/25 bg-neon-pink/10 px-3 py-1.5 text-[11px] font-medium text-neon-pink">
                <Lock className="h-3 w-3" /> Subscribers only
              </span>
            )}
            <Button to="/pricing" variant="secondary" size="md">
              <Sparkles className="h-4 w-4" /> Unlock the vault
            </Button>
          </div>
        </div>

        <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-1">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={cn(
                'shrink-0 rounded-full border px-4 py-2 text-[12px] font-medium transition-all',
                filter === item
                  ? 'border-transparent bg-neon-gradient text-[#08060f] shadow-glow'
                  : 'border-white/10 bg-white/[0.03] text-ink-muted hover:border-white/20 hover:text-ink',
              )}
            >
              {item}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-7 grid grid-cols-1 gap-4 xs:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.slice(0, visible).map((game) => (
              <motion.div
                key={game.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
              >
                <GameCard game={game} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.02] py-16 text-center">
            <p className="font-display text-xl font-semibold">No vault titles in that genre yet.</p>
            <p className="mt-2 text-sm text-ink-muted">Switch a filter — new drops land weekly.</p>
          </div>
        )}

        <div className="mt-8 flex flex-col items-center justify-center gap-3">
          {visible < filtered.length && (
            <Button variant="outline" size="md" onClick={() => setVisible((prev) => prev + 8)}>
              Reveal all {filtered.length} vault games
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
          <p className="text-[11px] text-ink-faint">
            {isSubscribed
              ? 'Your pass is active — every lock is already open.'
              : 'Subscribe once, unlock everything. Rs 800/month, cancel anytime.'}
          </p>
        </div>
      </div>
    </section>
  )
}
