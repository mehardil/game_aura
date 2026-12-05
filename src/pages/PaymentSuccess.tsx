import { useEffect, useMemo, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  CalendarDays,
  Check,
  Gamepad2,
  LayoutDashboard,
  MessageCircle,
  PartyPopper,
  Receipt,
  Sparkles,
} from 'lucide-react'
import { addMonths, formatDate, formatNumber } from '@/utils/cn'
import { isPlanId, planById, whatsappLink } from '@/config/site'
import { paymentService } from '@/services/payment'
import { useAuth } from '@/context/AuthContext'
import { Seo } from '@/components/Seo'
import { Button } from '@/components/ui/Button'

export default function PaymentSuccess() {
  const [params] = useSearchParams()
  const { subscription, activateSubscription } = useAuth()
  const reduce = useReducedMotion()
  const planId = isPlanId(params.get('plan')) ? params.get('plan')! : subscription?.planId ?? 'monthly'
  const plan = planById(planId)
  const demo = params.get('demo') === '1' || !import.meta.env.VITE_JAZZCASH_PAYMENT_URL
  const pending = useMemo(() => paymentService.getPendingOrder(), [])
  const activated = useRef(false)

  useEffect(() => {
    if (activated.current) return
    activated.current = true
    if (!subscription || subscription.status !== 'active' || subscription.planId !== plan.id) {
      activateSubscription(plan.id, pending?.orderId)
    }
  }, [activateSubscription, pending?.orderId, plan.id, subscription])

  const renewsAt = subscription?.renewsAt ?? addMonths(new Date(), plan.interval === 'year' ? 12 : plan.interval === '3 months' ? 3 : 1).toISOString()
  const orderId = subscription?.orderId ?? pending?.orderId ?? `GA-${Date.now().toString(36).toUpperCase()}`
  const confetti = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => ({
        id: index,
        left: 6 + Math.random() * 88,
        delay: Math.random() * 0.8,
        duration: 2.4 + Math.random() * 2,
        color: ['#8B5CF6', '#22D3EE', '#F472B6', '#4F7CFF'][index % 4],
        size: 4 + Math.random() * 5,
      })),
    [],
  )

  return (
    <>
      <Seo title="Subscription Active — Welcome to GameAura" path="/payment-success" noindex />

      <section className="relative overflow-hidden pb-24 pt-32">
        <div className="absolute left-1/2 top-10 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-neon-purple/25 blur-[130px]" />
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          {!reduce &&
            confetti.map((piece) => (
              <motion.span
                key={piece.id}
                initial={{ y: -40, opacity: 0, rotate: 0 }}
                animate={{ y: 620, opacity: [0, 1, 1, 0], rotate: 360 }}
                transition={{
                  duration: piece.duration,
                  delay: piece.delay,
                  repeat: Infinity,
                  repeatDelay: 1.4,
                  ease: 'easeIn',
                }}
                className="absolute top-0 rounded-sm"
                style={{
                  left: `${piece.left}%`,
                  height: piece.size,
                  width: piece.size * 0.6,
                  background: piece.color,
                }}
              />
            ))}
        </div>

        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={reduce ? false : { scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="relative mx-auto flex h-24 w-24 items-center justify-center"
            >
              <span className="absolute inset-0 rounded-full border border-emerald-400/30" />
              <span className="absolute inset-2 animate-pulse-ring rounded-full border border-emerald-400/20" />
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-neon-gradient text-[#08060f] shadow-glow">
                <Check className="h-8 w-8" strokeWidth={3} />
              </span>
            </motion.div>

            <span className="eyebrow mt-6">
              <PartyPopper className="h-3 w-3 text-neon-pink" /> Payment successful
            </span>

            <h1 className="mt-5 font-display text-[clamp(2.8rem,7vw,5.5rem)] font-semibold leading-[0.92] tracking-[-0.04em]">
              YOU&apos;RE <span className="text-gradient">IN.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-[14px] leading-relaxed text-ink-muted sm:text-[15px]">
              Welcome to the Aura. Your {plan.name} is active — 500+ worlds are now unlocked on
              every device you own. Go make some questionable decisions at 3am.
            </p>

            <div className="mx-auto mt-8 grid max-w-2xl gap-3 text-left sm:grid-cols-3">
              {[
                { label: 'Plan', value: plan.name, icon: Sparkles },
                { label: 'Renews', value: formatDate(renewsAt), icon: CalendarDays },
                { label: 'Order', value: orderId, icon: Receipt },
              ].map((row) => {
                const Icon = row.icon
                return (
                  <div key={row.label} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
                    <Icon className="h-4 w-4 text-neon-cyan" />
                    <p className="mt-2.5 text-[9.5px] uppercase tracking-[0.18em] text-ink-faint">{row.label}</p>
                    <p className="mt-0.5 truncate text-[12.5px] font-medium text-ink">{row.value}</p>
                  </div>
                )
              })}
            </div>

            <div className="mt-7 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
              <Button to="/games" size="lg" className="w-full sm:w-auto">
                <Gamepad2 className="h-4 w-4" /> Start playing
              </Button>
              <Button to="/dashboard" size="lg" variant="secondary" className="w-full sm:w-auto">
                <LayoutDashboard className="h-4 w-4" /> Go to dashboard
              </Button>
            </div>

            <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-white/[0.08] bg-white/[0.02] p-5 text-left sm:p-6">
              <h2 className="font-display text-lg font-semibold">What happens now?</h2>
              <ol className="mt-4 space-y-3">
                {[
                  'Your pass is active immediately. No activation key needed.',
                  'Open any locked game and hit play — the lock is already gone.',
                  'Your streak starts today. Log in daily for bonus XP.',
                ].map((item, index) => (
                  <li key={item} className="flex items-start gap-3 text-[12.5px] leading-snug text-ink-muted">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/[0.05] text-[10px] font-semibold text-ink-soft">
                      {index + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>

            {demo && (
              <p className="mx-auto mt-5 max-w-xl rounded-xl border border-amber-400/20 bg-amber-500/[0.06] px-4 py-2.5 text-[10.5px] leading-relaxed text-amber-200/90">
                Demo activation: no real money moved. Connect a JazzCash webhook and set{' '}
                <code className="rounded bg-black/30 px-1">VITE_JAZZCASH_PAYMENT_URL</code> for live
                payments.
              </p>
            )}

            <p className="mt-6 text-[11px] text-ink-faint">
              Receipt sent to your email. Need an invoice?{' '}
              <a
                href={whatsappLink(`Hi GameAura! I need an invoice for ${orderId}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-emerald-300/90 underline decoration-emerald-300/30 underline-offset-2 hover:text-emerald-200"
              >
                <MessageCircle className="h-3 w-3" /> WhatsApp us
              </a>
            </p>

            <p className="mt-2 text-[10.5px] text-ink-faint">
              Order {orderId} · Rs {formatNumber(plan.price)} charged
            </p>

            <Link to="/" className="mt-6 inline-flex items-center gap-1.5 text-[11px] text-ink-faint transition hover:text-ink">
              Back to home <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
