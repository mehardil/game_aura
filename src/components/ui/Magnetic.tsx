import { useRef, type ReactNode } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import { cn } from '@/utils/cn'

interface MagneticProps {
  children: ReactNode
  className?: string
  strength?: number
  disabled?: boolean
}

export function Magnetic({ children, className, strength = 0.25, disabled }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 200, damping: 18, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 200, damping: 18, mass: 0.4 })

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onPointerMove={(event) => {
        if (disabled || reduce) return
        const node = ref.current
        if (!node) return
        const rect = node.getBoundingClientRect()
        const offsetX = event.clientX - (rect.left + rect.width / 2)
        const offsetY = event.clientY - (rect.top + rect.height / 2)
        x.set(offsetX * strength)
        y.set(offsetY * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
      className={cn('inline-flex', className)}
    >
      {children}
    </motion.div>
  )
}
