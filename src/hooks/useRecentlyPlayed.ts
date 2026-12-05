import { useCallback } from 'react'
import type { Game, GameLite } from '@/types'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { KEYS } from '@/services/storage'

interface RecentEntry extends GameLite {
  playedAt: string
}

export function useRecentlyPlayed() {
  const [recent, setRecent] = useLocalStorage<RecentEntry[]>(KEYS.recent, [])

  const add = useCallback(
    (game: Game | GameLite) => {
      const entry: RecentEntry = {
        slug: game.slug,
        title: game.title,
        image: 'thumbnail' in game ? game.thumbnail : game.image,
        genre: game.genre,
        free: game.free,
        playedAt: new Date().toISOString(),
      }
      setRecent((prev) => [entry, ...prev.filter((item) => item.slug !== entry.slug)].slice(0, 8))
    },
    [setRecent],
  )

  const clear = useCallback(() => setRecent([]), [setRecent])

  return { recent, add, clear }
}
