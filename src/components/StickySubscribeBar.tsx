import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { planById } from '@/config/site'
import { useAuth } from '@/context/AuthContext'

const hiddenPaths = ['/checkout', '/dashboard', '/login', '/signup']

export function StickySubscribeBar() {
  const [visible, setVisible] = useState(false)
  const location = useLocation()
  const { isSubscribed } = useAuth()
  const plan = planById('monthly')

  const hidden =
    hiddenPaths.some((path) => location.pathname.startsWith(path)) ||
    location.pathname.startsWith('/payment-') ||
    isSubscribed

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 720)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (hidden) return null

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 90 }}
          animate={{ y: 0 }}
          exit={{ y: 90 }}
          transition={{ type: 'spring', stiffness: 260, damping: 30 }}
          className="fixed inset-x-0 bottom-0 z-[70] border-t border-white/10 bg-[#08080f]/92 px-4 pb-[calc(0.65rem+env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-2xl lg:hidden"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-[12px] font-semibold text-ink">
                Every game. Rs {plan.price.toLocaleString('en-US')}/mo.
              </p>
              <p className="text-[10px] text-ink-faint">JazzCash · cancel anytime</p>
            </div>
            <Link
              to="/landing"
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-neon-gradient px-4 text-[12px] font-bold text-[#08060f] shadow-glow"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Subscribe
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
