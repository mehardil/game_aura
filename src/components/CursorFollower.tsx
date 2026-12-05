import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

export function CursorFollower() {
  const reduce = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [active, setActive] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 180, damping: 22, mass: 0.5 })
  const ringY = useSpring(y, { stiffness: 180, damping: 22, mass: 0.5 })
  const dotX = useSpring(x, { stiffness: 700, damping: 40 })
  const dotY = useSpring(y, { stiffness: 700, damping: 40 })

  useEffect(() => {
    if (reduce) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    setEnabled(true)

    const onMove = (event: MouseEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
      const target = event.target as HTMLElement | null
      setActive(Boolean(target?.closest('a, button, [data-cursor="hover"]')))
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [reduce, x, y])

  if (!enabled) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[95] hidden lg:block">
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{ opacity: active ? 0.9 : 0.45, scale: active ? 1.7 : 1 }}
        transition={{ duration: 0.2 }}
        className="absolute -ml-4 -mt-4 h-8 w-8 rounded-full border border-white/60"
      />
      <motion.div
        style={{ x: dotX, y: dotY }}
        className="absolute -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-neon-cyan shadow-[0_0_10px_2px_rgba(34,211,238,0.8)]"
      />
    </div>
  )
}
