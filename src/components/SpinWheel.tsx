import { useState } from 'react'
import { motion } from 'framer-motion'
import { RotateCw, Sparkles, Trophy } from 'lucide-react'
import { cn } from '@/utils/cn'

export interface WheelReward {
  label: string
  xp: number
}

const segments: WheelReward[] = [
  { label: '+50 XP', xp: 50 },
  { label: 'Free Spin', xp: 30 },
  { label: '+100 XP', xp: 100 },
  { label: 'Rare Badge', xp: 75 },
  { label: '+25 XP', xp: 25 },
  { label: 'Mystery', xp: 120 },
  { label: '+75 XP', xp: 75 },
  { label: 'Jackpot', xp: 250 },
]

const sliceColors = [
  '#8B5CF6',
  '#1a1630',
  '#22D3EE',
  '#101a26',
  '#F472B6',
  '#1a1630',
  '#4F7CFF',
  '#101a26',
]

const wheelGradient = `conic-gradient(from -22.5deg, ${segments
  .map((_, index) => {
    const start = index * 45
    return `${sliceColors[index]} ${start}deg ${start + 45}deg`
  })
  .join(', ')})`

interface SpinWheelProps {
  available: boolean
  onReward: (reward: WheelReward) => boolean
  className?: string
}

export function SpinWheel({ available, onReward, className }: SpinWheelProps) {
  const [rotation, setRotation] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [result, setResult] = useState<WheelReward | null>(null)
  const [pendingIndex, setPendingIndex] = useState<number | null>(null)

  const spin = () => {
    if (!available || spinning) return
    const index = Math.floor(Math.random() * segments.length)
    const center = index * 45 + 22.5
    const desired = (360 - center) % 360
    const current = ((rotation % 360) + 360) % 360
    const delta = (desired - current + 360) % 360
    setPendingIndex(index)
    setResult(null)
    setSpinning(true)
    setRotation(rotation + 360 * 6 + delta)
  }

  const finish = () => {
    if (!spinning || pendingIndex === null) return
    setSpinning(false)
    const reward = segments[pendingIndex]
    setResult(reward)
    onReward(reward)
    setPendingIndex(null)
  }

  return (
    <div className={cn('flex flex-col items-center', className)}>
      <div className="relative h-[264px] w-[264px] sm:h-[296px] sm:w-[296px]">
        <div className="absolute inset-0 rounded-full bg-neon-gradient opacity-20 blur-2xl" />

        <div className="absolute left-1/2 top-[-7px] z-20 -translate-x-1/2">
          <div className="h-0 w-0 border-x-[9px] border-t-[16px] border-x-transparent border-t-white drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]" />
        </div>

        <motion.div
          animate={{ rotate: rotation }}
          transition={{ duration: 4.2, ease: [0.16, 0.84, 0.24, 1] }}
          onAnimationComplete={finish}
          className="absolute inset-1 rounded-full border-[6px] border-[#1b1830] shadow-[0_0_50px_-10px_rgba(139,92,246,0.7)]"
          style={{ background: wheelGradient }}
        >
          {segments.map((segment, index) => {
            const angle = index * 45 + 22.5
            const radians = (angle * Math.PI) / 180
            const radius = 36
            const left = 50 + Math.sin(radians) * radius
            const top = 50 - Math.cos(radians) * radius
            const light = index % 2 === 0
            return (
              <span
                key={`${segment.label}-${index}`}
                className={cn(
                  'absolute whitespace-nowrap text-[9.5px] font-bold uppercase tracking-wide sm:text-[10px]',
                  light ? 'text-white' : 'text-white/80',
                )}
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  transform: `translate(-50%, -50%) rotate(${angle}deg)`,
                }}
              >
                {segment.label}
              </span>
            )
          })}
        </motion.div>

        <div className="absolute left-1/2 top-1/2 z-10 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-[#1b1830] bg-[#0a0a13] shadow-[0_0_24px_rgba(139,92,246,0.5)]">
          <Sparkles className="h-6 w-6 text-neon-cyan" />
        </div>
      </div>

      <button
        type="button"
        onClick={spin}
        disabled={!available || spinning}
        className={cn(
          'mt-6 inline-flex h-11 items-center gap-2 rounded-2xl px-6 text-sm font-semibold transition-all',
          available && !spinning
            ? 'bg-neon-gradient text-[#08060f] shadow-glow hover:shadow-glow-cyan'
            : 'cursor-not-allowed border border-white/10 bg-white/[0.04] text-ink-faint',
        )}
      >
        {spinning ? (
          <RotateCw className="h-4 w-4 animate-spin" />
        ) : available ? (
          <RotateCw className="h-4 w-4" />
        ) : (
          <Trophy className="h-4 w-4" />
        )}
        {spinning ? 'Spinning…' : available ? 'Spin the wheel' : 'Back tomorrow'}
      </button>

      <div className="mt-3 h-5 text-center" aria-live="polite">
        {result ? (
          <p className="inline-flex items-center gap-1.5 text-[12px] font-medium text-emerald-300">
            <Sparkles className="h-3.5 w-3.5" />
            {result.label} — +{result.xp} XP added
          </p>
        ) : (
          <p className="text-[11px] text-ink-faint">
            {available ? 'One free spin every 24 hours' : 'New spin unlocks at midnight'}
          </p>
        )}
      </div>
    </div>
  )
}
