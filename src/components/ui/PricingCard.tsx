import { Link } from 'react-router-dom'
import { Check, Sparkles } from 'lucide-react'
import type { Plan } from '@/types'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'

interface PricingCardProps {
  plan: Plan
  index?: number
}

export function PricingCard({ plan, index = 0 }: PricingCardProps) {
  const { isSubscribed, subscription } = useAuth()
  const isCurrent = isSubscribed && subscription?.planId === plan.id

  return (
    <div
      className={cn(
        'relative flex h-full flex-col rounded-3xl p-[1px]',
        plan.featured
          ? 'bg-[linear-gradient(135deg,#8B5CF6,#22D3EE_45%,#F472B6)] bg-[length:200%_200%] animate-gradient-pan shadow-glow'
          : 'bg-white/[0.08]',
      )}
    >
      {plan.badge && (
        <span className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/20 bg-[#0b0b14] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-ink shadow-card">
          <Sparkles className="mr-1 inline h-3 w-3 text-neon-cyan" />
          {plan.badge}
        </span>
      )}

      <div
        className={cn(
          'flex h-full flex-col rounded-[calc(1.5rem-1px)] border border-transparent p-6 sm:p-7',
          plan.featured
            ? 'bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.16),transparent_60%),#0a0a13]'
            : 'bg-[#0a0a12]',
        )}
        style={{ animationDelay: `${index * 90}ms` }}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold">{plan.name}</h3>
            <p className="mt-1 text-[13px] text-ink-muted">{plan.blurb}</p>
          </div>
          {plan.save && (
            <span className="shrink-0 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
              {plan.save}
            </span>
          )}
        </div>

        <div className="mt-6 flex items-end gap-1.5">
          <span className="mb-1 text-sm text-ink-muted">Rs</span>
          <span className="font-display text-5xl font-semibold leading-none tracking-tight">
            {plan.price.toLocaleString('en-US')}
          </span>
          <span className="mb-1.5 text-sm text-ink-muted">/{plan.interval}</span>
        </div>
        <p className="mt-2 text-[12px] text-ink-faint">
          {plan.perMonth < 800 ? `Works out to Rs ${plan.perMonth}/month` : 'Billed monthly · cancel anytime'}
        </p>

        <ul className="mt-6 flex-1 space-y-3">
          {plan.perks.map((perk) => (
            <li key={perk} className="flex items-start gap-2.5 text-[13px] leading-snug text-ink-soft">
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/[0.06]">
                <Check className="h-2.5 w-2.5 text-neon-cyan" aria-hidden="true" />
              </span>
              {perk}
            </li>
          ))}
        </ul>

        <div className="mt-7 space-y-3">
          {isCurrent ? (
            <Button to="/dashboard" variant="secondary" fullWidth size="lg">
              <Check className="h-4 w-4 text-emerald-300" /> Your current plan
            </Button>
          ) : (
            <Button to={`/checkout?plan=${plan.id}`} variant={plan.featured ? 'primary' : 'secondary'} fullWidth size="lg">
              Start {plan.name.split(' ')[0]}
            </Button>
          )}
          <p className="flex items-center justify-center gap-1.5 text-[11px] text-ink-faint">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-[#ff2e63]/15 text-[8px] font-bold text-[#ff5c8a]">
              JC
            </span>
            Pay with JazzCash · Secure · Cancel anytime
          </p>
        </div>
      </div>
    </div>
  )
}
