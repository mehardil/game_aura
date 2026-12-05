import { lazy, Suspense } from 'react'
import { Seo } from '@/components/Seo'
import { siteConfig } from '@/config/site'
import { FreeGames } from '@/sections/FreeGames'
import { Partners } from '@/sections/Partners'
import { PremiumCollection } from '@/sections/PremiumCollection'
import { HowItWorks } from '@/sections/HowItWorks'
import { WhyUs } from '@/sections/WhyUs'
import { Engagement } from '@/sections/Engagement'
import { Pricing } from '@/sections/Pricing'
import { Testimonials } from '@/sections/Testimonials'
import { FAQ } from '@/sections/FAQ'
import { FinalCTA } from '@/sections/FinalCTA'

const Hero = lazy(() => import('@/sections/Hero').then((m) => ({ default: m.Hero })))

function HeroFallback() {
  return (
    <section
      aria-label="GameAura hero"
      className="relative flex min-h-[calc(100svh-76px)] flex-col justify-end overflow-hidden pt-[76px]"
    >
      <div className="pointer-events-none absolute inset-0 bg-mesh opacity-80" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 sm:px-8 lg:px-10">
        <p className="font-display text-[clamp(34px,6vw,96px)] font-semibold leading-none tracking-tight">
          GameAura<span className="text-gradient">.</span>
        </p>
        <p className="mt-6 max-w-xl font-display text-[clamp(15px,1.75vw,24px)] leading-snug text-ink-soft">
          Unlimited worlds. One pass. 500+ games for Rs 800 a month.
        </p>
      </div>
    </section>
  )
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  potentialAction: {
    '@type': 'SearchAction',
    target: `${siteConfig.url}/games?q={search_term_string}`,
    'query-input': 'required name=search_term_string',
  },
}

export default function Home() {
  return (
    <>
      <Seo
        title="GameAura — Unlimited Worlds. One Pass."
        description={siteConfig.description}
        path="/"
        jsonLd={jsonLd}
      />
      <Suspense fallback={<HeroFallback />}>
        <Hero />
      </Suspense>
      <FreeGames />
      <Partners />
      <PremiumCollection />
      <HowItWorks />
      <WhyUs />
      <Engagement />
      <Pricing />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </>
  )
}
