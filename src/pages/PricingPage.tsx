import { Link } from 'react-router-dom'
import { ShieldCheck, Sparkles } from 'lucide-react'
import { Seo } from '@/components/Seo'
import { Pricing } from '@/sections/Pricing'
import { FAQ } from '@/sections/FAQ'
import { FinalCTA } from '@/sections/FinalCTA'
import { images } from '@/data/images'

export default function PricingPage() {
  return (
    <>
      <Seo
        title="Pricing — One Pass, Every World"
        description="GameAura passes from Rs 800/month. 500+ games, weekly drops, rewards and tournaments. Pay with JazzCash, cancel anytime."
        path="/pricing"
        image={images.page.pricing}
      />
      <section className="relative overflow-hidden pt-28 sm:pt-32">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="text-[11px] text-ink-faint">
            <Link to="/" className="transition hover:text-ink">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-ink-soft">Pricing</span>
          </nav>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="eyebrow">
              <Sparkles className="h-3 w-3 text-neon-cyan" /> Simple pricing
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-500/[0.08] px-3 py-1.5 text-[10.5px] text-emerald-300">
              <ShieldCheck className="h-3 w-3" /> No hidden fees
            </span>
          </div>
        </div>
      </section>
      <Pricing />
      <FAQ />
      <FinalCTA />
    </>
  )
}
