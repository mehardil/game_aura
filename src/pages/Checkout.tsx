import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  Check,
  ChevronDown,
  CreditCard,
  Lock,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react'
import type { PlanId } from '@/types'
import { isPlanId, planById, plans, siteConfig, whatsappLink } from '@/config/site'
import { paymentService } from '@/services/payment'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'
import { Seo } from '@/components/Seo'
import { Button } from '@/components/ui/Button'
import { VerifyPaymentForm } from '@/components/VerifyPaymentForm'
import { cn } from '@/utils/cn'

export default function Checkout() {
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const { toast } = useToast()
  const { user, isSubscribed, subscription } = useAuth()
  const planId: PlanId = isPlanId(params.get('plan')) ? (params.get('plan') as PlanId) : 'monthly'
  const plan = planById(planId)
  const [form, setForm] = useState({
    name: user?.name ?? '',
    email: user?.email ?? '',
    mobile: user?.mobile ?? '',
  })
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState('')
  const [showVerify, setShowVerify] = useState(false)

  const validate = () => {
    if (form.name.trim().length < 2) return 'Enter the name on your account.'
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) return 'Enter a valid email address.'
    if (!/^(?:\+92|0)?3\d{9}$/.test(form.mobile.replace(/[\s-]/g, '')))
      return 'Enter a valid Pakistani mobile number (e.g. 0300 1234567).'
    return ''
  }

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const message = validate()
    if (message) {
      setError(message)
      toast(message, 'error')
      return
    }
    setError('')
    setProcessing(true)
    try {
      const result = await paymentService.startCheckout({
        planId,
        name: form.name,
        email: form.email,
        mobile: form.mobile,
      })
      if (result.status === 'demo') {
        toast('Demo checkout complete — no real charge was made.', 'info')
        navigate(`/payment-success?plan=${plan.id}&demo=1`)
      } else {
        toast('Redirecting to JazzCash secure checkout…', 'info')
      }
    } catch {
      setError('Could not start checkout. Please try again or message us on WhatsApp.')
      toast('Checkout failed. Try again or contact support.', 'error')
    } finally {
      setProcessing(false)
    }
  }

  return (
    <>
      <Seo title="Secure Checkout — GameAura" path="/checkout" noindex />

      <section className="relative pb-20 pt-28 sm:pt-32">
        <div className="container-x">
          <Link
            to="/pricing"
            className="inline-flex items-center gap-1.5 text-[11.5px] text-ink-muted transition hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to pricing
          </Link>

          <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">
                <Lock className="h-3 w-3 text-neon-cyan" /> Secure checkout
              </span>
              <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-[0.95] tracking-tight">
                Almost <span className="text-gradient">in.</span>
              </h1>
              <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-ink-muted">
                One payment and the whole library opens. Pay with JazzCash — no card or bank
                account needed.
              </p>
            </div>

            <ol className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-ink-faint">
              {['Plan', 'Payment', 'Play'].map((step, index) => (
                <li key={step} className="flex items-center gap-2">
                  <span
                    className={cn(
                      'flex h-6 w-6 items-center justify-center rounded-full border text-[10px]',
                      index === 0
                        ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300'
                        : index === 1
                          ? 'border-transparent bg-neon-gradient text-[#08060f]'
                          : 'border-white/10 text-ink-faint',
                    )}
                  >
                    {index === 0 ? <Check className="h-3 w-3" /> : index + 1}
                  </span>
                  {step}
                  {index < 2 && <span className="h-px w-4 bg-white/10" />}
                </li>
              ))}
            </ol>
          </div>

          {isSubscribed && subscription && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.07] px-4 py-3">
              <p className="text-[12px] text-emerald-200">
                Your <span className="font-semibold">{planById(subscription.planId).name}</span> is
                already active. This checkout would start a new period.
              </p>
              <Button to="/dashboard" size="sm" variant="secondary">
                Go to dashboard
              </Button>
            </div>
          )}

          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_368px]">
            <div className="space-y-5">
              <div className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-lg font-semibold">1. Choose your pass</h2>
                  <span className="text-[10px] uppercase tracking-wider text-ink-faint">PKR</span>
                </div>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                  {plans.map((option) => {
                    const active = option.id === plan.id
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setParams({ plan: option.id }, { replace: true })}
                        aria-pressed={active}
                        className={cn(
                          'relative rounded-2xl border p-3.5 text-left transition',
                          active
                            ? 'border-neon-purple/50 bg-neon-purple/[0.08] shadow-glow'
                            : 'border-white/10 bg-white/[0.02] hover:border-white/20',
                        )}
                      >
                        {option.save && (
                          <span className="absolute right-2 top-2 rounded bg-emerald-500/15 px-1.5 py-0.5 text-[8px] font-bold text-emerald-300">
                            {option.save}
                          </span>
                        )}
                        <p className="text-[11px] font-medium text-ink-soft">{option.name}</p>
                        <p className="mt-1.5 font-display text-xl font-semibold">
                          Rs {option.price.toLocaleString('en-US')}
                        </p>
                        <p className="mt-0.5 text-[9.5px] text-ink-faint">
                          Rs {option.perMonth}/mo · {option.interval}
                        </p>
                        {active && (
                          <span className="absolute right-2.5 bottom-2.5 flex h-4 w-4 items-center justify-center rounded-full bg-neon-gradient text-[#08060f]">
                            <Check className="h-2.5 w-2.5" />
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>

              <form onSubmit={onSubmit} className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-6">
                <h2 className="font-display text-lg font-semibold">2. Your details</h2>
                <p className="mt-1 text-[11.5px] text-ink-faint">
                  Used to activate your pass and send the receipt. Guest checkout is fine.
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="checkout-name" className="mb-1.5 block text-[11.5px] font-medium text-ink-soft">
                      Full name
                    </label>
                    <input
                      id="checkout-name"
                      value={form.name}
                      onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                      placeholder="Hamza Raza"
                      autoComplete="name"
                      className="input-field"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-email" className="mb-1.5 block text-[11.5px] font-medium text-ink-soft">
                      Email
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      value={form.email}
                      onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                      placeholder="you@email.com"
                      autoComplete="email"
                      className="input-field"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-mobile" className="mb-1.5 block text-[11.5px] font-medium text-ink-soft">
                      JazzCash mobile
                    </label>
                    <input
                      id="checkout-mobile"
                      type="tel"
                      inputMode="tel"
                      value={form.mobile}
                      onChange={(event) => setForm((prev) => ({ ...prev, mobile: event.target.value }))}
                      placeholder="0300 1234567"
                      autoComplete="tel"
                      className="input-field"
                      required
                    />
                  </div>
                </div>

                <h2 className="mt-7 font-display text-lg font-semibold">3. Payment method</h2>
                <div className="mt-3 space-y-2.5">
                  <div className="flex items-center gap-3 rounded-2xl border border-[#ff2e63]/30 bg-[#ff2e63]/[0.06] p-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff2e63]/15 text-[11px] font-bold text-[#ff5c8a]">
                      JC
                    </span>
                    <div className="flex-1">
                      <p className="text-[12.5px] font-semibold text-ink">JazzCash</p>
                      <p className="text-[10px] text-ink-faint">Mobile wallet · instant confirmation</p>
                    </div>
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#ff2e63] text-white">
                      <Check className="h-3 w-3" />
                    </span>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.015] p-3.5 opacity-50">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.05] text-ink-faint">
                      <CreditCard className="h-4 w-4" />
                    </span>
                    <div className="flex-1">
                      <p className="text-[12.5px] font-medium text-ink-soft">Debit / credit card</p>
                      <p className="text-[10px] text-ink-faint">Coming soon</p>
                    </div>
                  </div>
                </div>

                {error && (
                  <p role="alert" className="mt-4 rounded-xl border border-rose-400/25 bg-rose-500/10 px-3.5 py-2.5 text-[12px] text-rose-200">
                    {error}
                  </p>
                )}

                {!siteConfig.jazzcashUrl && (
                  <p className="mt-4 rounded-xl border border-amber-400/20 bg-amber-500/[0.06] px-3.5 py-2.5 text-[10.5px] leading-relaxed text-amber-200/90">
                    Demo mode: the JazzCash gateway URL is not configured. This payment will
                    simulate activation so you can test the full flow. Add{' '}
                    <code className="rounded bg-black/30 px-1">VITE_JAZZCASH_PAYMENT_URL</code> to go
                    live.
                  </p>
                )}

                <Button type="submit" fullWidth size="lg" disabled={processing} className="mt-5">
                  <Wallet className="h-4 w-4" />
                  {processing
                    ? 'Starting secure checkout…'
                    : `Pay Rs ${plan.price.toLocaleString('en-US')} with JazzCash`}
                </Button>

                <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[10px] text-ink-faint">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="h-3 w-3 text-emerald-300" /> Secure payment
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Lock className="h-3 w-3" /> 256-bit encrypted
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Sparkles className="h-3 w-3 text-neon-purple" /> Instant access
                  </span>
                </div>
              </form>

              <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02]">
                <button
                  type="button"
                  onClick={() => setShowVerify((prev) => !prev)}
                  aria-expanded={showVerify}
                  className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition hover:bg-white/[0.02] sm:px-6"
                >
                  <div>
                    <p className="text-[13px] font-medium text-ink">Already paid? Verify your payment</p>
                    <p className="mt-0.5 text-[10.5px] text-ink-faint">
                      Use this if you were not redirected back automatically.
                    </p>
                  </div>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 shrink-0 text-ink-faint transition-transform',
                      showVerify && 'rotate-180',
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {showVerify && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden border-t border-white/[0.06]"
                    >
                      <div className="p-5 sm:p-6">
                        <VerifyPaymentForm planId={plan.id} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <aside className="h-fit lg:sticky lg:top-24">
              <div className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0a0a13]/90 p-5 shadow-card backdrop-blur-xl sm:p-6">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-purple/60 to-transparent" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-faint">
                  Order summary
                </p>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-lg font-semibold">{plan.name}</p>
                    <p className="text-[10.5px] text-ink-faint">Billed every {plan.interval}</p>
                  </div>
                  <p className="font-display text-xl font-semibold">Rs {plan.price.toLocaleString('en-US')}</p>
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-white/[0.07] pt-5">
                  {plan.perks.slice(0, 5).map((perk) => (
                    <li key={perk} className="flex items-start gap-2 text-[11.5px] leading-snug text-ink-muted">
                      <Check className="mt-0.5 h-3 w-3 shrink-0 text-emerald-300" />
                      {perk}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 space-y-2 border-t border-white/[0.07] pt-4 text-[12px]">
                  <div className="flex justify-between text-ink-muted">
                    <span>Subtotal</span>
                    <span>Rs {plan.price.toLocaleString('en-US')}</span>
                  </div>
                  <div className="flex justify-between text-ink-muted">
                    <span>Taxes</span>
                    <span>Included</span>
                  </div>
                  <div className="flex justify-between border-t border-white/[0.07] pt-2 font-semibold text-ink">
                    <span>Total today</span>
                    <span>Rs {plan.price.toLocaleString('en-US')}</span>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                  <p className="flex items-center gap-2 text-[10.5px] text-ink-muted">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" /> 7-day support guarantee
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 text-[10.5px] text-ink-muted">
                    <Sparkles className="h-3.5 w-3.5 text-neon-purple" /> Cancel anytime in your dashboard
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 text-[10.5px] text-ink-muted">
                    <Wallet className="h-3.5 w-3.5 text-neon-cyan" /> Powered by JazzCash
                  </p>
                </div>

                <a
                  href={whatsappLink('Hi GameAura! I need help with checkout.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-1.5 text-[10.5px] text-ink-faint transition hover:text-emerald-300"
                >
                  <MessageCircle className="h-3.5 w-3.5" /> Stuck? Message us on WhatsApp
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
