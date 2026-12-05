import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ArrowLeft, ArrowRight, RefreshCw, WifiOff } from 'lucide-react'
import type { Game } from '@/types'
import { getFreeGames } from '@/services/freeToGame'
import { freeFallbackGames } from '@/data/games'
import { GameCard } from '@/components/ui/GameCard'
import { GameCardSkeleton } from '@/components/ui/Skeleton'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'

export function FreeGames() {
  const [games, setGames] = useState<Game[]>(() => freeFallbackGames.slice(0, 12))
  const [loading, setLoading] = useState(false)
  const [fallback, setFallback] = useState(false)
  const [offline, setOffline] = useState(false)
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    dragFree: true,
    containScroll: 'trimSnaps',
  })
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)

  const load = useCallback(async (force = false) => {
    if (force) setLoading(true)
    const result = await getFreeGames(force)
    setGames(result.games.slice(0, 12))
    setFallback(result.source === 'fallback')
    setOffline(result.offline)
    setLoading(false)
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  useEffect(() => {
    if (!emblaApi) return
    const update = () => {
      setCanPrev(emblaApi.canScrollPrev())
      setCanNext(emblaApi.canScrollNext())
    }
    update()
    emblaApi.on('select', update)
    emblaApi.on('reInit', update)
    return () => {
      emblaApi.off('select', update)
      emblaApi.off('reInit', update)
    }
  }, [emblaApi])

  return (
    <section id="free-games" className="section-y relative scroll-mt-24">
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Free games · zero rupees"
            title={
              <>
                Play free. <span className="text-gradient">Right now.</span>
              </>
            }
            description="A fresh lineup pulled from the live free-to-play catalogue. No card, no subscription — just hit get and start playing."
          />
          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              disabled={!canPrev}
              aria-label="Previous free games"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-ink transition hover:border-white/25 hover:bg-white/[0.08] disabled:opacity-30"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              disabled={!canNext}
              aria-label="Next free games"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-ink transition hover:border-white/25 hover:bg-white/[0.08] disabled:opacity-30"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {(fallback || offline) && (
          <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-amber-400/20 bg-amber-500/[0.06] px-4 py-3 text-[12px] text-amber-200/90">
            <WifiOff className="h-4 w-4 shrink-0" />
            <p className="flex-1">
              Live feed is taking a breather. You&apos;re seeing our curated picks — everything
              still plays.
            </p>
            <button
              type="button"
              onClick={() => void load(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 text-[11px] font-medium text-ink transition hover:bg-white/5"
            >
              <RefreshCw className="h-3 w-3" /> Retry
            </button>
          </div>
        )}

        <div className="relative mt-9">
          <div ref={emblaRef} className="overflow-hidden">
            <div className="-ml-4 flex cursor-grab touch-pan-y active:cursor-grabbing">
              {loading
                ? Array.from({ length: 4 }).map((_, index) => (
                    <div
                      key={index}
                      className="min-w-0 shrink-0 basis-[84%] pl-4 xs:basis-[68%] sm:basis-[46%] lg:basis-[32%] xl:basis-[25%]"
                    >
                      <GameCardSkeleton />
                    </div>
                  ))
                : games.map((game, index) => (
                    <div
                      key={`${game.id}-${game.slug}`}
                      className="min-w-0 shrink-0 basis-[84%] pl-4 xs:basis-[68%] sm:basis-[46%] lg:basis-[32%] xl:basis-[25%]"
                    >
                      <GameCard game={game} priority={index < 2} />
                    </div>
                  ))}
            </div>
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-16 bg-gradient-to-l from-bg to-transparent lg:block" />
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-[11px] text-ink-faint">
            Live catalogue courtesy of{' '}
            <a
              href="https://www.freetogame.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-white/20 underline-offset-2 transition hover:text-ink"
            >
              FreeToGame
            </a>
            . Free-to-play titles remain free outside GameAura.
          </p>
          <Button to="/games" variant="ghost" size="sm" className={cn('shrink-0')}>
            Explore all games <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
