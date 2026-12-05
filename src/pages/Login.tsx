import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Lock, Mail, Sparkles } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { whatsappLink } from '@/config/site'
import { AuthLayout } from '@/components/AuthLayout'
import { Button } from '@/components/ui/Button'
import { Seo } from '@/components/Seo'

export default function Login() {
  const { isAuthenticated, login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (isAuthenticated) return <Navigate to="/dashboard" replace />

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      login(email, password)
      navigate('/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not sign in. Try again.')
    } finally {
      setLoading(false)
    }
  }

  const demo = () => {
    setError('')
    try {
      login('demo@gameaura.pk', 'gameaura')
      navigate('/dashboard')
    } catch {
      setError('Demo account is unavailable. Try creating an account.')
    }
  }

  return (
    <>
      <Seo title="Login — GameAura" path="/login" noindex />
      <AuthLayout
        badge="Welcome back"
        title={
          <>
            Sign in and
            <br />
            <span className="text-gradient">keep playing.</span>
          </>
        }
        subtitle="Your streak, XP, favourites and cloud saves are exactly where you left them."
        footer={
          <>
            New to GameAura?{' '}
            <Link to="/signup" className="font-semibold text-ink underline decoration-white/20 underline-offset-4 transition hover:text-neon-cyan">
              Create a free account
            </Link>
          </>
        }
      >
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label htmlFor="login-email" className="mb-1.5 block text-[12px] font-medium text-ink-soft">
              Email
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@email.com"
                autoComplete="email"
                className="input-field pl-11"
                required
              />
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="login-password" className="text-[12px] font-medium text-ink-soft">
                Password
              </label>
              <a
                href={whatsappLink('Hi GameAura! I need help resetting my password.')}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10.5px] text-ink-faint transition hover:text-neon-cyan"
              >
                Forgot?
              </a>
            </div>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
              <input
                id="login-password"
                type={show ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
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

          <label className="flex items-center gap-2 text-[11.5px] text-ink-muted">
            <input
              type="checkbox"
              defaultChecked
              className="h-3.5 w-3.5 rounded border-white/20 bg-white/5 accent-[#8B5CF6]"
            />
            Keep me signed in on this device
          </label>

          {error && (
            <p role="alert" className="rounded-xl border border-rose-400/25 bg-rose-500/10 px-3.5 py-2.5 text-[12px] text-rose-200">
              {error}
            </p>
          )}

          <Button type="submit" fullWidth size="lg" loading={loading}>
            Sign in
          </Button>

          <div className="flex items-center gap-3 py-1">
            <span className="h-px flex-1 bg-white/[0.08]" />
            <span className="text-[10px] uppercase tracking-[0.18em] text-ink-faint">or</span>
            <span className="h-px flex-1 bg-white/[0.08]" />
          </div>

          <Button type="button" variant="secondary" fullWidth size="lg" onClick={demo}>
            <Sparkles className="h-4 w-4 text-neon-cyan" /> Use demo account
          </Button>
        </form>
      </AuthLayout>
    </>
  )
}
