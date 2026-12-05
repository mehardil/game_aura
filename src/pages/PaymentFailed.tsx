import { Link, useSearchParams } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowLeft,
  Clock,
  CreditCard,
  HelpCircle,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Wallet,
  WifiOff,
} from 'lucide-react'
import { isPlanId, planById, whatsappLink } from '@/config/site'
import { paymentService } from '@/services/payment'
import { Seo } from '@/components/Seo'
import { Button } from '@/components/ui/Button'
import { VerifyPaymentForm } from '@/components/VerifyPaymentForm'

const reasons = [
  { icon: Wallet, title: 'Insufficient balance', copy: 'Top up your JazzCash wallet and try again.' },
  { icon: WifiOff, title: 'Connection dropped', copy: 'Slow 4G can interrupt the redirect. Retry when stable.' },
  { icon: Clock, title: 'Session timed out', copy: 'Checkout pages expire after a few minutes for security.' },
  { icon: CreditCard, title: 'Payment details', copy: 'Double-check your mobile number and PIN.' },
]

export default function PaymentFailed() {
  const [params] = useSearchParams()
  const pending = paymentService.getPendingOrder()
  const planId = pending?.planId ?? (isPlanId(params.get('plan')) ? params.get('plan')! : 'monthly')
  const plan = planById(planId)
  const orderId = pending?.orderId

  return (
    <>
      <Seo title="Payment Not Completed — GameAura" path="/payment-failed" noindex />

      <section className="relative overflow-hidden pb-24 pt-32">
        <div className="absolute left-1/2 top-16 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-rose-500/15 blur-[130px]" />
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-rose-400/25 bg-rose-500/10 text-rose-300">
              <AlertTriangle className="h-9 w-9" />
            </span>
            <span className="eyebrow mt-6">
              <ShieldCheck className="h-3 w-3 text-rose-300" /> Payment not completed
            </span>
            <h1 className="mt-5 font-display text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
              THAT DIDN&apos;T <span className="text-gradient">GO THROUGH.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-[14px] leading-relaxed text-ink-muted">
              No money should have left your wallet. If it did, do not panic — verify the
              transaction below or message us and we will sort it out fast.
            </p>
            {orderId && (
              <p className="mt-3 text-[11px] text-ink-faint">
                Reference: <span className="font-medium text-ink-soft">{orderId}</span>
              </p>
            )}
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl gap-5 lg:grid-cols-[1fr_400px]">
            <div className="space-y-5">
              <div className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-6">
                <h2 className="font-display text-lg font-semibold">Common culprits</h2>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {reasons.map((reason) => {
                    const Icon = reason.icon
                    return (
                      <div key={reason.title} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
                        <Icon className="h-4 w-4 text-rose-300" />
                        <p className="mt-2.5 text-[12px] font-medium text-ink">{reason.title}</p>
                        <p className="mt-1 text-[10.5px] leading-relaxed text-ink-faint">{reason.copy}</p>
                      </div>
                    )
                  })}
                </div>

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <Button to={`/checkout?plan=${plan.id}`} size="md" className="flex-1">
                    <RefreshCw className="h-4 w-4" /> Try again — Rs {plan.price.toLocaleString('en-US')}
                  </Button>
                  <Button
                    href={whatsappLink(orderId ? `Hi GameAura! My payment failed. Order ${orderId}.` : 'Hi GameAura! My payment failed.')}
                    external
                    variant="secondary"
                    size="md"
                    className="flex-1"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-300" /> WhatsApp support
                  </Button>
                </div>
              </div>

              <div className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neon-purple/10 text-neon-purple">
                    <HelpCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-base font-semibold">What if I was charged?</h2>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-ink-muted">
                      If JazzCash shows a successful transaction, use the verification form. It
                      checks your mobile number and transaction ID, then unlocks your pass
                      immediately. If that fails, WhatsApp us with a screenshot of the receipt.
                    </p>
                  </div>
                </div>
                <Link
                  to="/pricing"
                  className="mt-4 inline-flex items-center gap-1.5 text-[11px] text-ink-faint transition hover:text-ink"
                >
                  <ArrowLeft className="h-3 w-3" /> Back to plans
                </Link>
              </div>
            </div>

            <div className="h-fit rounded-3xl border border-white/[0.08] bg-[#0a0a13]/90 p-5 shadow-card sm:p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-faint">
                Verify a payment
              </p>
              <h2 className="mt-1.5 font-display text-xl font-semibold">Already paid?</h2>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-ink-faint">
                Enter the mobile number and transaction ID from your JazzCash receipt.
              </p>
              <VerifyPaymentForm planId={plan.id} className="mt-5" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
