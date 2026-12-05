import { useCallback } from 'react'
import type { Game, GameLite } from '@/types'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { KEYS } from '@/services/storage'

export function useFavorites() {
  const [favorites, setFavorites] = useLocalStorage<GameLite[]>(KEYS.favorites, [])

  const has = useCallback(
    (slug: string) => favorites.some((item) => item.slug === slug),
    [favorites],
  )

  const toggle = useCallback(
    (game: Game | GameLite) => {
      const lite: GameLite = {
        slug: game.slug,
        title: game.title,
        image: 'thumbnail' in game ? game.thumbnail : game.image,
        genre: game.genre,
        free: game.free,
      }
      setFavorites((prev) => {
        if (prev.some((item) => item.slug === lite.slug)) {
          return prev.filter((item) => item.slug !== lite.slug)
        }
        return [lite, ...prev].slice(0, 24)
      })
      return !has(game.slug)
    },
    [has, setFavorites],
  )

  const remove = useCallback(
    (slug: string) => setFavorites((prev) => prev.filter((item) => item.slug !== slug)),
    [setFavorites],
  )

  return { favorites, has, toggle, remove, count: favorites.length }
}
