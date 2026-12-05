import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronDown,
  Gamepad2,
  LayoutGrid,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  WifiOff,
} from 'lucide-react'
import type { Game } from '@/types'
import { GENRES } from '@/config/site'
import { premiumGames, freeFallbackGames } from '@/data/games'
import { images } from '@/data/images'
import { getFreeGames } from '@/services/freeToGame'
import { GameCard } from '@/components/ui/GameCard'
import { GameCardSkeleton } from '@/components/ui/Skeleton'
import { Button } from '@/components/ui/Button'
import { Seo } from '@/components/Seo'
import { cn } from '@/utils/cn'

type Sort = 'popular' | 'rating' | 'newest' | 'az'
type Access = 'all' | 'free' | 'premium'

const sortOptions: { value: Sort; label: string }[] = [
  { value: 'popular', label: 'Most popular' },
  { value: 'rating', label: 'Top rated' },
  { value: 'newest', label: 'Newest first' },
  { value: 'az', label: 'A → Z' },
]

export default function Games() {
  const [freeGames, setFreeGames] = useState<Game[]>(freeFallbackGames)
  const [loading, setLoading] = useState(false)
  const [offline, setOffline] = useState(false)
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const [genre, setGenre] = useState('All')
  const [access, setAccess] = useState<Access>('all')
  const [sort, setSort] = useState<Sort>('popular')
  const [visible, setVisible] = useState(12)
  const sentinelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let active = true
    void getFreeGames().then((result) => {
      if (!active) return
      setFreeGames(result.games)
      setOffline(result.offline)
      setLoading(false)
    })
    return () => {
      active = false
    }
  }, [])

  const allGames = useMemo(() => {
    const seen = new Set(premiumGames.map((game) => game.slug))
    return [...premiumGames, ...freeGames.filter((game) => !seen.has(game.slug))]
  }, [freeGames])

  const filtered = useMemo(() => {
    const needle = deferredQuery.trim().toLowerCase()
    const result = allGames.filter((game) => {
      if (genre !== 'All' && game.genre !== genre) return false
      if (access === 'free' && !game.free) return false
      if (access === 'premium' && game.free) return false
      if (!needle) return true
      return [game.title, game.genre, game.developer, game.publisher, game.shortDescription]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(needle))
    })

    switch (sort) {
      case 'rating':
        return [...result].sort((a, b) => b.rating - a.rating)
      case 'newest':
        return [...result].sort(
          (a, b) => new Date(b.releaseDate ?? 0).getTime() - new Date(a.releaseDate ?? 0).getTime(),
        )
      case 'az':
        return [...result].sort((a, b) => a.title.localeCompare(b.title))
      default:
        return [...result].sort((a, b) => b.players - a.players)
    }
  }, [allGames, deferredQuery, genre, access, sort])

  useEffect(() => {
    setVisible(12)
  }, [deferredQuery, genre, access, sort])

  useEffect(() => {
    const node = sentinelRef.current
    if (!node || loading) return
    if (visible >= filtered.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible((prev) => Math.min(prev + 8, filtered.length))
        }
      },
      { rootMargin: '420px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [loading, visible, filtered.length])

  const reset = () => {
    setQuery('')
    setGenre('All')
    setAccess('all')
    setSort('popular')
  }

  const hasFilters = query || genre !== 'All' || access !== 'all' || sort !== 'popular'

  return (
    <>
      <Seo
        title="Games Library — 500+ Free & Premium Games"
        description="Search hundreds of free-to-play and premium games on GameAura. Filter by genre, platform and access, then jump straight into your next world."
        path="/games"
        image={images.page.games}
      />

      <section className="relative overflow-hidden pb-10 pt-32 sm:pt-36">
        <div className="absolute inset-0 -z-10">
          <img
            src={images.page.games}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-bg/40 via-bg/80 to-bg" />
        </div>
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="text-[11px] text-ink-faint">
            <Link to="/" className="transition hover:text-ink">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-ink-soft">Games</span>
          </nav>

          <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="eyebrow">
                <LayoutGrid className="h-3 w-3 text-neon-cyan" />
                The full library
              </span>
              <h1 className="mt-4 font-display text-[clamp(2.8rem,7vw,5.5rem)] font-semibold leading-[0.92] tracking-[-0.04em]">
                FIND YOUR
                <br />
                <span className="text-gradient">NEXT WORLD.</span>
              </h1>
              <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-ink-muted sm:text-[15px]">
                {allGames.length}+ titles across free-to-play and premium. Filter it down, hit
                play, disappear for six hours.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="rounded-full border border-emerald-400/20 bg-emerald-500/[0.08] px-3 py-1.5 text-[11px] text-emerald-300">
                {allGames.filter((game) => game.free).length}+ free to play
              </span>
              <span className="rounded-full border border-neon-pink/20 bg-neon-pink/[0.08] px-3 py-1.5 text-[11px] text-neon-pink">
                {premiumGames.length}+ premium included
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] text-ink-soft">
                Updated weekly
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="relative pb-24">
        <div className="container-x">
          <div className="sticky top-[76px] z-30 rounded-3xl border border-white/[0.08] bg-[#08080f]/85 p-3.5 shadow-card backdrop-blur-2xl sm:p-4">
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
                  <label htmlFor="game-search" className="sr-only">
                    Search games
                  </label>
                  <input
                    id="game-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search titles, genres, studios…"
                    className="input-field h-11 py-0 pl-11 text-[13px]"
                  />
                </div>

                <div className="flex gap-2.5">
                  <div className="relative flex-1 sm:w-44 sm:flex-none">
                    <label htmlFor="sort" className="sr-only">
                      Sort games
                    </label>
                    <select
                      id="sort"
                      value={sort}
                      onChange={(event) => setSort(event.target.value as Sort)}
                      className="input-field h-11 appearance-none py-0 pr-9 text-[12px]"
                    >
                      {sortOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-faint" />
                  </div>

                  <div className="relative flex-1 sm:w-40 sm:flex-none">
                    <label htmlFor="access" className="sr-only">
                      Access type
                    </label>
                    <select
                      id="access"
                      value={access}
                      onChange={(event) => setAccess(event.target.value as Access)}
                      className="input-field h-11 appearance-none py-0 pr-9 text-[12px]"
                    >
                      <option value="all">All access</option>
                      <option value="free">Free to play</option>
                      <option value="premium">Premium vault</option>
                    </select>
                    <SlidersHorizontal className="pointer-events-none absolute right-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-faint" />
                  </div>
                </div>
              </div>

              <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
                {['All', ...GENRES].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setGenre(item)}
                    className={cn(
                      'shrink-0 rounded-full border px-3.5 py-1.5 text-[11.5px] font-medium transition',
                      genre === item
                        ? 'border-transparent bg-neon-gradient text-[#08060f]'
                        : 'border-white/10 bg-white/[0.03] text-ink-muted hover:border-white/20 hover:text-ink',
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {offline && (
            <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-amber-400/20 bg-amber-500/[0.06] px-4 py-3 text-[12px] text-amber-200/90">
              <WifiOff className="h-4 w-4 shrink-0" />
              Live catalogue unavailable — showing our curated offline selection.
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[12px] text-ink-muted">
              <span className="font-semibold text-ink">{filtered.length}</span> games
              {genre !== 'All' && <span> in {genre}</span>}
              {deferredQuery && <span> matching “{deferredQuery}”</span>}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 text-[11px] text-ink-muted transition hover:text-ink"
              >
                <RotateCcw className="h-3 w-3" /> Reset filters
              </button>
            )}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 xs:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {loading
              ? Array.from({ length: 8 }).map((_, index) => <GameCardSkeleton key={index} />)
              : filtered.slice(0, visible).map((game, index) => (
                  <motion.div
                    key={game.slug}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: Math.min(index, 7) * 0.035 }}
                  >
                    <GameCard game={game} priority={index < 4} />
                  </motion.div>
                ))}
          </div>

          {!loading && filtered.length === 0 && (
            <div className="mt-8 flex flex-col items-center rounded-3xl border border-white/[0.08] bg-white/[0.02] px-6 py-20 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-ink-faint">
                <Gamepad2 className="h-7 w-7" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-semibold">No worlds found</h2>
              <p className="mt-2 max-w-md text-[13px] leading-relaxed text-ink-muted">
                That filter combo is rarer than a legendary drop. Try another genre or clear the
                search.
              </p>
              <Button onClick={reset} variant="secondary" size="md" className="mt-6">
                <RotateCcw className="h-4 w-4" /> Clear filters
              </Button>
            </div>
          )}

          {!loading && visible < filtered.length && (
            <div ref={sentinelRef} className="mt-10 flex justify-center">
              <Button
                onClick={() => setVisible((prev) => Math.min(prev + 8, filtered.length))}
                variant="outline"
                size="md"
              >
                Load more games
                <ChevronDown className="h-4 w-4" />
              </Button>
            </div>
          )}

          {!loading && filtered.length > 0 && visible >= filtered.length && (
            <div className="mt-12 flex flex-col items-center gap-3 text-center">
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-ink-faint">
                <Sparkles className="h-3 w-3 text-neon-purple" /> You reached the end
              </span>
              <p className="max-w-sm text-[12px] text-ink-muted">
                New titles drop every week. Start a pass to unlock the premium vault.
              </p>
              <Button to="/pricing" size="md" variant="secondary" className="mt-1">
                Unlock everything
              </Button>
            </div>
          )}

          <AnimatePresence>
            {loading && (
              <motion.p
                exit={{ opacity: 0 }}
                className="mt-6 text-center text-[11px] text-ink-faint"
              >
                Pulling the live catalogue…
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  )
}
