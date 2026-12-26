"use client"

import { SITE_CONFIG } from "@/lib/constants"
import { useMiniDrippersCheckoutTier } from "@/lib/use-mini-drippers-december-offer"
import { MINI_DRIPPERS_ENROLLMENT_DEPOSIT, MINI_DRIPPERS_MONTHLY_TUITION, MINI_DRIPPERS_TUITION_MONTHS } from "@/lib/daily-drip-schedule"

const cohortDetails = (monthly: number) => [
  "Structured six-month trading education and mentorship",
  "January–June 2027 cohort begins January 4, 2027",
  "$99 enrollment deposit holds your seat",
  `Six monthly tuition payments of $${monthly} begin January 1`,
  "Accountability, instruction, community, and milestones",
  `Total deposit plus tuition: $${(MINI_DRIPPERS_ENROLLMENT_DEPOSIT + MINI_DRIPPERS_TUITION_MONTHS * monthly).toLocaleString("en-US")}`,
]

const communityDetails = [
  "Immediate, self-paced ATFT Community access",
  "Available to join anytime, year-round",
  "No cohort schedule, graduation, or required milestones",
  "Membership continues monthly until canceled",
  "Cancel anytime",
]

export default function DailyDripEnrollment() {
  const tier = useMiniDrippersCheckoutTier()
  const monthly = tier ? MINI_DRIPPERS_MONTHLY_TUITION[tier] : null

  return (
    <section id="enrollment" className="section-padding scroll-mt-20 bg-brand-dark">
      <div className="mx-auto max-w-site px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Two Ways to Join ATFT</p>
          <h2 className="mt-4 font-display text-4xl font-bold text-brand-white lg:text-5xl">Choose the Experience That Fits You</h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-brand-white/70">Choose the structured six-month Mini Drippers™ cohort or join the separate, self-paced ATFT Community. No cohort enrollment is required to join the community.</p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <article className="flex flex-col rounded-2xl border border-gold/65 bg-gold/10 p-7 lg:p-9">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm font-semibold uppercase tracking-widest text-gold">Structured Six-Month Cohort</span>
              <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-black">{tier === "flash" ? "December Offer" : "January–June Cohort"}</span>
            </div>
            <h3 className="font-display text-3xl font-bold text-brand-white">Mini Drippers™</h3>
            {tier && monthly !== null ? <>
              <p className="mt-4 font-display text-5xl font-bold text-gold">${monthly}<span className="text-xl">/mo</span></p>
              <p className="mt-3 text-sm leading-relaxed text-brand-white/65">$99 deposit today to hold your seat. The deposit is separate from tuition and does not count toward the six ${monthly} payments, which begin January 1. {tier === "flash" ? "Offer ends December 26 at 11:59 PM ET." : "Enrollment closes December 31 at 11:59 PM ET."}</p>
              <ul className="my-7 flex flex-1 flex-col gap-3">
                {cohortDetails(monthly).map((detail) => <li key={detail} className="flex items-start gap-3 text-sm leading-relaxed text-brand-white/75"><span className="text-gold" aria-hidden="true">✓</span><span>{detail}</span></li>)}
              </ul>
              <a href={`/api/daily-drip-enrollment?tier=${tier}&source=december-enrollment`} className="inline-flex min-h-12 items-center justify-center rounded-md bg-gold-gradient px-6 py-3 text-center text-sm font-bold text-brand-black transition-opacity hover:opacity-90">HOLD MY SEAT FOR $99</a>
            </> : <p className="mt-4 text-sm leading-relaxed text-brand-white/70">{tier === undefined ? "Checking enrollment availability…" : "Mini Drippers™ enrollment is not open right now."}</p>}
          </article>

          <article className="flex flex-col rounded-2xl border border-brand-white/15 bg-brand-white/5 p-7 lg:p-9">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm font-semibold uppercase tracking-widest text-gold">Flexible Self-Paced Membership</span>
              <span className="rounded-full bg-brand-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-white/70">Available Year-Round</span>
            </div>
            <h3 className="font-display text-3xl font-bold text-brand-white">ATFT Community</h3>
            <p className="mt-4 font-display text-5xl font-bold text-gold">$299<span className="text-xl">/mo</span></p>
            <p className="mt-3 text-sm leading-relaxed text-brand-white/65">Charged immediately for ongoing community access.</p>
            <ul className="my-7 flex flex-1 flex-col gap-3">
              {communityDetails.map((detail) => <li key={detail} className="flex items-start gap-3 text-sm leading-relaxed text-brand-white/75"><span className="text-gold" aria-hidden="true">✓</span><span>{detail}</span></li>)}
            </ul>
            <a href={SITE_CONFIG.atftCommunityAccessUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-md border border-gold bg-transparent px-6 py-3 text-center text-sm font-bold text-gold transition-colors hover:bg-gold/10">JOIN THE ATFT COMMUNITY</a>
          </article>
        </div>

        <div className="mx-auto mt-8 max-w-4xl rounded-xl border border-gold/20 bg-brand-white/5 p-5 text-center">
          <p className="text-sm leading-relaxed text-brand-white/65"><strong className="text-brand-white">Know the difference:</strong> Mini Drippers™ is a structured January–June cohort with a defined six-month journey. ATFT Community is an ongoing, self-paced membership without cohort milestones or graduation requirements.</p>
        </div>
      </div>
    </section>
  )
}
