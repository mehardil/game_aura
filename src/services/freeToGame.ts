import type { Game, Platform, SystemRequirements } from '@/types'
import { freeFallbackGames, findMockGame } from '@/data/games'
import { KEYS, storage } from '@/services/storage'
import { slugify } from '@/utils/cn'

const API_BASE = 'https://www.freetogame.com/api'
const CACHE_TTL = 1000 * 60 * 20
const REQUEST_TIMEOUT = 9000
const ACCENTS = ['#8B5CF6', '#22D3EE', '#F472B6', '#4F7CFF', '#FB3B8C']

export interface FreeGamesResult {
  games: Game[]
  source: 'api' | 'fallback'
  offline: boolean
}

interface ApiGame {
  id: number
  title: string
  thumbnail: string
  short_description: string
  game_url: string
  genre: string
  platform: string
  publisher: string
  developer: string
  release_date: string
  freetogame_profile_url: string
}

interface ApiGameDetail extends ApiGame {
  status: string
  description: string
  screenshots: { id: number; image: string }[]
  minimum_system_requirements?: {
    os?: string
    processor?: string
    memory?: string
    graphics?: string
    storage?: string
  }
}

interface CacheShape {
  at: number
  games: Game[]
}

const memory = new Map<string, Game[]>()

const hash = (value: string | number) => {
  const text = String(value)
  let h = 0
  for (let i = 0; i < text.length; i += 1) {
    h = (h * 31 + text.charCodeAt(i)) >>> 0
  }
  return h
}

const asPlatforms = (platform: string): Platform[] => {
  const out: Platform[] = []
  if (/windows|pc/i.test(platform)) out.push('PC')
  if (/browser|web/i.test(platform)) out.push('Browser')
  if (/android|ios|mobile/i.test(platform)) out.push('Mobile')
  return out.length ? out : ['PC']
}

const requirementsFor = (id: string | number, storageSize: string): SystemRequirements => ({
  os: 'Windows 10 64-bit',
  processor: 'Intel Core i5 / AMD Ryzen 5',
  memory: '8 GB RAM',
  graphics: 'NVIDIA GTX 1060 / AMD RX 580',
  storage: storageSize,
})

const stripHtml = (html: string) => {
  if (!html) return ''
  try {
    const doc = new DOMParser().parseFromString(html, 'text/html')
    return (doc.body.textContent || '').replace(/\s+/g, ' ').trim()
  } catch {
    return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
  }
}

const mapApiGame = (raw: ApiGame): Game => {
  const h = hash(raw.id)
  const size = `${18 + (h % 82)} GB`
  return {
    id: `api-${raw.id}`,
    slug: slugify(raw.title),
    title: raw.title,
    genre: raw.genre || 'Action',
    platforms: asPlatforms(raw.platform),
    thumbnail: raw.thumbnail,
    banner: raw.thumbnail,
    screenshots: [raw.thumbnail],
    shortDescription: raw.short_description,
    description: raw.short_description,
    developer: raw.developer,
    publisher: raw.publisher,
    releaseDate: raw.release_date,
    rating: Number((4 + (h % 10) / 10).toFixed(1)),
    size,
    players: 80_000 + (h % 1_400_000),
    downloads: 200_000 + (h % 4_000_000),
    free: true,
    tags: [raw.genre, 'Free to Play'].filter(Boolean),
    accent: ACCENTS[h % ACCENTS.length],
    requirements: requirementsFor(raw.id, size),
    gameUrl: raw.game_url,
    source: 'api',
  }
}

const mapApiDetail = (raw: ApiGameDetail, base: Game): Game => {
  const requirements = raw.minimum_system_requirements
  const description = stripHtml(raw.description)
  const screenshots = (raw.screenshots ?? []).map((s) => s.image).filter(Boolean)
  return {
    ...base,
    description: description.length > 80 ? description : base.description,
    screenshots: screenshots.length ? screenshots : base.screenshots,
    requirements: {
      os: requirements?.os || base.requirements.os,
      processor: requirements?.processor || base.requirements.processor,
      memory: requirements?.memory || base.requirements.memory,
      graphics: requirements?.graphics || base.requirements.graphics,
      storage: requirements?.storage || base.requirements.storage,
    },
    tags: Array.from(new Set([...base.tags, 'PC'])),
  }
}

async function request<T>(path: string): Promise<T> {
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT)
  try {
    const response = await fetch(`${API_BASE}${path}`, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    })
    if (!response.ok) throw new Error(`FreeToGame responded ${response.status}`)
    return (await response.json()) as T
  } finally {
    window.clearTimeout(timeout)
  }
}

const readCache = (): CacheShape | null => {
  const cached = storage.session.get<CacheShape | null>(KEYS.freeGamesCache, null)
  if (!cached || !Array.isArray(cached.games) || !cached.games.length) return null
  return cached
}

export async function getFreeGames(force = false): Promise<FreeGamesResult> {
  const cached = readCache()
  if (!force && cached && Date.now() - cached.at < CACHE_TTL) {
    return { games: cached.games, source: 'api', offline: false }
  }

  const memo = memory.get('games')
  if (!force && memo) return { games: memo, source: 'api', offline: false }

  try {
    const raw = await request<ApiGame[]>('/games?platform=pc')
    if (!Array.isArray(raw) || raw.length === 0) throw new Error('Empty feed')

    const seen = new Set<string>()
    const games = raw
      .map(mapApiGame)
      .filter((game) => {
        if (seen.has(game.slug)) return false
        seen.add(game.slug)
        return true
      })

    memory.set('games', games)
    storage.session.set<CacheShape>(KEYS.freeGamesCache, { at: Date.now(), games })
    return { games, source: 'api', offline: false }
  } catch {
    if (cached) {
      return { games: cached.games, source: 'api', offline: true }
    }
    return { games: freeFallbackGames, source: 'fallback', offline: true }
  }
}

export async function getGameBySlug(slug: string): Promise<Game | null> {
  const mock = findMockGame(slug)
  if (mock) return mock

  const { games } = await getFreeGames()
  const base = games.find((game) => game.slug === slug)
  if (!base) return null
  if (base.source === 'mock') return base

  const numericId = String(base.id).replace('api-', '')
  const cacheKey = KEYS.gameDetailCache(numericId)
  const cached = storage.session.get<Game | null>(cacheKey, null)
  if (cached) return cached

  try {
    const detail = await request<ApiGameDetail>(`/game?id=${numericId}`)
    const merged = mapApiDetail(detail, base)
    storage.session.set(cacheKey, merged)
    return merged
  } catch {
    return base
  }
}

export const clearFreeGamesCache = () => {
  memory.clear()
  storage.session.set<CacheShape | null>(KEYS.freeGamesCache, null)
}
