export function BackgroundFX() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-mesh opacity-90" />
      <div className="absolute inset-0 grid-lines opacity-60" />

      <div className="absolute -left-32 -top-40 h-[34rem] w-[34rem] animate-drift rounded-full bg-neon-violet/20 blur-[130px]" />
      <div className="absolute -right-40 top-24 h-[30rem] w-[30rem] animate-drift rounded-full bg-neon-cyan/10 blur-[140px] [animation-delay:-6s]" />
      <div className="absolute bottom-0 left-1/3 h-[28rem] w-[28rem] animate-drift rounded-full bg-neon-pink/10 blur-[150px] [animation-delay:-12s]" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,#07070d_92%)]" />
      <div className="noise absolute inset-0 opacity-[0.045] mix-blend-soft-light" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-bg to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />
    </div>
  )
}
