import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { PlanId, Subscription, User } from '@/types'
import { planById } from '@/config/site'
import { KEYS, storage } from '@/services/storage'
import { useToast } from '@/context/ToastContext'
import { addMonths } from '@/utils/cn'

interface AuthContextValue {
  user: User | null
  subscription: Subscription | null
  isAuthenticated: boolean
  isSubscribed: boolean
  login: (email: string, password: string) => User
  signup: (input: { name: string; email: string; password: string; mobile?: string }) => User
  logout: () => void
  activateSubscription: (planId: PlanId, orderId?: string) => Subscription
  cancelSubscription: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

const monthsFor = (planId: PlanId) => (planId === 'yearly' ? 12 : planId === 'quarterly' ? 3 : 1)

const isActive = (subscription: Subscription | null) => {
  if (!subscription) return false
  return new Date(subscription.renewsAt).getTime() > Date.now()
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const { toast } = useToast()
  const [user, setUser] = useState<User | null>(() => storage.get<User | null>(KEYS.user, null))
  const [subscription, setSubscription] = useState<Subscription | null>(() =>
    storage.get<Subscription | null>(KEYS.subscription, null),
  )

  const login = useCallback(
    (email: string, password: string) => {
      const clean = email.trim().toLowerCase()
      if (!/^\S+@\S+\.\S+$/.test(clean)) throw new Error('Enter a valid email address.')
      if (password.length < 6) throw new Error('Password must be at least 6 characters.')

      const existing = user
      const name =
        existing && existing.email === clean
          ? existing.name
          : clean === 'demo@gameaura.pk'
            ? 'Demo Player'
            : clean
                .split('@')[0]
                .replace(/[._-]+/g, ' ')
                .replace(/\b\w/g, (c) => c.toUpperCase())

      const next: User = { name, email: clean, mobile: existing?.mobile }
      setUser(next)
      storage.set(KEYS.user, next)
      toast(`Welcome back, ${name.split(' ')[0]}.`, 'success')
      return next
    },
    [toast, user],
  )

  const signup = useCallback(
    ({ name, email, password, mobile }: { name: string; email: string; password: string; mobile?: string }) => {
      if (name.trim().length < 2) throw new Error('Tell us your gamer name.')
      if (!/^\S+@\S+\.\S+$/.test(email.trim())) throw new Error('Enter a valid email address.')
      if (password.length < 6) throw new Error('Use at least 6 characters for your password.')

      const next: User = {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        mobile: mobile?.replace(/\s/g, ''),
      }
      setUser(next)
      storage.set(KEYS.user, next)
      toast(`Account created. Welcome to the Aura, ${next.name.split(' ')[0]}.`, 'success')
      return next
    },
    [toast],
  )

  const logout = useCallback(() => {
    setUser(null)
    storage.remove(KEYS.user)
    toast('Signed out. Your streak is safe.', 'info')
  }, [toast])

  const activateSubscription = useCallback(
    (planId: PlanId, orderId?: string) => {
      const plan = planById(planId)
      const now = new Date()
      const next: Subscription = {
        planId: plan.id,
        status: 'active',
        startedAt: now.toISOString(),
        renewsAt: addMonths(now, monthsFor(plan.id)).toISOString(),
        orderId,
      }
      setSubscription(next)
      storage.set(KEYS.subscription, next)
      toast(`${plan.name} activated. Go break something.`, 'success')
      return next
    },
    [toast],
  )

  const cancelSubscription = useCallback(() => {
    setSubscription((prev) => {
      if (!prev) return prev
      const next: Subscription = { ...prev, status: 'canceled' }
      storage.set(KEYS.subscription, next)
      return next
    })
    toast('Auto-renew is off. You keep access until the end of the period.', 'info')
  }, [toast])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      subscription,
      isAuthenticated: Boolean(user),
      isSubscribed: isActive(subscription),
      login,
      signup,
      logout,
      activateSubscription,
      cancelSubscription,
    }),
    [user, subscription, login, signup, logout, activateSubscription, cancelSubscription],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
