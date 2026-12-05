import { cn } from '@/utils/cn'

interface MarqueeProps {
  items: string[]
  reverse?: boolean
  className?: string
  itemClassName?: string
  duration?: number
}

export function Marquee({ items, reverse, className, itemClassName, duration = 34 }: MarqueeProps) {
  const row = [...items, ...items]

  return (
    <div
      className={cn('group/marquee relative flex overflow-hidden mask-fade-x', className)}
      aria-label="GameAura partners"
    >
      <div
        className={cn(
          'flex min-w-max shrink-0 items-center',
          reverse ? 'animate-marquee-reverse' : 'animate-marquee',
          'group-hover/marquee:[animation-play-state:paused] motion-reduce:animate-none',
        )}
        style={{ animationDuration: `${duration}s` }}
      >
        {row.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center">
            <span
              className={cn(
                'whitespace-nowrap px-8 font-display text-sm font-semibold uppercase tracking-[0.28em] text-white/30 transition-colors hover:text-white/70',
                itemClassName,
              )}
            >
              {item}
            </span>
            <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-gradient-to-br from-neon-purple to-neon-cyan" />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-bg to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-bg to-transparent sm:w-28" />
    </div>
  )
}
