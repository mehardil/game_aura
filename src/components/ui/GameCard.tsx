import { useState, type PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import { ArrowRight, ArrowUpRight, Globe, Lock, Monitor, Play, Star, Check } from 'lucide-react'
import type { Game } from '@/types'
import { useAuth } from '@/context/AuthContext'
import { cn } from '@/utils/cn'

interface GameCardProps {
  game: Game
  priority?: boolean
  className?: string
  compact?: boolean
}

export function GameCard({ game, priority, className, compact }: GameCardProps) {
  const reduce = useReducedMotion()
  const { isSubscribed } = useAuth()
  const [imageFailed, setImageFailed] = useState(false)
  const rotateX = useSpring(useMotionValue(0), { stiffness: 220, damping: 22 })
  const rotateY = useSpring(useMotionValue(0), { stiffness: 220, damping: 22 })

  const locked = !game.free && !isSubscribed
  const preview = game.screenshots.find((shot) => shot !== game.thumbnail)

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduce || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    rotateY.set(px * 8)
    rotateX.set(-py * 8)
  }

  const reset = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  const action =
    game.gameUrl && game.free ? (
      <a
        href={game.gameUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-ink transition hover:text-neon-cyan"
      >
        Get this game
        <ArrowUpRight className="h-3.5 w-3.5" />
      </a>
    ) : (
      <Link
        to={`/game/${game.slug}`}
        className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-ink transition hover:text-neon-cyan"
      >
        {locked ? 'Unlock' : 'View game'}
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      </Link>
    )

  return (
    <motion.article
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-bg-card/80 shadow-card backdrop-blur-sm transition-colors duration-300 hover:border-white/15',
        className,
      )}
    >
      <Link
        to={`/game/${game.slug}`}
        aria-label={`${game.title} — view details`}
        className="relative block aspect-[4/3] overflow-hidden bg-bg-elevated"
      >
        {imageFailed ? (
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ background: `linear-gradient(140deg, ${game.accent}55, #0b0b14 60%)` }}
          >
            <span className="font-display text-3xl font-semibold text-white/25">
              {game.title.slice(0, 2).toUpperCase()}
            </span>
          </div>
        ) : (
          <img
            src={game.thumbnail}
            alt={`${game.title} cover art`}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
          />
        )}

        {preview && !imageFailed && (
          <img
            src={preview}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-[1.05] group-hover:opacity-100"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#07070d] via-[#07070d]/25 to-transparent" />
        <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.16),transparent_65%)]" />
          <div className="absolute inset-0 [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.035)_0px,rgba(255,255,255,0.035)_1px,transparent_1px,transparent_3px)] opacity-40" />
          <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon-pink" />
            Preview
          </span>
        </div>

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full border border-white/10 bg-black/55 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/90 backdrop-blur">
            {game.genre}
          </span>
        </div>

        <div className="absolute right-3 top-3">
          {locked ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-neon-pink/30 bg-[#120914]/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-neon-pink backdrop-blur">
              <Lock className="h-3 w-3" /> Subscribers
            </span>
          ) : game.free ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-emerald-300 backdrop-blur">
              Free
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full border border-neon-cyan/30 bg-cyan-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-neon-cyan backdrop-blur">
              <Check className="h-3 w-3" /> Included
            </span>
          )}
        </div>

        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-xl transition-transform duration-300 group-hover:scale-105">
            <Play className="ml-0.5 h-5 w-5 fill-white" />
          </span>
        </div>

        <div className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full border border-white/10 bg-black/55 px-2 py-1 text-[11px] font-semibold text-white backdrop-blur">
          <Star className="h-3 w-3 fill-amber-300 text-amber-300" />
          {game.rating.toFixed(1)}
        </div>
      </Link>

      <div className={cn('flex flex-1 flex-col p-4', compact && 'p-3.5')}>
        <div className="flex items-start justify-between gap-3">
          <Link
            to={`/game/${game.slug}`}
            className="font-display text-[15px] font-semibold leading-tight text-ink transition hover:text-neon-cyan sm:text-base"
          >
            {game.title}
          </Link>
          <span className="mt-0.5 shrink-0 text-[10px] font-medium uppercase tracking-wider text-ink-faint">
            {game.size}
          </span>
        </div>

        <div className="mt-2 flex items-center gap-2 text-[11px] text-ink-muted">
          {game.platforms.slice(0, 2).map((platform) => (
            <span key={platform} className="inline-flex items-center gap-1">
              {platform === 'Browser' ? (
                <Globe className="h-3 w-3" />
              ) : (
                <Monitor className="h-3 w-3" />
              )}
              {platform}
            </span>
          ))}
          {game.developer && (
            <>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-ink-faint" />
              <span className="truncate">{game.developer}</span>
            </>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <span className="text-[11px] font-medium text-ink-faint">
            {locked ? 'Included in Pass' : game.free ? 'Free to play' : 'Included'}
          </span>
          {action}
        </div>
      </div>
    </motion.article>
  )
}
