import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, LayoutDashboard, LogIn, Menu, Sparkles, X } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { useAuth } from '@/context/AuthContext'
import { Logo } from '@/components/Logo'
import { Button } from '@/components/ui/Button'
import { Magnetic } from '@/components/ui/Magnetic'
import { cn } from '@/utils/cn'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { isAuthenticated, user } = useAuth()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const isActive = (to: string) =>
    to.startsWith('/#') ? false : location.pathname === to || location.pathname.startsWith(`${to}/`)

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[60]">
        <div className="container-x">
          <div
            className={cn(
              'mt-3 flex h-16 items-center justify-between gap-4 rounded-2xl border px-4 transition-all duration-500 sm:px-5',
              scrolled
                ? 'border-white/[0.09] bg-[#08080f]/80 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur-2xl'
                : 'border-transparent bg-transparent',
            )}
          >
            <Logo />

            <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
              {siteConfig.nav.map((item) =>
                item.to.startsWith('/#') ? (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="link-underline rounded-lg px-3 py-2 text-[13px] font-medium text-ink-soft transition hover:text-ink"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    data-active={isActive(item.to)}
                    className={({ isActive: active }) =>
                      cn(
                        'link-underline rounded-lg px-3 py-2 text-[13px] font-medium transition',
                        active || isActive(item.to) ? 'text-ink' : 'text-ink-soft hover:text-ink',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ),
              )}
            </nav>

            <div className="hidden items-center gap-2.5 lg:flex">
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[13px] font-medium text-ink-soft transition hover:border-white/20 hover:text-ink"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-neon-gradient text-[10px] font-bold text-[#07070d]">
                    {user?.name?.charAt(0).toUpperCase()}
                  </span>
                  <span className="max-w-[9rem] truncate">{user?.name}</span>
                  <LayoutDashboard className="h-3.5 w-3.5" />
                </Link>
              ) : (
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-[13px] font-medium text-ink-soft transition hover:text-ink"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  Login
                </Link>
              )}
              <Magnetic strength={0.18}>
                <Button to="/pricing" size="sm" className="pr-4">
                  <Sparkles className="h-3.5 w-3.5" />
                  Subscribe now
                </Button>
              </Magnetic>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-ink transition hover:bg-white/[0.08] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-[#07070d]/95 backdrop-blur-2xl lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-neon-purple/20 blur-[100px]" />
            <div className="absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-neon-pink/15 blur-[110px]" />

            <div className="container-x relative flex h-20 shrink-0 items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile" className="container-x relative flex flex-1 flex-col justify-center py-6">
              <div className="space-y-1">
                {siteConfig.nav.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 + index * 0.055, duration: 0.4 }}
                  >
                    <Link
                      to={item.to}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between border-b border-white/[0.06] py-4 font-display text-3xl font-semibold tracking-tight text-ink transition hover:text-neon-cyan"
                    >
                      {item.label}
                      <ArrowUpRight className="h-5 w-5 text-ink-faint" />
                    </Link>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.34 }}
                className="mt-8 space-y-3"
              >
                <Button to="/pricing" fullWidth size="lg" onClick={() => setMenuOpen(false)}>
                  <Sparkles className="h-4 w-4" /> Start subscription — Rs 800/mo
                </Button>
                {isAuthenticated ? (
                  <Button to="/dashboard" variant="secondary" fullWidth size="lg" onClick={() => setMenuOpen(false)}>
                    <LayoutDashboard className="h-4 w-4" /> My dashboard
                  </Button>
                ) : (
                  <Button to="/login" variant="secondary" fullWidth size="lg" onClick={() => setMenuOpen(false)}>
                    <LogIn className="h-4 w-4" /> Login
                  </Button>
                )}
                <p className="pt-3 text-center text-[11px] uppercase tracking-[0.24em] text-ink-faint">
                  JazzCash · Cancel anytime
                </p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
