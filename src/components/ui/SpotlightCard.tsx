import type { ReactNode } from 'react'
import { useRef, type PointerEvent } from 'react'
import { cn } from '@/utils/cn'

interface SpotlightCardProps {
  children: ReactNode
  className?: string
  as?: 'div' | 'article' | 'li'
}

export function SpotlightCard({ children, className, as = 'div' }: SpotlightCardProps) {
  const ref = useRef<HTMLElement | null>(null)
  const Tag = as as 'div'

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    node.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    node.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
  }

  return (
    <Tag
      ref={ref as never}
      onPointerMove={onPointerMove}
      className={cn(
        'group/spot relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025] transition-colors duration-300 hover:border-white/[0.16]',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          background:
            'radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(139,92,246,0.14), transparent 65%)',
        }}
      />
      {children}
    </Tag>
  )
}
