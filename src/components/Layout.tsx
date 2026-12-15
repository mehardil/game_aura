import { Suspense, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Outlet, useLocation, useOutlet } from 'react-router-dom'
import { useSmoothScroll, scrollToId, scrollToTop } from '@/hooks/useSmoothScroll'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { BackgroundFX } from '@/components/BackgroundFX'
import { ScrollProgress } from '@/components/ScrollProgress'
import { CursorFollower } from '@/components/CursorFollower'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { StickySubscribeBar } from '@/components/StickySubscribeBar'
import { ExitIntentPopup } from '@/components/ExitIntentPopup'
import { PageLoader } from '@/components/PageLoader'

export function Layout() {
  const location = useLocation()
  const outlet = useOutlet()
  const reduce = useReducedMotion()
  const isAuth = location.pathname === '/login' || location.pathname === '/signup'

  useSmoothScroll()

  useEffect(() => {
    if (location.hash) {
      const timer = window.setTimeout(() => scrollToId(location.hash.slice(1)), 120)
      return () => window.clearTimeout(timer)
    }
    scrollToTop(true)
  }, [location.pathname, location.hash])

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <BackgroundFX />
      <ScrollProgress />

      <a
        href="#main"
        className="sr-only z-[200] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:rounded-xl focus:bg-neon-purple focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      {!isAuth && <Navbar />}

      <main id="main" className="relative z-10">
        <Suspense fallback={<PageLoader />}>
          <motion.div
            key={location.pathname}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {outlet ?? <Outlet />}
          </motion.div>
        </Suspense>
      </main>

      {!isAuth && <Footer />}

      <CursorFollower />
      {!isAuth && <WhatsAppButton />}
      {!isAuth && <StickySubscribeBar />}
      <ExitIntentPopup />
    </div>
  )
}
