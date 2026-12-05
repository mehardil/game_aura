import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { Gift, Sparkles } from 'lucide-react'
import { useExitIntent } from '@/hooks/useExitIntent'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { dailyPool, freeFallbackGames } from '@/data/games'

const allowedPaths = ['/', '/games', '/pricing']

export function ExitIntentPopup() {
  const location = useLocation()
  const navigate = useNavigate()
  const enabled =
    allowedPaths.includes(location.pathname) || location.pathname.startsWith('/game/')
  const { open, close } = useExitIntent(enabled)
  const featured = dailyPool[0] ?? freeFallbackGames[0]

  useEffect(() => {
    if (open) {
      const previous = document.body.style.overflow
      return () => {
        document.body.style.overflow = previous
      }
    }
  }, [open])

  return (
    <Modal open={open} onClose={close} size="md" className="overflow-hidden">
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-neon-purple/25 blur-3xl" />
      <div className="relative">
        <span className="inline-flex items-center gap-2 rounded-full border border-neon-pink/25 bg-neon-pink/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-neon-pink">
          <Gift className="h-3 w-3" /> Before you go
        </span>
        <h3 className="mt-5 font-display text-3xl font-semibold leading-tight">
          Today&apos;s free game is
          <span className="text-gradient"> on the house.</span>
        </h3>
        <p className="mt-3 text-[13.5px] leading-relaxed text-ink-muted">
          No subscription needed for the daily drop. Grab it now — a new free game lands every 24
          hours.
        </p>

        {featured && (
          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3">
            <img
              src={featured.thumbnail}
              alt=""
              className="h-16 w-24 rounded-xl object-cover"
              loading="lazy"
            />
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-semibold">{featured.title}</p>
              <p className="text-[11px] text-ink-faint">
                {featured.genre} · Free · {featured.size}
              </p>
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <Button
            fullWidth
            onClick={() => {
              close()
              navigate('/#free-games')
            }}
          >
            <Sparkles className="h-4 w-4" /> Claim free game
          </Button>
          <Button variant="ghost" fullWidth onClick={close}>
            Maybe later
          </Button>
        </div>

        <p className="mt-4 text-center text-[10.5px] text-ink-faint">
          <Link to="/pricing" onClick={close} className="underline decoration-white/20 underline-offset-2 hover:text-ink">
            Or unlock all 500+ games from Rs 800/mo
          </Link>
        </p>
      </div>
    </Modal>
  )
}
