import { partners } from '@/data/content'
import { Marquee } from '@/components/Marquee'
import { Reveal } from '@/components/ui/Reveal'

export function Partners() {
  return (
    <section className="relative border-y border-white/[0.06] bg-white/[0.012] py-10">
      <div className="container-x mb-7 flex items-center justify-center gap-3">
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-white/20" />
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-ink-faint">
          Built for players across every launcher
        </p>
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-white/20" />
      </div>
      <Reveal>
        <Marquee items={partners} />
      </Reveal>
    </section>
  )
}
