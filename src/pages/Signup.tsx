import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Lock, Mail, Phone, User, Wand2 } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { AuthLayout } from '@/components/AuthLayout'
import { Button } from '@/components/ui/Button'
import { Seo } from '@/components/Seo'

export default function Signup() {
  const { isAuthenticated, signup } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', mobile: '', password: '' })
  const [show, setShow] = useState(false)
  const [terms, setTerms] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (isAuthenticated) return <Navigate to="/dashboard" replace />

  const update = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [key]: event.target.value }))

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    setError('')
    if (!terms) {
      setError('Accept the terms to create your account.')
      return
    }
    if (form.mobile && !/^(?:\+92|0)?3\d{9}$/.test(form.mobile.replace(/[\s-]/g, ''))) {
      setError('That mobile number looks off. Use 0300 1234567 or leave it blank.')
      return
    }
    setLoading(true)
    try {
      signup(form)
      navigate('/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create your account.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Seo title="Create Account — GameAura" path="/signup" noindex />
      <AuthLayout
        badge="Join the Aura"
        title={
          <>
            Create your
            <br />
            <span className="text-gradient">player profile.</span>
          </>
        }
        subtitle="Free to join. Set up your streak, save favourites and get a head start on the weekly leaderboard."
        footer={
          <>
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-ink underline decoration-white/20 underline-offset-4 transition hover:text-neon-cyan">
              Sign in
            </Link>
          </>
        }
      >
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label htmlFor="signup-name" className="mb-1.5 block text-[12px] font-medium text-ink-soft">
              Gamer name
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
              <input
                id="signup-name"
                value={form.name}
                onChange={update('name')}
                placeholder="ShadowFury"
                autoComplete="nickname"
                className="input-field pl-11"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="signup-email" className="mb-1.5 block text-[12px] font-medium text-ink-soft">
              Email
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
              <input
                id="signup-email"
                type="email"
                value={form.email}
                onChange={update('email')}
                placeholder="you@email.com"
                autoComplete="email"
                className="input-field pl-11"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="signup-mobile" className="mb-1.5 block text-[12px] font-medium text-ink-soft">
              Mobile <span className="text-ink-faint">(optional)</span>
            </label>
            <div className="relative">
              <Phone className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
              <input
                id="signup-mobile"
                type="tel"
                inputMode="tel"
                value={form.mobile}
                onChange={update('mobile')}
                placeholder="0300 1234567"
                autoComplete="tel"
                className="input-field pl-11"
              />
            </div>
          </div>

          <div>
            <label htmlFor="signup-password" className="mb-1.5 block text-[12px] font-medium text-ink-soft">
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
              <input
                id="signup-password"
                type={show ? 'text' : 'password'}
                value={form.password}
                onChange={update('password')}
                placeholder="At least 6 characters"
                autoComplete="new-password"
                minLength={6}
                className="input-field pl-11 pr-11"
                required
              />
              <button
                type="button"
                onClick={() => setShow((prev) => !prev)}
                aria-label={show ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-ink-faint transition hover:text-ink"
              >
                {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <label className="flex items-start gap-2 text-[11px] leading-relaxed text-ink-muted">
            <input
              type="checkbox"
              checked={terms}
              onChange={(event) => setTerms(event.target.checked)}
              className="mt-0.5 h-3.5 w-3.5 rounded border-white/20 bg-white/5 accent-[#8B5CF6]"
            />
            <span>
              I agree to the GameAura terms, fair-play rules and privacy policy. I am 13 or older.
            </span>
          </label>

          {error && (
            <p role="alert" className="rounded-xl border border-rose-400/25 bg-rose-500/10 px-3.5 py-2.5 text-[12px] text-rose-200">
              {error}
            </p>
          )}

          <Button type="submit" fullWidth size="lg" loading={loading}>
            <Wand2 className="h-4 w-4" /> Create my account
          </Button>

          <p className="text-center text-[10px] leading-relaxed text-ink-faint">
            Free to join. No pass required to browse and play free games.
          </p>
        </form>
      </AuthLayout>
    </>
  )
}
