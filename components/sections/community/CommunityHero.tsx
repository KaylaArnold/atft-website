const goldText = "linear-gradient(135deg, #C9A84C 0%, #E8C96A 50%, #C9A84C 100%)"

export default function CommunityHero() {
  return (
    <section className="relative overflow-hidden bg-brand-dark pt-16 pb-8 text-center sm:pt-24 sm:pb-12">
      <div className="pointer-events-none absolute inset-0 opacity-10" aria-hidden="true" style={{ backgroundImage: "radial-gradient(circle at 50% 40%, #C9A84C, transparent 65%)" }} />
      <div className="relative mx-auto max-w-3xl px-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-gold">Join ATFT</p>
        <h1 className="mt-4 font-display text-5xl font-bold leading-tight text-brand-white lg:text-7xl">
          Two Ways to{" "}
          <span style={{ background: goldText, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Join ATFT</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-brand-white/75">
          Want a structured six-month mentorship or the flexibility to learn on your own schedule? Mini Drippers™ and ATFT Community are separate options.
        </p>
      </div>
    </section>
  )
}
