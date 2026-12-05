import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '@/config/site'

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with GameAura support on WhatsApp"
      className="group fixed bottom-20 right-4 z-[75] hidden h-12 w-12 items-center justify-center rounded-full border border-emerald-400/30 bg-[#0b1512]/90 text-emerald-300 shadow-[0_10px_40px_-10px_rgba(16,185,129,0.6)] backdrop-blur-xl transition hover:scale-105 hover:bg-emerald-500/20 sm:bottom-6 sm:right-6 sm:flex"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-emerald-500/20 [animation-duration:3s]" />
      <MessageCircle className="h-5 w-5 transition-transform group-hover:rotate-6" />
      <span className="pointer-events-none absolute right-14 whitespace-nowrap rounded-lg border border-white/10 bg-[#0c0c16]/95 px-3 py-1.5 text-[11px] font-medium text-ink opacity-0 shadow-card transition-opacity group-hover:opacity-100">
        Need help? Chat now
      </span>
    </a>
  )
}
