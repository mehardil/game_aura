import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, Loader2, Lock, MessageCircle, ShieldCheck } from 'lucide-react'
import { planById, whatsappLink } from '@/config/site'
import type { PlanId } from '@/types'
import { paymentService } from '@/services/payment'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'

interface VerifyPaymentFormProps {
  planId?: PlanId
  className?: string
  onSuccess?: () => void
}

export function VerifyPaymentForm({ planId = 'monthly', className, onSuccess }: VerifyPaymentFormProps) {
  const { activateSubscription } = useAuth()
  const { toast } = useToast()
  const navigate = useNavigate()
  const plan = planById(planId)
  const pending = paymentService.getPendingOrder()
  const [mobile, setMobile] = useState(pending?.mobile ?? '')
  const [transactionId, setTransactionId] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      const result = await paymentService.verifyPayment({
        mobile,
        transactionId,
        planId: pending?.planId ?? planId,
      })
      if (!result.success) throw new Error('We could not verify that payment yet.')
      activateSubscription(pending?.planId ?? planId, result.orderId)
      toast('Payment verified. Your pass is live.', 'success')
      onSuccess?.()
      navigate(`/payment-success?plan=${pending?.planId ?? planId}&verified=1`)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Verification failed. Try again.'
      setError(message)
      toast(message, 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className={cn('space-y-4', className)}>
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-faint">Verifying plan</p>
          <p className="mt-0.5 text-sm font-medium text-ink">{plan.name}</p>
        </div>
        <p className="font-display text-lg font-semibold text-ink">
          Rs {plan.price.toLocaleString('en-US')}
        </p>
      </div>

      <div>
        <label htmlFor="verify-mobile" className="mb-1.5 block text-[12px] font-medium text-ink-soft">
          JazzCash mobile number
        </label>
        <input
          id="verify-mobile"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={mobile}
          onChange={(event) => setMobile(event.target.value)}
          placeholder="0300 1234567"
          className="input-field"
          required
        />
      </div>

      <div>
        <label htmlFor="verify-txn" className="mb-1.5 block text-[12px] font-medium text-ink-soft">
          Transaction ID
        </label>
        <input
          id="verify-txn"
          type="text"
          value={transactionId}
          onChange={(event) => setTransactionId(event.target.value)}
          placeholder="From your JazzCash receipt (e.g. 4588123901)"
          className="input-field"
          required
        />
      </div>

      {error && (
        <p role="alert" className="rounded-xl border border-rose-400/25 bg-rose-500/10 px-3.5 py-2.5 text-[12px] text-rose-200">
          {error}
        </p>
      )}

      <Button type="submit" fullWidth size="lg" disabled={loading}>
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
        {loading ? 'Checking with JazzCash…' : 'Verify my payment'}
      </Button>

      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[10.5px] text-ink-faint">
        <span className="inline-flex items-center gap-1">
          <Lock className="h-3 w-3" /> Secure
        </span>
        <span className="inline-flex items-center gap-1">
          <CheckCircle2 className="h-3 w-3" /> Instant access
        </span>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-emerald-300/90 transition hover:text-emerald-200"
        >
          <MessageCircle className="h-3 w-3" /> Need help?
        </a>
      </div>

      <p className="text-center text-[10.5px] leading-relaxed text-ink-faint">
        {whatsappLink() && 'Payment checks are handled by our support team. '}
        Support responds on WhatsApp within minutes.
      </p>
    </form>
  )
}
