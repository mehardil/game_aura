import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Check,
  Copy,
  Crown,
  Flame,
  Gift,
  Medal,
  MessageCircle,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react'
import { leaderboardSeed } from '@/data/content'
import { siteConfig } from '@/config/site'
import { KEYS } from '@/services/storage'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { useEngagement } from '@/hooks/useEngagement'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { SpinWheel } from '@/components/SpinWheel'
import { Button } from '@/components/ui/Button'
import { cn, formatNumber, getInitials } from '@/utils/cn'

type Tab = 'weekly' | 'alltime'

interface LeaderboardRow {
  name: string
  score: number
  streak: number
  accent: string
  isYou?: boolean
}

const rankStyles = ['text-amber-300', 'text-slate-300', 'text-orange-300']

function ReferralBanner() {
  const { toast } = useToast()
  const generated = useMemo(
    () => `AURA-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    [],
  )
  const [code, setCode] = useLocalStorage<string>(KEYS.referral, generated)

  useEffect(() => {
    if (!code) setCode(generated)
  }, [code, generated, setCode])

  const link = `${siteConfig.url}/?ref=${encodeURIComponent(code)}`

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link)
      toast('Referral link copied. Send it to your squad.', 'success')
    } catch {
      toast(`Your referral code is ${code}. Share it with a friend.`, 'info')
    }
  }

  const share = `https://wa.me/?text=${encodeURIComponent(
    `Join me on GameAura — 500+ games for Rs 800/month. Use my link and we both get 3 days free: ${link}`,
  )}`

  return (
    <Reveal className="mt-5">
      <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[radial-gradient(ellipse_at_top_left,rgba(139,92,246,0.16),transparent_55%),rgba(255,255,255,0.025)] p-6 sm:p-8">
        <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-neon-pink/15 blur-3xl" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-neon-pink/25 bg-neon-pink/10 text-neon-pink">
              <Gift className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-xl font-semibold">
                Invite a friend, get <span className="text-gradient">3 days free.</span>
              </h3>
              <p className="mt-1.5 max-w-lg text-[13px] leading-relaxed text-ink-muted">
                Share your link. When your friend subscribes, both of you get three extra days on
                the house. No cap on referrals.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={copy}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-[12px] font-medium text-ink transition hover:bg-white/[0.08]"
            >
              <Copy className="h-3.5 w-3.5" />
              {code}
            </button>
            <Button href={share} external size="md" variant="secondary">
              <MessageCircle className="h-4 w-4 text-emerald-300" /> Share
            </Button>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export function Engagement() {
  const { user, isSubscribed } = useAuth()
  const { toast } = useToast()
  const {
    xp,
    level,
    levelProgress,
    xpToNext,
    streak,
    week,
    spinAvailable,
    completeSpin,
    unlockedBadges,
  } = useEngagement()
  const [tab, setTab] = useState<Tab>('weekly')

  const rows = useMemo(() => {
    const multiplier = tab === 'weekly' ? 1 : 3.4
    const players: LeaderboardRow[] = leaderboardSeed.map((player) => ({
      ...player,
      score: Math.round(player.score * multiplier + player.streak * 8),
    }))
    const you: LeaderboardRow = {
      name: user?.name ?? 'You',
      score: Math.round(800 + xp * 4 + streak.count * 45),
      streak: streak.count,
      accent: '#22D3EE',
      isYou: true,
    }
    return [...players, you].sort((a, b) => b.score - a.score).slice(0, 8)
  }, [tab, user?.name, xp, streak.count])

  const maxScore = rows[0]?.score ?? 1

  return (
    <section id="leaderboard" className="section-y relative scroll-mt-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Play. Earn. Flex."
          title={
            <>
              Show up daily.
              <br className="hidden sm:block" /> <span className="text-gradient">Climb the ranks.</span>
            </>
          }
          description="Every login builds your streak. Every match feeds your XP. Every week, the top players split the prize pot."
          align="center"
          className="mx-auto"
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-5">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6">
                <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-neon-purple/15 blur-3xl" />
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-faint">
                      Your progress
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-semibold">
                      Level {level} <span className="text-ink-faint">·</span>{' '}
                      <span className="text-gradient">{xp.toLocaleString('en-US')} XP</span>
                    </h3>
                  </div>
                  <div className="rounded-2xl border border-amber-400/25 bg-amber-500/10 px-3 py-2 text-center">
                    <Flame className="mx-auto h-4 w-4 text-amber-300" />
                    <p className="mt-1 font-display text-lg font-semibold leading-none text-amber-200">
                      {streak.count}
                    </p>
                    <p className="text-[8px] uppercase tracking-wider text-amber-200/60">day streak</p>
                  </div>
                </div>

                <div className="relative mt-5">
                  <div className="mb-1.5 flex justify-between text-[10.5px] text-ink-faint">
                    <span>Level {level}</span>
                    <span>{xpToNext} XP to next</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${Math.max(4, levelProgress * 100)}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full bg-neon-gradient shadow-[0_0_14px_rgba(139,92,246,0.7)]"
                    />
                  </div>
                </div>

                <div className="relative mt-6 flex items-center justify-between gap-1.5">
                  {week.map((day) => (
                    <div key={day.date} className="flex flex-1 flex-col items-center gap-1.5">
                      <span
                        className={cn(
                          'flex h-9 w-9 items-center justify-center rounded-xl border text-[10px] font-semibold transition',
                          day.active
                            ? 'border-transparent bg-neon-gradient text-[#08060f] shadow-glow'
                            : day.today
                              ? 'border-neon-cyan/40 bg-cyan-500/10 text-neon-cyan'
                              : 'border-white/[0.07] bg-white/[0.025] text-ink-faint',
                        )}
                      >
                        {day.active ? <Check className="h-3.5 w-3.5" /> : day.label}
                      </span>
                      <span className={cn('text-[9px]', day.today ? 'text-ink-soft' : 'text-ink-faint')}>
                        {day.today ? 'Today' : day.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="relative mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-300">
                    <Zap className="h-3.5 w-3.5" /> Daily login +25 XP claimed
                  </span>
                  <span className="text-[10.5px] text-ink-faint">
                    {unlockedBadges} badges unlocked
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-faint">
                      Daily spin
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold">Free XP wheel</h3>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] text-ink-muted">
                    1 / 24h
                  </span>
                </div>
                <SpinWheel
                  available={spinAvailable}
                  onReward={(reward) => {
                    const success = completeSpin(reward.xp)
                    if (success) {
                      toast(`${reward.label} — +${reward.xp} XP added to your account.`, 'success')
                    }
                    return success
                  }}
                  className="mt-2"
                />
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.1),transparent_55%),rgba(255,255,255,0.02)] p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-neon-cyan">
                    <Trophy className="h-3.5 w-3.5" /> Weekly tournament
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold">The Gauntlet</h3>
                  <p className="mt-1 text-[12px] text-ink-muted">Season 04 · closes Sunday 23:59 PKT</p>
                </div>
                <div className="rounded-2xl border border-neon-cyan/20 bg-cyan-500/[0.07] px-3 py-2">
                  <p className="text-[9px] uppercase tracking-wider text-ink-faint">Prize pot</p>
                  <p className="font-display text-lg font-semibold text-neon-cyan">
                    Rs 15,000 <span className="text-[10px] text-ink-faint">+ 1,000 XP</span>
                  </p>
                </div>
              </div>

              <div className="mt-5 inline-flex w-fit rounded-xl border border-white/[0.08] bg-white/[0.03] p-1">
                {(['weekly', 'alltime'] as Tab[]).map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setTab(value)}
                    className={cn(
                      'relative rounded-lg px-4 py-1.5 text-[11px] font-semibold transition',
                      tab === value ? 'text-[#08060f]' : 'text-ink-muted hover:text-ink',
                    )}
                  >
                    {tab === value && (
                      <motion.span
                        layoutId="leaderboard-tab"
                        className="absolute inset-0 rounded-lg bg-neon-gradient"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{value === 'weekly' ? 'This week' : 'All time'}</span>
                  </button>
                ))}
              </div>

              <div className="mt-4 flex-1 space-y-1">
                {rows.map((row, index) => {
                  const pct = Math.round((row.score / maxScore) * 100)
                  const isYou = Boolean(row.isYou)
                  return (
                    <motion.div
                      key={`${row.name}-${index}`}
                      initial={{ opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.04, duration: 0.4 }}
                      className={cn(
                        'relative flex items-center gap-3 rounded-xl px-2.5 py-2.5',
                        isYou ? 'border border-neon-cyan/25 bg-cyan-500/[0.07]' : 'hover:bg-white/[0.03]',
                      )}
                    >
                      <span
                        className={cn(
                          'flex h-6 w-6 shrink-0 items-center justify-center font-display text-[11px] font-bold',
                          index < 3 ? rankStyles[index] : 'text-ink-faint',
                        )}
                      >
                        {index === 0 ? (
                          <Crown className="h-4 w-4" />
                        ) : index === 1 || index === 2 ? (
                          <Medal className="h-4 w-4" />
                        ) : (
                          index + 1
                        )}
                      </span>
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-[#08060f]"
                        style={{ background: `linear-gradient(135deg, ${row.accent}, #22D3EE)` }}
                      >
                        {getInitials(row.name)}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-[12px] font-medium text-ink">
                            {row.name}
                            {isYou && (
                              <span className="ml-1.5 rounded bg-neon-cyan/15 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-neon-cyan">
                                You
                              </span>
                            )}
                          </p>
                          <p className="shrink-0 font-display text-[12px] font-semibold text-ink-soft">
                            {formatNumber(row.score)}
                          </p>
                        </div>
                        <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/[0.05]">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${pct}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, delay: index * 0.04 }}
                            className={cn(
                              'h-full rounded-full',
                              isYou
                                ? 'bg-neon-gradient'
                                : 'bg-gradient-to-r from-neon-purple/70 to-neon-cyan/60',
                            )}
                          />
                        </div>
                      </div>
                      <span className="hidden shrink-0 items-center gap-1 text-[10px] text-ink-faint sm:flex">
                        <Flame className="h-3 w-3 text-amber-300/80" />
                        {row.streak}
                      </span>
                    </motion.div>
                  )
                })}
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                <p className="text-[10.5px] leading-snug text-ink-faint">
                  Top 3 split the pot. Everyone keeps their XP.
                </p>
                <Button to={isSubscribed ? '/games' : '/pricing'} size="sm" variant="secondary">
                  {isSubscribed ? 'Enter tournament' : 'Join tournament'}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </Reveal>
        </div>

        <ReferralBanner />

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10.5px] text-ink-faint">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3 w-3 text-neon-purple" /> XP from every game
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Flame className="h-3 w-3 text-amber-300" /> Daily streak bonuses
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Trophy className="h-3 w-3 text-neon-cyan" /> Real cash prizes
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Gift className="h-3 w-3 text-neon-pink" /> Referral rewards
          </span>
        </div>
      </div>
    </section>
  )
}
