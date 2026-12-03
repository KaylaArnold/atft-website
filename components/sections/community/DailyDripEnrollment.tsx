"use client"

import { SITE_CONFIG } from "@/lib/constants"
import { useMiniDrippersDecemberOffer } from "@/lib/use-mini-drippers-december-offer"

const cohortDetails = [
  "Structured six-month trading education and mentorship",
  "January–June 2027 cohort begins January 4, 2027",
  "$99 enrollment deposit holds your seat",
  "Six monthly tuition payments of $99 begin January 1",
  "Accountability, instruction, community, and milestones",
  "Total deposit plus tuition: $693",
]

const communityDetails = [
  "Immediate, self-paced ATFT Community access",
  "Available to join anytime, year-round",
  "No cohort schedule, graduation, or required milestones",
  "Membership continues monthly until canceled",
  "Cancel anytime",
]

export default function DailyDripEnrollment() {
  const offerOpen = useMiniDrippersDecemberOffer()

  return (
    <section id="enrollment" aria-label="Ways to join ATFT" className="scroll-mt-20 bg-brand-dark pb-16 sm:pb-24">
      <div className="mx-auto max-w-site px-6">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="flex flex-col rounded-2xl border border-gold/65 bg-gold/10 p-7 lg:p-9">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm font-semibold uppercase tracking-widest text-gold">Structured Six-Month Cohort</span>
              <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-black">{offerOpen ? "December Offer" : "January–June Cohort"}</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-brand-white">Mini Drippers™</h2>
            <p className="mt-3 text-base leading-relaxed text-brand-white/75">A six-month trading mentorship with instruction, accountability, and milestones. The January–June cohort begins January 4, 2027.</p>
            <a href="#mini-drippers" className="mt-3 self-start text-sm font-semibold text-gold underline underline-offset-4">See what the mentorship covers</a>
            {offerOpen ? <>
              <p className="mt-4 font-display text-5xl font-bold text-gold">$99<span className="text-xl">/mo</span></p>
              <p className="mt-3 text-sm leading-relaxed text-brand-white/65">$99 deposit today to hold your seat. The deposit is separate from tuition and does not count toward the six $99 payments, which begin January 1. Offer ends December 31 at 11:59 PM ET.</p>
              <ul className="my-7 flex flex-1 flex-col gap-3">
                {cohortDetails.map((detail) => <li key={detail} className="flex items-start gap-3 text-sm leading-relaxed text-brand-white/75"><span className="text-gold" aria-hidden="true">✓</span><span>{detail}</span></li>)}
              </ul>
              <a href="/api/daily-drip-enrollment?tier=flash&source=december-enrollment" className="inline-flex min-h-12 items-center justify-center rounded-md bg-gold-gradient px-6 py-3 text-center text-sm font-bold text-brand-black transition-opacity hover:opacity-90">HOLD MY SEAT FOR $99</a>
            </> : <p className="mt-4 text-sm leading-relaxed text-brand-white/70">{offerOpen === null ? "Checking enrollment availability…" : "The December offer has ended."}</p>}
          </article>

          <article className="flex flex-col rounded-2xl border border-brand-white/15 bg-brand-white/5 p-7 lg:p-9">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm font-semibold uppercase tracking-widest text-gold">Flexible Self-Paced Membership</span>
              <span className="rounded-full bg-brand-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-white/70">Available Year-Round</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-brand-white">ATFT Community</h2>
            <p className="mt-3 text-base leading-relaxed text-brand-white/75">A separate, self-paced membership you can join year-round. No Mini Drippers™ enrollment required.</p>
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
