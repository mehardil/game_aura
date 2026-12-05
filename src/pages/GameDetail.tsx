import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  motion,
  useScroll,
  useTransform,
} from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Gamepad2,
  Globe,
  HardDrive,
  Heart,
  Lock,
  Monitor,
  Play,
  Share2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Users,
  X,
  Youtube,
} from 'lucide-react'
import type { Game } from '@/types'
import { getGameBySlug } from '@/services/freeToGame'
import { mockGames } from '@/data/games'
import { images } from '@/data/images'
import { planById, siteConfig, whatsappLink } from '@/config/site'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'
import { useFavorites } from '@/hooks/useFavorites'
import { useRecentlyPlayed } from '@/hooks/useRecentlyPlayed'
import { useEngagement } from '@/hooks/useEngagement'
import { Seo } from '@/components/Seo'
import { GameCard } from '@/components/ui/GameCard'
import { Button } from '@/components/ui/Button'
import { CountUp } from '@/components/ui/CountUp'
import { Modal } from '@/components/ui/Modal'
import { Reveal } from '@/components/ui/Reveal'
import { Skeleton } from '@/components/ui/Skeleton'
import { cn, formatDate, formatNumber } from '@/utils/cn'

type Tab = 'about' | 'features' | 'requirements'

const platformIcon = (platform: string) => {
  if (platform === 'Browser') return Globe
  if (platform === 'Mobile') return Smartphone
  return Monitor
}

export default function GameDetail() {
  const { slug = '' } = useParams()
  const { isSubscribed, user } = useAuth()
  const { toast } = useToast()
  const favorites = useFavorites()
  const recent = useRecentlyPlayed()
  const { addXp } = useEngagement({ favoritesCount: favorites.count })
  const [game, setGame] = useState<Game | null>(null)
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState<Tab>('about')
  const [subscribeOpen, setSubscribeOpen] = useState(false)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const heroRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.16])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 50])

  useEffect(() => {
    let active = true
    setLoading(true)
    setGame(null)
    void getGameBySlug(slug).then((result) => {
      if (!active) return
      setGame(result)
      setLoading(false)
    })
    return () => {
      active = false
    }
  }, [slug])

  useEffect(() => {
    setTab('about')
    setLightbox(null)
  }, [slug])

  const gallery = useMemo(() => {
    if (!game) return []
    return Array.from(new Set([...game.screenshots, ...images.shotPool])).slice(0, 5)
  }, [game])

  const related = useMemo(() => {
    if (!game) return []
    return mockGames
      .filter((item) => item.slug !== game.slug && item.genre === game.genre)
      .concat(mockGames.filter((item) => item.slug !== game.slug && item.genre !== game.genre))
      .slice(0, 8)
  }, [game])

  useEffect(() => {
    if (lightbox === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        setLightbox((prev) => (prev === null ? null : (prev + 1) % gallery.length))
      }
      if (event.key === 'ArrowLeft') {
        setLightbox((prev) => (prev === null ? null : (prev - 1 + gallery.length) % gallery.length))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox, gallery.length])

  const jsonLd = useMemo(() => {
    if (!game) return undefined
    return {
      '@context': 'https://schema.org',
      '@type': 'VideoGame',
      name: game.title,
      description: game.description,
      image: game.thumbnail,
      genre: game.genre,
      gamePlatform: game.platforms,
      datePublished: game.releaseDate,
      publisher: game.publisher,
      author: game.developer,
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: game.rating,
        bestRating: 5,
        ratingCount: Math.round(game.players / 8),
      },
      offers: {
        '@type': 'Offer',
        price: game.free ? 0 : 800,
        priceCurrency: 'PKR',
        availability: 'https://schema.org/InStock',
      },
    }
  }, [game])

  const locked = Boolean(game && !game.free && !isSubscribed)

  const handlePlay = () => {
    if (!game) return
    if (locked) {
      setSubscribeOpen(true)
      return
    }
    recent.add(game)
    addXp(15)
    if (game.gameUrl && game.free) {
      toast(`Opening ${game.title} in a new tab.`, 'info')
      window.open(game.gameUrl, '_blank', 'noopener,noreferrer')
      return
    }
    toast(`Launching ${game.title}. Your session is ready.`, 'success')
  }

  const handleFavorite = () => {
    if (!game) return
    const added = favorites.toggle(game)
    toast(added ? `${game.title} saved to favourites.` : `${game.title} removed from favourites.`, added ? 'success' : 'info')
  }

  const handleShare = async () => {
    if (!game) return
    const url = typeof window !== 'undefined' ? window.location.href : siteConfig.url
    try {
      if (navigator.share) {
        await navigator.share({ title: game.title, text: `Play ${game.title} on GameAura`, url })
      } else {
        await navigator.clipboard.writeText(url)
        toast('Game link copied. Send it to the squad.', 'success')
      }
    } catch {
      /* user dismissed share sheet */
    }
  }

  if (loading) {
    return (
      <>
        <Seo title="Loading game — GameAura" noindex />
        <div className="container-x pb-24 pt-28">
          <Skeleton className="h-[52vh] w-full rounded-4xl" />
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="space-y-4">
              <Skeleton className="h-10 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="mt-6 aspect-video w-full rounded-3xl" />
            </div>
            <Skeleton className="h-80 w-full rounded-3xl" />
          </div>
        </div>
      </>
    )
  }

  if (!game) {
    return (
      <>
        <Seo title="Game not found — GameAura" noindex />
        <section className="container-x flex min-h-[70vh] flex-col items-center justify-center py-28 text-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.04] text-ink-faint">
            <Gamepad2 className="h-9 w-9" />
          </span>
          <h1 className="mt-6 font-display text-4xl font-semibold">This world is missing.</h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
            The game may have been removed from the live catalogue, or the link is wrong. The
            library still has 500+ others waiting.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button to="/games" size="lg">
              <Gamepad2 className="h-4 w-4" /> Back to library
            </Button>
            <Button to="/" size="lg" variant="secondary">
              <ArrowLeft className="h-4 w-4" /> Home
            </Button>
          </div>
        </section>
      </>
    )
  }

  const plan = planById('monthly')
  const trailerId = game.trailerYouTubeId ?? siteConfig.defaultTrailerId
  const trailerSearch = `https://www.youtube.com/results?search_query=${encodeURIComponent(
    `${game.title} gameplay trailer`,
  )}`
  const paragraphs = game.description
    .split(/(?<=\.)\s+(?=[A-Z])/)
    .reduce<string[]>((acc, sentence) => {
      const last = acc[acc.length - 1]
      if (last && last.length < 260) {
        acc[acc.length - 1] = `${last} ${sentence}`
      } else {
        acc.push(sentence)
      }
      return acc
    }, [])

  return (
    <>
      <Seo
        title={`${game.title} — ${game.free ? 'Play Free' : 'Premium'} Game`}
        description={game.shortDescription}
        image={game.thumbnail}
        path={`/game/${game.slug}`}
        type="product"
        jsonLd={jsonLd}
      />

      <section ref={heroRef} className="relative overflow-hidden pb-8 pt-24 sm:pt-28">
        <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0 -z-10">
          <img
            src={game.banner ?? game.thumbnail}
            alt={`${game.title} cinematic banner`}
            className="h-full w-full object-cover opacity-45"
          />
        </motion.div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-bg/55 via-bg/75 to-bg" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_30%,rgba(139,92,246,0.18),transparent_55%)]" />
        <div className="noise absolute inset-0 -z-10 opacity-[0.04]" />

        <div className="container-x">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[11px] text-ink-faint">
            <Link to="/" className="transition hover:text-ink">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link to="/games" className="transition hover:text-ink">
              Games
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-ink-soft">{game.title}</span>
          </nav>

          <motion.div style={{ y: contentY }} className="mt-12 max-w-4xl pb-4 sm:mt-20">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/90 backdrop-blur">
                {game.genre}
              </span>
              {game.free ? (
                <span className="rounded-full border border-emerald-400/25 bg-emerald-500/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-300 backdrop-blur">
                  Free to play
                </span>
              ) : (
                <span className="rounded-full border border-neon-pink/30 bg-pink-500/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-neon-pink backdrop-blur">
                  {isSubscribed ? 'Included in pass' : 'Premium vault'}
                </span>
              )}
              {game.featured && (
                <span className="rounded-full border border-neon-cyan/25 bg-cyan-500/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-neon-cyan backdrop-blur">
                  <Sparkles className="mr-1 inline h-3 w-3" />
                  Featured
                </span>
              )}
            </div>

            <h1 className="mt-5 font-display text-[clamp(2.8rem,7.5vw,6rem)] font-semibold leading-[0.9] tracking-[-0.045em]">
              {game.title}
            </h1>

            <p className="mt-5 max-w-2xl text-[14px] leading-relaxed text-ink-soft sm:text-[15px]">
              {game.shortDescription}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-[12px] text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
                <span className="font-semibold text-ink">{game.rating.toFixed(1)}</span> / 5
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5" /> {formatNumber(game.players)} players
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5" /> {formatDate(game.releaseDate)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                {game.platforms.map((platform) => {
                  const Icon = platformIcon(platform)
                  return <Icon key={platform} className="h-3.5 w-3.5" />
                })}
                {game.platforms.join(' · ')}
              </span>
            </div>

            <div className="mt-7 flex gap-2.5 lg:hidden">
              <Button onClick={handlePlay} size="lg" className="flex-1">
                {locked ? <Lock className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
                {locked ? 'Unlock with pass' : game.free ? 'Play for free' : 'Play now'}
              </Button>
              <button
                type="button"
                onClick={handleFavorite}
                aria-label={favorites.has(game.slug) ? 'Remove from favourites' : 'Add to favourites'}
                className={cn(
                  'flex h-[52px] w-[52px] items-center justify-center rounded-2xl border transition',
                  favorites.has(game.slug)
                    ? 'border-neon-pink/30 bg-neon-pink/10 text-neon-pink'
                    : 'border-white/10 bg-white/[0.04] text-ink-muted',
                )}
              >
                <Heart className={cn('h-5 w-5', favorites.has(game.slug) && 'fill-current')} />
              </button>
              <button
                type="button"
                onClick={handleShare}
                aria-label="Share this game"
                className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-ink-muted transition hover:text-ink"
              >
                <Share2 className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative pb-24">
        <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,1fr)_352px] lg:gap-12">
          <div className="order-2 min-w-0 lg:order-1">
            <Reveal>
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {[
                  { label: 'Players', value: game.players, suffix: '+', icon: Users },
                  { label: 'Rating', value: game.rating, suffix: '/5', decimals: 1, icon: Star },
                  { label: 'Downloads', value: game.downloads, compact: true, icon: Download },
                ].map((stat) => {
                  const Icon = stat.icon
                  return (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 sm:p-5"
                    >
                      <Icon className="h-4 w-4 text-neon-cyan" />
                      <p className="mt-3 font-display text-xl font-semibold sm:text-2xl">
                        <CountUp
                          value={stat.value}
                          compact={stat.compact}
                          decimals={stat.decimals}
                          suffix={stat.suffix}
                        />
                      </p>
                      <p className="mt-0.5 text-[10px] uppercase tracking-wider text-ink-faint">{stat.label}</p>
                    </div>
                  )
                })}
              </div>
            </Reveal>

            <Reveal className="mt-10">
              <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02]">
                <div className="relative aspect-video">
                  {trailerId ? (
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${trailerId}?rel=0`}
                      title={`${game.title} trailer`}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full"
                    />
                  ) : (
                    <>
                      <img
                        src={game.banner ?? game.thumbnail}
                        alt={`${game.title} trailer preview`}
                        className="absolute inset-0 h-full w-full object-cover opacity-60"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center">
                        <a
                          href={trailerSearch}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-xl transition hover:scale-105 hover:bg-white/20"
                          aria-label={`Watch ${game.title} trailer on YouTube`}
                        >
                          <Play className="ml-1 h-6 w-6 fill-white" />
                        </a>
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80">
                            Official trailer
                          </p>
                          <a
                            href={trailerSearch}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-ink-muted transition hover:text-white"
                          >
                            <Youtube className="h-3.5 w-3.5" /> Watch on YouTube
                          </a>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </Reveal>

            <Reveal className="mt-10">
              <div className="flex flex-wrap items-center gap-2 border-b border-white/[0.08] pb-1" role="tablist" aria-label="Game information">
                {(['about', 'features', 'requirements'] as Tab[]).map((value) => (
                  <button
                    key={value}
                    type="button"
                    role="tab"
                    aria-selected={tab === value}
                    onClick={() => setTab(value)}
                    className={cn(
                      'relative rounded-t-xl px-4 py-3 font-display text-[13px] font-medium capitalize transition',
                      tab === value ? 'text-ink' : 'text-ink-muted hover:text-ink-soft',
                    )}
                  >
                    {value === 'about' ? 'About' : value === 'features' ? 'Key features' : 'System requirements'}
                    {tab === value && (
                      <motion.span
                        layoutId="game-tab"
                        className="absolute inset-x-2 -bottom-[1px] h-[2px] rounded-full bg-neon-gradient"
                      />
                    )}
                  </button>
                ))}
              </div>

              <div className="pt-6">
                {tab === 'about' && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                    {paragraphs.map((paragraph, index) => (
                      <p key={index} className="text-[13.5px] leading-relaxed text-ink-muted">
                        {paragraph}
                      </p>
                    ))}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {game.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10.5px] text-ink-soft"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}

                {tab === 'features' && (
                  <motion.ul
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid gap-3 sm:grid-cols-2"
                  >
                    {[
                      game.free ? 'Free to play — forever' : 'Included with your GameAura Pass',
                      `Optimised for ${game.platforms.join(' & ')}`,
                      'Cloud saves and cross-device progress',
                      'Earn XP, badges and streak bonuses',
                      'Weekly tournaments and community events',
                      'Verified safe download from the official publisher',
                    ].map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 text-[12.5px] leading-snug text-ink-soft"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
                          <Check className="h-3 w-3" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </motion.ul>
                )}

                {tab === 'requirements' && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                    <div className="overflow-hidden rounded-2xl border border-white/[0.08]">
                      {[
                        { label: 'OS', value: game.requirements.os, icon: Monitor },
                        { label: 'Processor', value: game.requirements.processor, icon: Gamepad2 },
                        { label: 'Memory', value: game.requirements.memory, icon: Users },
                        { label: 'Graphics', value: game.requirements.graphics, icon: Sparkles },
                        { label: 'Storage', value: game.requirements.storage, icon: HardDrive },
                      ].map((row) => {
                        const Icon = row.icon
                        return (
                          <div
                            key={row.label}
                            className="flex items-center gap-4 border-b border-white/[0.05] px-4 py-3.5 last:border-0 odd:bg-white/[0.015]"
                          >
                            <Icon className="h-4 w-4 shrink-0 text-ink-faint" />
                            <span className="w-24 shrink-0 text-[11px] uppercase tracking-wider text-ink-faint">
                              {row.label}
                            </span>
                            <span className="text-[12.5px] text-ink-soft">{row.value}</span>
                          </div>
                        )
                      })}
                    </div>
                    <p className="mt-3 text-[10.5px] text-ink-faint">
                      Minimum requirements shown. For best performance, use a dedicated GPU and an
                      SSD.
                    </p>
                  </motion.div>
                )}
              </div>
            </Reveal>

            <Reveal className="mt-12">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-faint">
                    Screenshots
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-semibold">Inside the world</h2>
                </div>
                <span className="hidden text-[11px] text-ink-faint sm:block">Click to expand</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {gallery.map((shot, index) => (
                  <button
                    key={`${shot}-${index}`}
                    type="button"
                    onClick={() => setLightbox(index)}
                    className={cn(
                      'group relative overflow-hidden rounded-2xl border border-white/[0.08] focus-visible:outline-offset-4',
                      index === 0 && 'col-span-2',
                    )}
                    aria-label={`Open screenshot ${index + 1}`}
                  >
                    <img
                      src={shot}
                      alt={`${game.title} screenshot ${index + 1}`}
                      loading="lazy"
                      decoding="async"
                      className={cn(
                        'w-full object-cover transition-transform duration-700 group-hover:scale-105',
                        index === 0 ? 'aspect-[16/8]' : 'aspect-video',
                      )}
                    />
                    <span className="absolute inset-0 bg-black/0 transition group-hover:bg-black/20" />
                    <span className="absolute bottom-2 right-2 rounded-lg bg-black/60 px-2 py-1 text-[9px] text-white/80 backdrop-blur">
                      {index + 1} / {gallery.length}
                    </span>
                  </button>
                ))}
              </div>
            </Reveal>

            <Reveal className="mt-14">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-faint">
                    More like this
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-semibold">Same energy</h2>
                </div>
                <Button to="/games" variant="ghost" size="sm">
                  All games <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </div>
              <div className="no-scrollbar -mx-1 mt-4 flex gap-4 overflow-x-auto px-1 pb-2">
                {related.map((item) => (
                  <div key={item.slug} className="w-[248px] shrink-0 sm:w-[270px]">
                    <GameCard game={item} compact />
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <aside className="order-1 h-fit lg:sticky lg:top-24 lg:order-2">
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0a0a13]/90 p-5 shadow-card backdrop-blur-xl sm:p-6">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-purple/60 to-transparent" />
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-faint">
                    GameAura access
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold">
                    {game.free ? 'Free' : isSubscribed ? 'Included' : `Rs ${plan.price}`}
                    {!game.free && !isSubscribed && (
                      <span className="ml-1 text-xs font-normal text-ink-faint">/month</span>
                    )}
                  </p>
                </div>
                <span
                  className={cn(
                    'rounded-full border px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider',
                    game.free
                      ? 'border-emerald-400/25 bg-emerald-500/10 text-emerald-300'
                      : isSubscribed
                        ? 'border-neon-cyan/25 bg-cyan-500/10 text-neon-cyan'
                        : 'border-neon-pink/25 bg-neon-pink/10 text-neon-pink',
                  )}
                >
                  {game.free ? 'No pass needed' : isSubscribed ? 'Unlocked' : 'Subscribers only'}
                </span>
              </div>

              <Button onClick={handlePlay} size="lg" fullWidth className="mt-5">
                {locked ? <Lock className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
                {locked ? 'Subscribe to unlock' : game.free ? 'Play for free' : 'Play now'}
              </Button>

              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleFavorite}
                  className={cn(
                    'inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border text-[11px] font-medium transition',
                    favorites.has(game.slug)
                      ? 'border-neon-pink/30 bg-neon-pink/10 text-neon-pink'
                      : 'border-white/10 bg-white/[0.03] text-ink-muted hover:text-ink',
                  )}
                >
                  <Heart className={cn('h-3.5 w-3.5', favorites.has(game.slug) && 'fill-current')} />
                  {favorites.has(game.slug) ? 'Saved' : 'Favourite'}
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] text-[11px] font-medium text-ink-muted transition hover:text-ink"
                >
                  <Share2 className="h-3.5 w-3.5" /> Share
                </button>
              </div>

              {locked && (
                <p className="mt-3 text-center text-[10.5px] leading-relaxed text-ink-faint">
                  Unlock this and 500+ other games. Cancel anytime.
                </p>
              )}

              <dl className="mt-5 space-y-3 border-t border-white/[0.07] pt-5 text-[11.5px]">
                {[
                  { label: 'Developer', value: game.developer ?? '—' },
                  { label: 'Publisher', value: game.publisher ?? '—' },
                  { label: 'Release', value: formatDate(game.releaseDate) },
                  { label: 'Genre', value: game.genre },
                  { label: 'Size', value: game.size },
                ].map((row) => (
                  <div key={row.label} className="flex items-start justify-between gap-4">
                    <dt className="text-ink-faint">{row.label}</dt>
                    <dd className="text-right text-ink-soft">{row.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 space-y-2 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                <p className="flex items-center gap-2 text-[10.5px] text-ink-muted">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" /> Secure official download
                </p>
                <p className="flex items-center gap-2 text-[10.5px] text-ink-muted">
                  <Sparkles className="h-3.5 w-3.5 text-neon-purple" /> Earn 15 XP when you play
                </p>
                <p className="flex items-center gap-2 text-[10.5px] text-ink-muted">
                  <Users className="h-3.5 w-3.5 text-neon-cyan" /> {formatNumber(game.players)} playing
                </p>
              </div>

              <a
                href={whatsappLink(`Hi GameAura! I have a question about ${game.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 text-[10.5px] text-ink-faint transition hover:text-emerald-300"
              >
                Questions? WhatsApp support
              </a>
            </div>
          </aside>
        </div>
      </section>

      <Modal
        open={subscribeOpen}
        onClose={() => setSubscribeOpen(false)}
        title={`Unlock ${game.title}`}
        description="This premium title is included in the GameAura Pass — along with 500+ other worlds."
      >
        <ul className="space-y-3">
          {[
            '500+ free-to-play and premium games',
            'New drops every single week',
            'XP, streaks, badges and tournaments',
            'Mobile + PC with cloud progress',
            'Pay with JazzCash · cancel anytime',
          ].map((perk) => (
            <li key={perk} className="flex items-start gap-2.5 text-[13px] text-ink-soft">
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
                <Check className="h-2.5 w-2.5" />
              </span>
              {perk}
            </li>
          ))}
        </ul>
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-ink-faint">Monthly pass</p>
              <p className="mt-1 font-display text-3xl font-semibold">
                Rs {plan.price.toLocaleString('en-US')}
                <span className="text-sm font-normal text-ink-faint">/month</span>
              </p>
            </div>
            <span className="text-[10px] text-ink-faint">Cancel anytime</span>
          </div>
          <Button to="/checkout?plan=monthly" fullWidth size="lg" className="mt-4">
            <Sparkles className="h-4 w-4" /> Start subscription
          </Button>
          <Button variant="ghost" fullWidth size="sm" className="mt-1.5" onClick={() => setSubscribeOpen(false)}>
            Maybe later
          </Button>
        </div>
        {!user && (
          <p className="mt-3 text-center text-[10.5px] text-ink-faint">
            Guest checkout available — no account needed to pay.
          </p>
        )}
      </Modal>

      <Modal
        open={lightbox !== null}
        onClose={() => setLightbox(null)}
        title={lightbox !== null ? `${game.title} — screenshot ${lightbox + 1}` : undefined}
        size="xl"
        hideClose
        className="border-white/10 bg-[#08080f]/95"
      >
        {lightbox !== null && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close screenshot"
              className="absolute -right-1 -top-2 z-20 rounded-xl border border-white/10 bg-white/[0.06] p-2 text-ink transition hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={gallery[lightbox]}
              alt={`${game.title} screenshot ${lightbox + 1}`}
              className="max-h-[70vh] w-full rounded-2xl object-contain"
            />
            <div className="mt-4 flex items-center justify-between">
              <ScrollButton
                direction="prev"
                onClick={() => setLightbox((prev) => (prev === null ? null : (prev - 1 + gallery.length) % gallery.length))}
              />
              <span className="text-[11px] text-ink-faint">
                {lightbox + 1} / {gallery.length}
              </span>
              <ScrollButton
                direction="next"
                onClick={() => setLightbox((prev) => (prev === null ? null : (prev + 1) % gallery.length))}
              />
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}

function ScrollButton({ direction, onClick }: { direction: 'prev' | 'next'; onClick: () => void }) {
  const Icon = direction === 'prev' ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === 'prev' ? 'Previous screenshot' : 'Next screenshot'}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-ink transition hover:bg-white/10"
    >
      <Icon className="h-4 w-4" />
    </button>
  )
}
