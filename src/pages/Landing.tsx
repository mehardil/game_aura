import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Gamepad2,
  Loader2,
  Lock,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react'
import type { PlanId } from '@/types'
import { planById, siteConfig, whatsappLink } from '@/config/site'
import { images } from '@/data/images'
import { paymentService } from '@/services/payment'
import { Seo } from '@/components/Seo'
import { Logo } from '@/components/Logo'
import { cn, formatNumber } from '@/utils/cn'

const digitsOnly = (value: string) => value.replace(/\D/g, '').slice(0, 11)

const formatMobile = (value: string) => {
  const digits = digitsOnly(value)
  return digits.length > 4 ? `${digits.slice(0, 4)} ${digits.slice(4)}` : digits
}

const normalizeMobile = (value: string) => {
  let digits = digitsOnly(value)
  if (digits.length === 10 && digits.startsWith('3')) digits = `0${digits}`
  return digits
}

const isValidMobile = (value: string) => /^03\d{9}$/.test(normalizeMobile(value))

const planOptions: { id: PlanId; label: string }[] = [
  { id: 'monthly', label: 'Monthly' },
  { id: 'quarterly', label: '3 months' },
  { id: 'yearly', label: 'Yearly' },
]

function JazzCashMark() {
  return (
    <span className="flex shrink-0 items-center gap-1.5">
      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-[#ff2e63] to-[#ff7a18] text-[12px] font-black leading-none text-white shadow-[0_2px_10px_rgba(255,46,99,0.4)]">
        J
      </span>
      <span className="font-display text-[12.5px] font-bold tracking-tight text-ink">
        Jazz<span className="text-[#ff5c8a]">Cash</span>
      </span>
    </span>
  )
}

const perks = [
  { icon: Gamepad2, label: '500+ games', copy: 'Free-to-play + premium vault' },
  { icon: Zap, label: 'Instant access', copy: 'Play seconds after paying' },
  { icon: ShieldCheck, label: 'No card needed', copy: 'Pay from your JazzCash wallet' },
]

export default function Landing() {
  const navigate = useNavigate()
  const reduce = useReducedMotion()
  const [plan, setPlan] = useState<PlanId>('monthly')
  const [mobile, setMobile] = useState('')
  const [terms, setTerms] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const selected = planById(plan)
  const ready = isValidMobile(mobile) && terms

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!isValidMobile(mobile)) {
      setError('Enter a valid 11-digit JazzCash number (e.g. 0300 1234567).')
      return
    }
    if (!terms) {
      setError('Please accept the terms to continue.')
      return
    }
    setError('')
    setLoading(true)
    try {
      const result = await paymentService.startQuickCheckout({ planId: plan, mobile })
      if (result.status === 'demo') {
        navigate(`/payment-success?plan=${plan}&demo=1`)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not start checkout. Try again.')
      setLoading(false)
    }
  }

  return (
    <>
      <Seo
        title="Subscribe with JazzCash — GameAura"
        description="Get your GameAura pass in under a minute. Enter your JazzCash number, subscribe from Rs 800/month, and unlock 500+ games instantly."
        path="/landing"
        image={images.hero.atmosphere}
      />

      <div className="relative isolate min-h-screen overflow-x-clip bg-[#07070d] text-ink">
        {/* ambient */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
          <div className="absolute inset-0 bg-mesh opacity-70" />
          <div className="absolute -left-32 top-10 h-[26rem] w-[26rem] rounded-full bg-neon-purple/25 blur-[130px]" />
          <div className="absolute -right-24 bottom-0 h-[24rem] w-[24rem] rounded-full bg-neon-pink/15 blur-[140px]" />
        </div>

        <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
          {/* Hero */}
          <section className="relative isolate flex min-h-[46svh] flex-col justify-between overflow-hidden px-5 pb-10 pt-5 sm:px-8 lg:my-4 lg:min-h-0 lg:rounded-[2rem] lg:border lg:border-white/[0.06] lg:px-10 lg:py-10">
            <div className="pointer-events-none absolute inset-0 z-0">
              <img
                src={images.hero.atmosphere}
                alt=""
                aria-hidden="true"
                className="h-full w-full scale-105 object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#07070d]/25 via-[#07070d]/45 to-[#07070d]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(139,92,246,0.32),transparent_62%)]" />
              <div className="absolute inset-0 [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.03)_0px,rgba(255,255,255,0.03)_1px,transparent_1px,transparent_3px)] opacity-25" />
            </div>

            <div className="relative z-10 flex items-center justify-between">
              <Logo />
              <Link
                to="/"
                className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-2 text-[11px] font-medium text-ink-soft backdrop-blur transition hover:border-white/25 hover:text-ink sm:inline-flex"
              >
                Explore site <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="relative z-10 mt-12 lg:mt-0">
              <motion.span
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-soft backdrop-blur"
              >
                <Sparkles className="h-3.5 w-3.5 text-neon-cyan" /> Season 04 · New drops weekly
              </motion.span>

              <motion.h1
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.05 }}
                className="mt-5 font-display text-[clamp(2.6rem,9vw,4.6rem)] font-bold leading-[0.92] tracking-[-0.04em]"
              >
                Unlimited
                <br />
                <span className="text-gradient text-shadow-glow">worlds.</span>
                <br />
                One pass.
              </motion.h1>

              <motion.p
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12 }}
                className="mt-5 max-w-md text-[13.5px] leading-relaxed text-ink-soft sm:text-[14.5px]"
              >
                Hundreds of free-to-play hits and blockbuster titles, weekly drops, XP rewards and
                tournaments — for the price of a pizza.
              </motion.p>

              <div className="mt-7 grid max-w-md grid-cols-3 gap-2.5">
                {[
                  { value: '500+', label: 'Games' },
                  { value: '12.4K', label: 'Gamers' },
                  { value: '99.9%', label: 'Uptime' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/[0.08] bg-white/[0.04] px-3 py-3 backdrop-blur-sm"
                  >
                    <p className="font-display text-lg font-semibold leading-none tracking-tight">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[9.5px] uppercase tracking-[0.16em] text-ink-faint">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <ul className="mt-7 hidden gap-4 lg:flex">
                {perks.map((perk) => {
                  const Icon = perk.icon
                  return (
                    <li key={perk.label} className="flex items-start gap-2">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-neon-cyan">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <span>
                        <span className="block text-[12px] font-semibold text-ink">{perk.label}</span>
                        <span className="block text-[10.5px] text-ink-faint">{perk.copy}</span>
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>

            <p className="relative z-10 mt-10 hidden text-[10.5px] text-ink-faint lg:block">
              © {new Date().getFullYear()} {siteConfig.legalName} · Pay with JazzCash
            </p>
          </section>

          {/* Subscribe sheet */}
          <section className="relative flex flex-1 justify-center px-4 pb-10 sm:px-8 lg:items-center lg:px-10">
            <div className="flex w-full max-w-[440px] flex-col items-center lg:my-auto">
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative -mt-6 w-full rounded-t-[2rem] border border-white/[0.09] bg-[#0a0a13]/85 p-5 shadow-[0_30px_90px_-40px_rgba(139,92,246,0.7)] backdrop-blur-2xl sm:rounded-[2rem] sm:p-7 lg:mt-0"
              >
              <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-neon-purple/70 to-transparent" />

              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-faint">
                    Get your pass
                  </p>
                  <h2 className="mt-1 font-display text-[18px] font-semibold leading-snug tracking-tight sm:text-xl">
                    Enter your JazzCash number
                  </h2>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-neon-gradient text-[#08060f] shadow-glow">
                  <Gamepad2 className="h-5 w-5" />
                </span>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-1.5 rounded-2xl border border-white/[0.07] bg-black/25 p-1.5">
                {planOptions.map((option) => {
                  const active = option.id === plan
                  const p = planById(option.id)
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setPlan(option.id)}
                      aria-pressed={active}
                      className={cn(
                        'relative rounded-xl px-1.5 py-2 text-center transition',
                        active
                          ? 'bg-white/[0.09] text-ink shadow-inset'
                          : 'text-ink-muted hover:text-ink',
                      )}
                    >
                      <span className="block text-[11.5px] font-semibold leading-tight">{option.label}</span>
                      <span className="mt-0.5 block text-[9.5px] text-ink-faint">
                        Rs {formatNumber(p.price)}
                      </span>
                      <span
                        className={cn(
                          'mt-0.5 block text-[8px] font-bold uppercase tracking-wide',
                          p.save ? 'text-emerald-300' : 'text-transparent',
                        )}
                      >
                        {p.save ? p.save.replace('Save ', 'Save ') : '—'}
                      </span>
                    </button>
                  )
                })}
              </div>

              <form onSubmit={onSubmit} className="mt-4" noValidate>
                <label htmlFor="jc-mobile" className="mb-1.5 block text-[11.5px] font-medium text-ink-soft">
                  JazzCash mobile number
                </label>
                <div
                  className={cn(
                    'flex items-center gap-3 rounded-2xl border bg-white/[0.04] px-4 py-3.5 transition focus-within:bg-white/[0.06]',
                    error
                      ? 'border-rose-400/50 focus-within:border-rose-400/70'
                      : mobile && isValidMobile(mobile)
                        ? 'border-emerald-400/40 focus-within:border-emerald-400/60'
                        : 'border-white/10 focus-within:border-neon-purple/60',
                  )}
                >
                  <JazzCashMark />
                  <span aria-hidden="true" className="h-6 w-px bg-white/10" />
                  <input
                    id="jc-mobile"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    value={formatMobile(mobile)}
                    onChange={(event) => {
                      setMobile(digitsOnly(event.target.value))
                      if (error) setError('')
                    }}
                    placeholder="3XX - XXXXXXX"
                    maxLength={12}
                    className="w-full bg-transparent text-[15px] font-medium tracking-wide text-ink placeholder:font-normal placeholder:tracking-normal placeholder:text-ink-faint focus:outline-none"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'jc-error' : undefined}
                  />
                  {mobile && isValidMobile(mobile) && (
                    <BadgeCheck className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  )}
                </div>

                <button
                  type="submit"
                  disabled={!ready || loading}
                  className={cn(
                    'group relative mt-3 flex min-h-[52px] w-full items-center justify-center gap-2 overflow-hidden rounded-2xl text-[15px] font-bold transition-all duration-300',
                    ready && !loading
                      ? 'bg-neon-gradient text-[#08060f] shadow-glow hover:shadow-glow-cyan active:scale-[0.99]'
                      : 'cursor-not-allowed bg-white/[0.08] text-ink-faint',
                  )}
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Starting checkout…
                    </>
                  ) : (
                    <>
                      Subscribe — Rs {formatNumber(selected.price)}/{selected.interval}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>

                {error && (
                  <p id="jc-error" role="alert" className="mt-2.5 text-[11px] font-medium text-rose-300">
                    {error}
                  </p>
                )}

                <p className="mt-3 text-center text-[11.5px] text-ink-faint">
                  Price point:{' '}
                  <span className="font-semibold text-ink-soft">
                    Rs {formatNumber(selected.price)}/{selected.interval} Inc. Tax
                  </span>
                </p>

                <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-[11px] leading-relaxed text-ink-muted">
                  <input
                    type="checkbox"
                    checked={terms}
                    onChange={(event) => {
                      setTerms(event.target.checked)
                      if (error) setError('')
                    }}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition',
                      terms
                        ? 'border-transparent bg-neon-gradient text-[#08060f]'
                        : 'border-white/25 bg-white/[0.04]',
                    )}
                  >
                    {terms && <Check className="h-3 w-3" strokeWidth={3} />}
                  </span>
                  <span>
                    By signing in, you agree to the{' '}
                    <Link to="/pricing" className="font-medium text-neon-cyan underline decoration-neon-cyan/40 underline-offset-2">
                      Terms of Use
                    </Link>{' '}
                    and{' '}
                    <Link to="/#faq" className="font-medium text-neon-cyan underline decoration-neon-cyan/40 underline-offset-2">
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>

                <p className="mt-3 rounded-xl border border-white/[0.06] bg-black/20 px-3 py-2.5 text-[10px] leading-relaxed text-ink-faint">
                  * Subscribe dabane se aap GameAura ki subscription activate karenge. Fee Rs{' '}
                  {formatNumber(selected.price)}/{selected.interval} Inc. Tax hai, jo automatically
                  deduct hogi. Cancel anytime from your dashboard.
                </p>
              </form>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                <div className="flex items-center gap-1.5 text-[10px] text-ink-faint">
                  <Lock className="h-3 w-3 text-emerald-300" /> Secure · Instant · No card
                </div>
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-1 text-[10.5px] font-medium text-ink-soft transition hover:text-ink"
                >
                  Compare plans <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </motion.div>

            <p className="mt-4 text-center text-[10.5px] text-ink-faint">
              Need help?{' '}
              <a
                href={whatsappLink('Hi GameAura! I need help subscribing.')}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-300/90 underline decoration-emerald-300/30 underline-offset-2 hover:text-emerald-200"
              >
                Message us on WhatsApp
              </a>
            </p>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
