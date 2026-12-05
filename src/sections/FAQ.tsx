import { Mail, MessageCircle } from 'lucide-react'
import { faqItems } from '@/data/content'
import { siteConfig, whatsappLink } from '@/config/site'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Accordion } from '@/components/ui/Accordion'
import { Reveal } from '@/components/ui/Reveal'

export function FAQ() {
  return (
    <section id="faq" className="section-y relative scroll-mt-24">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="FAQ"
              title={
                <>
                  Questions?
                  <br />
                  <span className="text-gradient">Answered.</span>
                </>
              }
              description="Everything about passes, payments and progress. Still stuck? Our team is one message away."
            />

            <Reveal delay={0.1} className="mt-8">
              <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-300">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-base font-semibold">Talk to a human</p>
                    <p className="text-[11px] text-ink-faint">Average reply: 4 minutes</p>
                  </div>
                </div>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-2xl border border-emerald-400/25 bg-emerald-500/10 text-[13px] font-semibold text-emerald-300 transition hover:bg-emerald-500/15"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp support
                </a>
                <a
                  href={`mailto:${siteConfig.supportEmail}`}
                  className="mt-2.5 flex h-11 w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] text-[13px] font-medium text-ink-soft transition hover:bg-white/[0.06]"
                >
                  <Mail className="h-4 w-4" /> {siteConfig.supportEmail}
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.06}>
            <Accordion items={faqItems} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
