export type PlanId = 'monthly' | 'quarterly' | 'yearly'

export interface Plan {
  id: PlanId
  name: string
  price: number
  perMonth: number
  interval: string
  badge?: string
  featured?: boolean
  blurb: string
  perks: string[]
  save?: string
}

export type Platform = 'PC' | 'Browser' | 'Mobile' | 'Console'

export interface SystemRequirements {
  os: string
  processor: string
  memory: string
  graphics: string
  storage: string
}

export interface Game {
  id: string | number
  slug: string
  title: string
  genre: string
  platforms: Platform[]
  thumbnail: string
  banner?: string
  screenshots: string[]
  shortDescription: string
  description: string
  developer?: string
  publisher?: string
  releaseDate?: string
  rating: number
  size: string
  players: number
  downloads: number
  free: boolean
  featured?: boolean
  tags: string[]
  accent: string
  requirements: SystemRequirements
  gameUrl?: string
  trailerYouTubeId?: string
  source: 'api' | 'mock'
}

export interface GameLite {
  slug: string
  title: string
  image: string
  genre: string
  free: boolean
}

export interface Subscription {
  planId: PlanId
  status: 'active' | 'canceled'
  startedAt: string
  renewsAt: string
  orderId?: string
}

export interface User {
  name: string
  email: string
  mobile?: string
}

export interface PendingOrder {
  orderId: string
  planId: PlanId
  name: string
  email: string
  mobile: string
  amount: number
  createdAt: string
}
