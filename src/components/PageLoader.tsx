import { Logo } from '@/components/Logo'

export function PageLoader() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-5" role="status" aria-live="polite">
      <div className="relative">
        <span className="absolute inset-0 animate-ping rounded-full bg-neon-purple/30" />
        <Logo showWord={false} size="lg" className="relative" />
      </div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-ink-faint">Loading world</p>
    </div>
  )
}
