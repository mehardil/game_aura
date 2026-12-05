import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Ban,
  Check,
  Clock3,
  Copy,
  Crown,
  Disc3,
  Flame,
  Gamepad2,
  Gem,
  Gift,
  Heart,
  LayoutDashboard,
  Lock,
  LogOut,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Star,
  Swords,
  Trophy,
  Users,
  Wallet,
  X,
  Zap,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { badgeCatalog } from '@/data/content'
import { planById, siteConfig, whatsappLink } from '@/config/site'
import { KEYS } from '@/services/storage'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'
import { useFavorites } from '@/hooks/useFavorites'
import { useRecentlyPlayed } from '@/hooks/useRecentlyPlayed'
import { useEngagement } from '@/hooks/useEngagement'
import { Seo } from '@/components/Seo'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { cn, formatDate, formatNumber, getInitials } from '@/utils/cn'

const badgeIcons: Record<string, LucideIcon> = {
  Swords,
  Flame,
  Zap,
  Star,
  Gem,
  Disc3,
  Heart,
  Users,
  Crown,
  Trophy,
}

const quickLinks = [
  { label: 'Browse library', to: '/games', icon: Gamepad2 },
  { label: 'Leaderboard', to: '/#leaderboard', icon: Trophy },
  { label: 'Daily spin', to: '/#leaderboard', icon: Disc3 },
  { label: 'Change plan', to: '/pricing', icon: Sparkles },
]

export default function Dashboard() {
  const { user, subscription, isSubscribed, logout, cancelSubscription, activateSubscription } = useAuth()
  const { toast } = useToast()
  const favorites = useFavorites()
  const recent = useRecentlyPlayed()
  const {
    xp,
    level,
    levelProgress,
    xpToNext,
    streak,
    week,
    badges,
    unlockedBadges,
  } = useEngagement({ favoritesCount: favorites.count })
  const [cancelOpen, setCancelOpen] = useState(false)
  const generated = useMemo(() => `AURA-${Math.random().toString(36).slice(2, 6).toUpperCase()}`, [])
  const [refCode, setRefCode] = useLocalStorage<string>(KEYS.referral, generated)

  useEffect(() => {
    if (!refCode) setRefCode(generated)
  }, [refCode, generated, setRefCode])

  if (!user) {
    return (
      <>
        <Seo title="Dashboard — GameAura" path="/dashboard" noindex />
        <section className="container-x flex min-h-[75vh] flex-col items-center justify-center py-32 text-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.04] text-neon-purple">
            <Lock className="h-9 w-9" />
          </span>
          <h1 className="mt-6 font-display text-4xl font-semibold sm:text-5xl">
            Your command center
            <br />
            <span className="text-gradient">is waiting.</span>
          </h1>
          <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-ink-muted">
            Sign in to see your subscription, XP, streak, favourites and continue where you left
            off.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button to="/login" size="lg">
              Sign in <ArrowRight className="h-4 w-4" />
            </Button>
            <Button to="/signup" size="lg" variant="secondary">
              Create account
            </Button>
          </div>
          <Link to="/games" className="mt-5 text-[11px] text-ink-faint underline decoration-white/20 underline-offset-4 hover:text-ink">
            Or explore the library first
          </Link>
        </section>
      </>
    )
  }

  const firstName = user.name.split(' ')[0]
  const plan = subscription ? planById(subscription.planId) : null
  const canceled = subscription?.status === 'canceled'
  const renewsAt = subscription?.renewsAt ? new Date(subscription.renewsAt) : null
  const daysLeft = renewsAt ? Math.max(0, Math.ceil((renewsAt.getTime() - Date.now()) / 86_400_000)) : 0
  const periodProgress = (() => {
    if (!subscription) return 0
    const start = new Date(subscription.startedAt).getTime()
    const end = new Date(subscription.renewsAt).getTime()
    if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return 0
    return Math.min(100, Math.max(0, ((Date.now() - start) / (end - start)) * 100))
  })()

  const referralLink = `${siteConfig.url}/?ref=${encodeURIComponent(refCode)}`

  const copyReferral = async () => {
    try {
      await navigator.clipboard.writeText(referralLink)
      toast('Referral link copied. Time to recruit.', 'success')
    } catch {
      toast(`Your referral code is ${refCode}.`, 'info')
    }
  }

  return (
    <>
      <Seo title={`${firstName}'s Dashboard — GameAura`} path="/dashboard" noindex />

      <section className="relative overflow-hidden pb-24 pt-28 sm:pt-32">
        <div className="container-x">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">
                <LayoutDashboard className="h-3 w-3 text-neon-cyan" /> Command center
              </span>
              <h1 className="mt-4 font-display text-[clamp(2.4rem,5.5vw,4.5rem)] font-semibold leading-[0.95] tracking-tight">
                Welcome back,
                <br />
                <span className="text-gradient">{firstName}.</span>
              </h1>
              <p className="mt-3 text-[13px] text-ink-muted">
                {isSubscribed
                  ? 'Your pass is live. The library is yours.'
                  : 'No active pass yet — free games are still open.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/20 bg-amber-500/[0.08] px-3 py-1.5 text-[11px] text-amber-200">
                <Flame className="h-3.5 w-3.5" /> {streak.count}-day streak
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-neon-purple/25 bg-neon-purple/10 px-3 py-1.5 text-[11px] text-ink-soft">
                <Sparkles className="h-3.5 w-3.5 text-neon-purple" /> Level {level}
              </span>
              <Button variant="ghost" size="sm" onClick={logout}>
                <LogOut className="h-3.5 w-3.5" /> Log out
              </Button>
            </div>
          </div>

          <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1">
            {quickLinks.map((link) => {
              const Icon = link.icon
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-[11px] text-ink-muted transition hover:border-white/20 hover:text-ink"
                >
                  <Icon className="h-3.5 w-3.5" /> {link.label}
                </Link>
              )
            })}
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="relative h-full overflow-hidden rounded-3xl border border-white/[0.09] bg-[radial-gradient(ellipse_at_top_left,rgba(139,92,246,0.14),transparent_55%),rgba(255,255,255,0.02)] p-5 sm:p-6">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-purple/60 to-transparent" />
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-faint">
                      Subscription
                    </p>
                    <h2 className="mt-1.5 font-display text-2xl font-semibold">
                      {plan ? plan.name : 'No active pass'}
                    </h2>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      {isSubscribed ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-wider text-emerald-300">
                          <ShieldCheck className="h-3 w-3" /> {canceled ? 'Access until renewal' : 'Active'}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-wider text-ink-faint">
                          Free tier
                        </span>
                      )}
                      {plan && (
                        <span className="text-[10.5px] text-ink-faint">Rs {plan.price.toLocaleString('en-US')} / {plan.interval}</span>
                      )}
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-wider text-ink-faint">
                      {canceled ? 'Access ends' : 'Renews'}
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold">{renewsAt ? formatDate(renewsAt) : '—'}</p>
                    {renewsAt && (
                      <p className="mt-0.5 text-[10px] text-ink-faint">
                        {daysLeft} day{daysLeft === 1 ? '' : 's'} remaining
                      </p>
                    )}
                  </div>
                </div>

                {plan && (
                  <div className="mt-5">
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.max(3, periodProgress)}%` }}
                        transition={{ duration: 1 }}
                        className="h-full rounded-full bg-neon-gradient"
                      />
                    </div>
                    <p className="mt-2 flex items-center justify-between text-[10px] text-ink-faint">
                      <span>Started {formatDate(subscription?.startedAt)}</span>
                      <span>Order {subscription?.orderId ?? '—'}</span>
                    </p>
                  </div>
                )}

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  {isSubscribed ? (
                    <>
                      <Button to="/games" size="md" className="flex-1">
                        <Gamepad2 className="h-4 w-4" /> Open the library
                      </Button>
                      {canceled ? (
                        <Button
                          variant="secondary"
                          size="md"
                          className="flex-1"
                          onClick={() => {
                            if (subscription) activateSubscription(subscription.planId, subscription.orderId)
                          }}
                        >
                          <RefreshCw className="h-4 w-4" /> Reactivate auto-renew
                        </Button>
                      ) : (
                        <Button variant="outline" size="md" className="flex-1" onClick={() => setCancelOpen(true)}>
                          <Ban className="h-4 w-4" /> Cancel auto-renew
                        </Button>
                      )}
                    </>
                  ) : (
                    <>
                      <Button to="/pricing" size="md" className="flex-1">
                        <Sparkles className="h-4 w-4" /> Unlock all games
                      </Button>
                      <Button to="/games" variant="secondary" size="md" className="flex-1">
                        Play free games
                      </Button>
                    </>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.07] pt-4 text-[10.5px] text-ink-faint">
                  <span className="inline-flex items-center gap-1.5">
                    <Wallet className="h-3.5 w-3.5" /> JazzCash
                  </span>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-emerald-300/90 transition hover:text-emerald-200"
                  >
                    <MessageCircle className="h-3.5 w-3.5" /> Billing help
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-faint">
                  XP progress
                </p>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-ink-soft">
                  Lv {level}
                </span>
              </div>
              <p className="mt-3 font-display text-4xl font-semibold text-gradient">
                {formatNumber(xp)} <span className="text-base text-ink-faint">XP</span>
              </p>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.max(4, levelProgress * 100)}%` }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-neon-gradient shadow-[0_0_12px_rgba(139,92,246,0.7)]"
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-[10px] text-ink-faint">
                <span>Level {level}</span>
                <span>{xpToNext} XP to next</span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3">
                  <Trophy className="h-4 w-4 text-neon-cyan" />
                  <p className="mt-2 font-display text-lg font-semibold leading-none">{unlockedBadges}</p>
                  <p className="mt-1 text-[9px] uppercase tracking-wider text-ink-faint">Badges</p>
                </div>
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3">
                  <Heart className="h-4 w-4 text-neon-pink" />
                  <p className="mt-2 font-display text-lg font-semibold leading-none">{favorites.count}</p>
                  <p className="mt-1 text-[9px] uppercase tracking-wider text-ink-faint">Favourites</p>
                </div>
              </div>

              <Link
                to="/#leaderboard"
                className="mt-4 inline-flex items-center gap-1.5 text-[11px] text-ink-muted transition hover:text-ink"
              >
                Climb the leaderboard <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-faint">
                    Daily streak
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 font-display text-2xl font-semibold">
                    <Flame className="h-5 w-5 text-amber-300" /> {streak.count} days
                  </p>
                </div>
                <span className="text-[10px] text-ink-faint">Best {streak.best}</span>
              </div>

              <div className="mt-5 flex items-center justify-between gap-1.5">
                {week.map((day) => (
                  <div key={day.date} className="flex flex-1 flex-col items-center gap-1.5">
                    <span
                      className={cn(
                        'flex h-9 w-9 items-center justify-center rounded-xl border text-[10px] font-semibold',
                        day.active
                          ? 'border-transparent bg-neon-gradient text-[#08060f]'
                          : day.today
                            ? 'border-neon-cyan/40 bg-cyan-500/10 text-neon-cyan'
                            : 'border-white/[0.07] bg-white/[0.025] text-ink-faint',
                      )}
                    >
                      {day.active ? <Check className="h-3.5 w-3.5" /> : day.label}
                    </span>
                    <span className="text-[8.5px] text-ink-faint">{day.today ? 'Today' : day.label}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-2 rounded-2xl border border-amber-400/15 bg-amber-500/[0.05] p-3">
                <Zap className="h-4 w-4 shrink-0 text-amber-300" />
                <p className="text-[10.5px] leading-snug text-amber-200/80">
                  Log in daily for +25 XP. Seven days in a row unlocks the Unbroken badge.
                </p>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="h-full rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-faint">
                      Continue playing
                    </p>
                    <h2 className="mt-1.5 font-display text-xl font-semibold">Pick up where you left off</h2>
                  </div>
                  {recent.recent.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        recent.clear()
                        toast('Recently played cleared.', 'info')
                      }}
                      className="text-[10.5px] text-ink-faint transition hover:text-ink"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {recent.recent.length > 0 ? (
                  <div className="no-scrollbar mt-5 flex gap-3 overflow-x-auto pb-1">
                    {recent.recent.map((item) => (
                      <Link
                        key={item.slug}
                        to={`/game/${item.slug}`}
                        className="group w-[190px] shrink-0 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] transition hover:border-white/20"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <span className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                          <span className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-white text-black">
                            <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                        <div className="p-3">
                          <p className="truncate text-[12px] font-semibold text-ink">{item.title}</p>
                          <p className="mt-0.5 text-[9.5px] text-ink-faint">
                            {item.genre} · {item.free ? 'Free' : 'Premium'}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="mt-5 flex flex-col items-center rounded-2xl border border-dashed border-white/10 py-10 text-center">
                    <Gamepad2 className="h-7 w-7 text-ink-faint" />
                    <p className="mt-3 text-[12px] text-ink-muted">Nothing in your queue yet.</p>
                    <Button to="/games" size="sm" variant="secondary" className="mt-4">
                      Find a game
                    </Button>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="h-full rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-faint">
                      Favourites
                    </p>
                    <h2 className="mt-1.5 font-display text-xl font-semibold">Your saved worlds</h2>
                  </div>
                  <Link to="/games" className="text-[10.5px] text-ink-faint transition hover:text-ink">
                    Browse more
                  </Link>
                </div>

                {favorites.favorites.length > 0 ? (
                  <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {favorites.favorites.slice(0, 6).map((item) => (
                      <div
                        key={item.slug}
                        className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02]"
                      >
                        <Link to={`/game/${item.slug}`} className="block">
                          <div className="relative aspect-[16/10] overflow-hidden">
                            <img
                              src={item.image}
                              alt={item.title}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <span className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                          </div>
                          <div className="p-3">
                            <p className="truncate text-[11.5px] font-semibold text-ink">{item.title}</p>
                            <p className="mt-0.5 text-[9px] text-ink-faint">{item.genre}</p>
                          </div>
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            favorites.remove(item.slug)
                            toast(`${item.title} removed from favourites.`, 'info')
                          }}
                          aria-label={`Remove ${item.title} from favourites`}
                          className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white/80 backdrop-blur transition hover:bg-rose-500/40 hover:text-white"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-5 flex flex-col items-center rounded-2xl border border-dashed border-white/10 py-10 text-center">
                    <Heart className="h-7 w-7 text-ink-faint" />
                    <p className="mt-3 text-[12px] text-ink-muted">Save a game and it will live here.</p>
                    <Button to="/games" size="sm" variant="secondary" className="mt-4">
                      Discover games
                    </Button>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-faint">
                    Achievements
                  </p>
                  <h2 className="mt-1.5 font-display text-xl font-semibold">Badge case</h2>
                </div>
                <span className="text-[10px] text-ink-faint">
                  {unlockedBadges}/{badgeCatalog.length}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {badges.map((badge) => {
                  const Icon = badgeIcons[badge.icon] ?? Trophy
                  return (
                    <div
                      key={badge.id}
                      title={badge.description}
                      className={cn(
                        'rounded-2xl border p-3 transition',
                        badge.unlocked
                          ? 'border-neon-purple/25 bg-neon-purple/[0.07]'
                          : 'border-white/[0.06] bg-white/[0.015] opacity-50',
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={cn(
                            'flex h-8 w-8 items-center justify-center rounded-xl',
                            badge.unlocked
                              ? 'bg-neon-gradient text-[#08060f]'
                              : 'bg-white/[0.05] text-ink-faint',
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        {!badge.unlocked && <Lock className="h-3 w-3 text-ink-faint" />}
                      </div>
                      <p className="mt-2 text-[10.5px] font-semibold text-ink">{badge.name}</p>
                      <p className="mt-0.5 text-[9px] leading-snug text-ink-faint">{badge.description}</p>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[radial-gradient(ellipse_at_top_left,rgba(139,92,246,0.16),transparent_55%),rgba(255,255,255,0.02)] p-5 sm:p-6">
              <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-neon-pink/15 blur-3xl" />
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-neon-pink/10 text-neon-pink">
                <Gift className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-display text-xl font-semibold">
                Invite a friend,
                <br />
                get <span className="text-gradient">3 days free.</span>
              </h2>
              <p className="mt-2 text-[11.5px] leading-relaxed text-ink-muted">
                Share your code. When they subscribe, you both get bonus days.
              </p>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={copyReferral}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-2 text-[10.5px] font-medium text-ink transition hover:bg-white/[0.08]"
                >
                  <Copy className="h-3 w-3" /> {refCode}
                </button>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(`Join me on GameAura! Use my code ${refCode} for 3 days free: ${referralLink}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share referral on WhatsApp"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-300 transition hover:bg-emerald-500/20"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10.5px] text-ink-faint">
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="h-3 w-3" /> Member since {formatDate(subscription?.startedAt ?? new Date())}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Star className="h-3 w-3 text-amber-300" /> Level {level} player
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3 w-3 text-emerald-300" /> Secure account
            </span>
          </div>
        </div>
      </section>

      <Modal
        open={cancelOpen}
        onClose={() => setCancelOpen(false)}
        title="Cancel auto-renew?"
        description="You will keep full access until the end of your current billing period. Your XP, streak and badges stay safe."
      >
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <Button
            variant="danger"
            fullWidth
            onClick={() => {
              cancelSubscription()
              setCancelOpen(false)
            }}
          >
            <Ban className="h-4 w-4" /> Yes, cancel auto-renew
          </Button>
          <Button variant="secondary" fullWidth onClick={() => setCancelOpen(false)}>
            <Check className="h-4 w-4" /> Keep my pass
          </Button>
        </div>
        <p className="mt-4 text-center text-[10.5px] text-ink-faint">
          Changed your mind? You can reactivate any time before the period ends.
        </p>
      </Modal>
    </>
  )
}
