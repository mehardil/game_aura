import { useId } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'

interface LogoProps {
  className?: string
  showWord?: boolean
  size?: 'sm' | 'md' | 'lg'
}

const sizes = { sm: 'h-7 w-7', md: 'h-9 w-9', lg: 'h-11 w-11' }
const textSizes = { sm: 'text-base', md: 'text-lg', lg: 'text-xl' }

export function Logo({ className, showWord = true, size = 'md' }: LogoProps) {
  const id = useId().replace(/:/g, '')

  return (
    <Link
      to="/"
      aria-label="GameAura home"
      className={cn('group inline-flex items-center gap-2.5', className)}
    >
      <span className={cn('relative', sizes[size])}>
        <span className="absolute inset-0 rounded-xl bg-neon-gradient opacity-30 blur-md transition-opacity duration-300 group-hover:opacity-60" />
        <svg viewBox="0 0 64 64" className="relative h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id={`logo-gradient-${id}`} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8B5CF6" />
              <stop offset="0.52" stopColor="#22D3EE" />
              <stop offset="1" stopColor="#F472B6" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="18" fill="#0A0A12" />
          <path
            d="M32 9 52 21v22L32 55 12 43V21L32 9Z"
            fill="none"
            stroke={`url(#logo-gradient-${id})`}
            strokeWidth="3"
          />
          <path d="M32 20 43 27v14L32 48 21 41V27L32 20Z" fill={`url(#logo-gradient-${id})`} fillOpacity="0.92" />
        </svg>
      </span>
      {showWord && (
        <span className={cn('font-display font-bold tracking-[-0.04em]', textSizes[size])}>
          GAME<span className="text-gradient">AURA</span>
        </span>
      )}
    </Link>
  )
}
