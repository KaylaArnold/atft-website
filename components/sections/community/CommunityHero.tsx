const gradientBg = "linear-gradient(135deg, #C9A84C 0%, #E8C96A 40%, #C9A84C 100%)"
const goldText = "linear-gradient(135deg, #C9A84C 0%, #E8C96A 50%, #C9A84C 100%)"

export default function CommunityHero() {
  return (
    <section className="relative bg-brand-dark overflow-hidden" style={{ paddingTop: "8rem", paddingBottom: "6rem" }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #C9A84C, transparent)" }} />
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, #C9A84C 0%, transparent 70%)" }} />

      <div className="relative max-w-site mx-auto px-6">
        <div className="flex flex-col items-center text-center gap-8 max-w-3xl mx-auto">

          <div className="flex items-center gap-3">
            <div className="h-px w-8" style={{ background: "#C9A84C" }} />
            <span className="text-xs font-semibold tracking-widest uppercase text-gold">Join ATFT</span>
            <div className="h-px w-8" style={{ background: "#C9A84C" }} />
          </div>

          <h1 className="font-display text-5xl lg:text-7xl font-bold leading-tight" style={{ color: "#F9F6F0" }}>
            Two Ways to{" "}
            <span style={{ background: goldText, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Join ATFT
            </span>
          </h1>

          <p className="text-lg leading-relaxed" style={{ color: "rgba(249,246,240,0.7)" }}>
            Where Trading Education Meets Life Transformation.
          </p>

          <div className="w-full rounded-2xl p-8 flex flex-col items-center gap-6" style={{ background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.3)" }}>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ background: "#C9A84C" }} />
              <p className="text-sm font-semibold tracking-wide uppercase" style={{ color: "#E8C96A" }}>Mini Drippers™ Cohort</p>
            </div>

            <h2 className="font-display text-3xl font-bold text-brand-white sm:text-4xl">Your Next Chapter Begins Here</h2>

            <p className="text-base text-center leading-relaxed" style={{ color: "rgba(249,246,240,0.7)" }}>
              ATFT Academy is about more than making money. Mini Drippers™ helps students build trading knowledge while strengthening discipline, patience, confidence, accountability, and community through a six-month mentorship experience.
            </p>

            <div className="flex flex-col items-center gap-2">
              <p className="text-xs tracking-widest uppercase" style={{ color: "rgba(201,168,76,0.6)" }}>Next structured cohort begins</p>
              <p className="font-display text-4xl font-bold" style={{ color: "#E8C96A" }}>January 4, 2027</p>
            </div>

            <div className="flex items-center justify-center">
              <a href="#enrollment" className="inline-flex items-center justify-center px-10 py-4 rounded-md text-sm font-semibold text-brand-black hover:opacity-90 transition-all duration-200" style={{ background: gradientBg }}>
                View Enrollment Options
              </a>
            </div>

          </div>

          <p className="mx-auto max-w-xl text-base leading-relaxed text-brand-white/75">
            Prefer to learn at your own pace? <a className="font-semibold text-gold underline underline-offset-4" href="#enrollment">ATFT Community</a> is a separate, year-round membership. No Mini Drippers™ enrollment required.
          </p>

          <div className="grid grid-cols-3 gap-3 sm:gap-8 w-full max-w-lg pt-4" style={{ borderTop: "1px solid rgba(201,168,76,0.15)" }}>
            <div className="flex flex-col items-center gap-1">
              <span className="font-display text-xl font-bold sm:text-3xl" style={{ color: "#E8C96A" }}>6</span>
              <span className="text-xs text-center" style={{ color: "rgba(249,246,240,0.5)" }}>Months</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="font-display text-xl font-bold sm:text-3xl" style={{ color: "#E8C96A" }}>Jan–Jun</span>
              <span className="text-xs text-center" style={{ color: "rgba(249,246,240,0.5)" }}>2027 Cohort</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="font-display text-xl font-bold sm:text-3xl" style={{ color: "#E8C96A" }}>Year-round</span>
              <span className="text-xs text-center" style={{ color: "rgba(249,246,240,0.5)" }}>ATFT Community</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
