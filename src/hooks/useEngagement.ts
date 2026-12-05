import { useCallback, useEffect, useMemo, useRef } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { KEYS } from '@/services/storage'
import { badgeCatalog } from '@/data/content'
import { todayKey } from '@/utils/cn'

const XP_PER_LEVEL = 500
const dailyGuard = new Set<string>()

interface StreakState {
  count: number
  last: string
  best: number
  history: string[]
}

interface SpinState {
  last: string
  count: number
}

const defaultStreak: StreakState = { count: 0, last: '', best: 0, history: [] }
const defaultSpin: SpinState = { last: '', count: 0 }

const dayKey = (offset = 0) => {
  const date = new Date()
  date.setDate(date.getDate() + offset)
  return date.toISOString().slice(0, 10)
}

export interface BadgeState {
  id: string
  name: string
  description: string
  icon: string
  unlocked: boolean
}

export function useEngagement(options: { favoritesCount?: number; referred?: boolean } = {}) {
  const [xp, setXp] = useLocalStorage<number>(KEYS.xp, 120)
  const [streak, setStreak] = useLocalStorage<StreakState>(KEYS.streak, defaultStreak)
  const [spin, setSpin] = useLocalStorage<SpinState>(KEYS.spin, defaultSpin)
  const initialized = useRef(false)

  useEffect(() => {
    if (initialized.current) return
    initialized.current = true

    const today = todayKey()
    const guardKey = `${KEYS.streak}:${today}`
    if (dailyGuard.has(guardKey)) return
    dailyGuard.add(guardKey)
    if (streak.last === today) return

    const yesterday = dayKey(-1)
    const nextCount = streak.last === yesterday ? streak.count + 1 : 1
    const history = Array.from(new Set([...streak.history, today])).slice(-21)

    setStreak({
      count: nextCount,
      last: today,
      best: Math.max(streak.best, nextCount),
      history,
    })
    setXp((prev) => prev + 25)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const addXp = useCallback(
    (amount: number) => {
      setXp((prev) => Math.max(0, prev + amount))
    },
    [setXp],
  )

  const level = Math.floor(xp / XP_PER_LEVEL) + 1
  const levelXp = xp % XP_PER_LEVEL
  const levelProgress = levelXp / XP_PER_LEVEL
  const spinAvailable = spin.last !== todayKey()

  const completeSpin = useCallback(
    (rewardXp: number) => {
      if (spin.last === todayKey()) return false
      setSpin({ last: todayKey(), count: spin.count + 1 })
      setXp((prev) => prev + rewardXp)
      return true
    },
    [setSpin, setXp, spin.count, spin.last],
  )

  const week = useMemo(
    () =>
      Array.from({ length: 7 }, (_, index) => {
        const offset = index - 6
        const date = dayKey(offset)
        const parsed = new Date(date)
        return {
          date,
          label: ['S', 'M', 'T', 'W', 'T', 'F', 'S'][parsed.getDay()],
          active: streak.history.includes(date),
          today: offset === 0,
        }
      }),
    [streak.history],
  )

  const badges: BadgeState[] = useMemo(() => {
    const favorites = options.favoritesCount ?? 0
    const state: Record<string, boolean> = {
      'first-blood': xp >= 100,
      'streak-3': streak.count >= 3,
      'streak-7': streak.count >= 7,
      'level-5': level >= 5,
      'level-10': level >= 10,
      spinner: spin.count > 0,
      collector: favorites >= 3,
      social: Boolean(options.referred),
    }
    return badgeCatalog.map((badge) => ({
      ...badge,
      unlocked: Boolean(state[badge.id]),
    }))
  }, [xp, streak.count, level, spin.count, options.favoritesCount, options.referred])

  return {
    xp,
    addXp,
    level,
    levelXp,
    levelProgress,
    xpToNext: XP_PER_LEVEL - levelXp,
    streak,
    week,
    spinAvailable,
    spins: spin.count,
    completeSpin,
    badges,
    unlockedBadges: badges.filter((badge) => badge.unlocked).length,
  }
}
