const isBrowser = typeof window !== 'undefined'

export const KEYS = {
  user: 'ga:user',
  subscription: 'ga:subscription',
  favorites: 'ga:favorites',
  recent: 'ga:recent',
  xp: 'ga:xp',
  streak: 'ga:streak',
  spin: 'ga:spin',
  referral: 'ga:referral',
  pendingOrder: 'ga:pending-order',
  exitIntent: 'ga:exit-seen',
  freeGamesCache: 'ga:ftg:games:v2',
  gameDetailCache: (id: string | number) => `ga:ftg:detail:v2:${id}`,
} as const

export const storage = {
  get<T>(key: string, fallback: T): T {
    if (!isBrowser) return fallback
    try {
      const raw = window.localStorage.getItem(key)
      return raw ? (JSON.parse(raw) as T) : fallback
    } catch {
      return fallback
    }
  },
  set<T>(key: string, value: T) {
    if (!isBrowser) return
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* storage full or blocked */
    }
  },
  remove(key: string) {
    if (!isBrowser) return
    try {
      window.localStorage.removeItem(key)
    } catch {
      /* noop */
    }
  },
  session: {
    get<T>(key: string, fallback: T): T {
      if (!isBrowser) return fallback
      try {
        const raw = window.sessionStorage.getItem(key)
        return raw ? (JSON.parse(raw) as T) : fallback
      } catch {
        return fallback
      }
    },
    set<T>(key: string, value: T) {
      if (!isBrowser) return
      try {
        window.sessionStorage.setItem(key, JSON.stringify(value))
      } catch {
        /* noop */
      }
    },
  },
}
