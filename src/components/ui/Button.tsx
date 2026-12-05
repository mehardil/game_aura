import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'glass' | 'danger'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  children: ReactNode
  variant?: Variant
  size?: Size
  to?: string
  href?: string
  external?: boolean
  fullWidth?: boolean
  loading?: boolean
}

const variants: Record<Variant, string> = {
  primary:
    'bg-neon-gradient bg-[length:180%_180%] text-[#08060f] font-semibold shadow-glow hover:shadow-glow-cyan hover:bg-[position:100%_50%] active:scale-[0.985]',
  secondary:
    'border border-white/10 bg-white/[0.05] text-ink backdrop-blur-xl hover:border-white/20 hover:bg-white/[0.09]',
  outline:
    'border border-white/15 bg-transparent text-ink hover:border-white/30 hover:bg-white/[0.04]',
  ghost: 'text-ink-soft hover:bg-white/[0.05] hover:text-ink',
  glass:
    'border border-white/10 bg-[#0d0d17]/70 text-ink shadow-card backdrop-blur-xl hover:border-white/20 hover:bg-[#12121f]/80',
  danger:
    'border border-rose-400/30 bg-rose-500/10 text-rose-200 hover:bg-rose-500/20',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-[13px] rounded-xl gap-1.5',
  md: 'h-11 px-5 text-sm rounded-2xl gap-2',
  lg: 'h-13 min-h-[52px] px-7 text-[15px] rounded-2xl gap-2.5',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  external,
  fullWidth,
  loading,
  className,
  disabled,
  type = 'button',
  ...rest
}: ButtonProps) {
  const classes = cn(
    'group relative inline-flex select-none items-center justify-center overflow-hidden font-medium transition-all duration-300 will-change-transform disabled:pointer-events-none disabled:opacity-50',
    variants[variant],
    sizes[size],
    fullWidth && 'w-full',
    className,
  )

  const content = (
    <>
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.45),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-30"
        />
      )}
      <span className="relative z-10 inline-flex items-center justify-center gap-[inherit] whitespace-nowrap">
        {loading && (
          <span
            className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
            aria-hidden="true"
          />
        )}
        {children}
      </span>
    </>
  )

  if (to && !disabled) {
    return (
      <Link to={to} className={classes} {...(rest as Record<string, unknown>)}>
        {content}
      </Link>
    )
  }

  if (href && !disabled) {
    return (
      <a
        href={href}
        className={classes}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        {...(rest as Record<string, unknown>)}
      >
        {content}
      </a>
    )
  }

  return (
    <button type={type} disabled={disabled || loading} className={classes} {...rest}>
      {content}
    </button>
  )
}
