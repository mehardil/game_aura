import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle, ShieldCheck } from 'lucide-react'
import { siteConfig, whatsappLink } from '@/config/site'
import { Logo } from '@/components/Logo'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/context/ToastContext'

const columns = [
  {
    title: 'Explore',
    links: [
      { label: 'Games library', to: '/games' },
      { label: 'Free games', to: '/#free-games' },
      { label: 'Premium vault', to: '/#vault' },
      { label: 'Leaderboard', to: '/#leaderboard' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Quick subscribe', to: '/landing' },
      { label: 'Pricing', to: '/pricing' },
      { label: 'Checkout', to: '/checkout' },
      { label: 'Dashboard', to: '/dashboard' },
      { label: 'Login', to: '/login' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'FAQ', to: '/#faq' },
      { label: 'Verify payment', to: '/payment-failed' },
      { label: 'WhatsApp us', href: whatsappLink() },
      { label: 'Email support', href: `mailto:${siteConfig.supportEmail}` },
    ],
  },
]

export function Footer() {
  const { toast } = useToast()
  const [email, setEmail] = useState('')

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast('Enter a valid email to join the drop list.', 'error')
      return
    }
    toast('You are on the list. Watch your inbox for free game drops.', 'success')
    setEmail('')
  }

  return (
    <footer className="relative z-10 mt-10 border-t border-white/[0.06] bg-[#06060b]/60">
      <div className="container-x py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1.6fr]">
          <div>
            <Logo size="lg" />
            <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-ink-muted">
              {siteConfig.tagline} Pakistan&apos;s premium gaming subscription — hundreds of
              worlds, one pass, paid with JazzCash.
            </p>

            <form onSubmit={onSubmit} className="mt-7 max-w-sm">
              <label htmlFor="newsletter" className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-faint">
                Weekly game drops
              </label>
              <div className="mt-2.5 flex gap-2">
                <input
                  id="newsletter"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@email.com"
                  autoComplete="email"
                  className="input-field h-11 py-0 text-[13px]"
                />
                <Button type="submit" size="md" aria-label="Subscribe to newsletter" className="shrink-0 px-4">
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </form>

            <div className="mt-7 flex flex-wrap gap-2">
              {['JazzCash', 'Visa', 'Mastercard', 'Easypaisa'].map((method) => (
                <span
                  key={method}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-ink-faint"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-faint">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {'to' in link && link.to ? (
                        <Link
                          to={link.to}
                          className="text-[13px] text-ink-muted transition hover:text-ink"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={'href' in link ? link.href : '#'}
                          target={link.label === 'WhatsApp us' ? '_blank' : undefined}
                          rel="noopener noreferrer"
                          className="text-[13px] text-ink-muted transition hover:text-ink"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="col-span-2 sm:col-span-3">
              <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-300">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div className="flex-1">
                  <p className="text-[13px] font-medium text-ink">Secure JazzCash checkout</p>
                  <p className="text-[11px] text-ink-faint">Instant access · Cancel anytime</p>
                </div>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-3 py-2 text-[11px] font-semibold text-emerald-300 transition hover:bg-emerald-500/15"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-white/[0.06] pt-7 text-[11px] text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.</p>
          <p className="max-w-xl leading-relaxed">
            Free game data and artwork courtesy of{' '}
            <a
              href="https://www.freetogame.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-soft underline decoration-white/20 underline-offset-2 transition hover:text-neon-cyan"
            >
              FreeToGame
            </a>
            . All game titles and artwork belong to their respective publishers. GameAura is an
            independent subscription service.
          </p>
        </div>
      </div>
    </footer>
  )
}
