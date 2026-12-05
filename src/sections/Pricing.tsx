import { Check, Minus, ShieldCheck, Sparkles, Wallet } from 'lucide-react'
import { comparison, plans, whatsappLink } from '@/config/site'
import { PricingCard } from '@/components/ui/PricingCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'

export function Pricing() {
  return (
    <section id="pricing" className="section-y relative scroll-mt-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Pricing"
          title={
            <>
              One pass.
              <br className="hidden sm:block" /> <span className="text-gradient">Every world.</span>
            </>
          }
          description="Less than a pizza a month for 500+ games, weekly drops, rewards and tournaments. No hidden charges. No lock-in."
          align="center"
          className="mx-auto"
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3 lg:items-stretch">
          {plans.map((plan, index) => (
            <Reveal key={plan.id} delay={index * 0.07} className="h-full">
              <PricingCard plan={plan} index={index} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-5">
          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.025] px-5 py-4 sm:flex-row">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" /> Secure JazzCash checkout
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Wallet className="h-3.5 w-3.5 text-neon-cyan" /> No international card needed
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-neon-purple" /> Instant access
              </span>
            </div>
            <Button href={whatsappLink('Hi GameAura! Which plan should I choose?')} external variant="ghost" size="sm">
              Not sure? Ask on WhatsApp
            </Button>
          </div>
        </Reveal>

        <Reveal className="mt-14">
          <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02]">
            <div className="flex flex-col gap-1 border-b border-white/[0.07] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <div>
                <h3 className="font-display text-lg font-semibold">Compare passes</h3>
                <p className="mt-1 text-[12px] text-ink-muted">Everything is included. Longer passes just pay less.</p>
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-faint">
                All prices in PKR
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left">
                <thead>
                  <tr className="border-b border-white/[0.07]">
                    <th scope="col" className="px-5 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-faint sm:px-7">
                      Feature
                    </th>
                    {plans.map((plan) => (
                      <th
                        key={plan.id}
                        scope="col"
                        className={`px-4 py-4 text-center ${plan.featured ? 'bg-neon-purple/[0.06]' : ''}`}
                      >
                        <span className="block text-[12px] font-semibold text-ink">{plan.name}</span>
                        <span className="mt-0.5 block text-[10px] text-ink-faint">
                          Rs {plan.price.toLocaleString('en-US')}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.feature} className="border-b border-white/[0.05] last:border-0">
                      <th scope="row" className="px-5 py-3.5 text-left text-[12.5px] font-normal text-ink-soft sm:px-7">
                        {row.feature}
                      </th>
                      {row.plans.map((value, index) => (
                        <td
                          key={`${row.feature}-${index}`}
                          className={`px-4 py-3.5 text-center ${plans[index].featured ? 'bg-neon-purple/[0.04]' : ''}`}
                        >
                          {value === true ? (
                            <Check className="mx-auto h-4 w-4 text-emerald-300" aria-label="Included" />
                          ) : value === false ? (
                            <Minus className="mx-auto h-4 w-4 text-ink-faint" aria-label="Not included" />
                          ) : (
                            <span className="text-[11px] text-ink-muted">{value}</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
