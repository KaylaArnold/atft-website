import type { Metadata } from "next"
import JdsPriorityForm from "@/components/sections/jds/JdsPriorityForm"
import { JDS_PATH, JDS_TAGLINE, JDS_TITLE } from "@/lib/jds"

const description = "Launching Summer 2027: ATFT’s year-round financial education and leadership program for ages 10–17. Join the complimentary Founding Member Priority List."
const url = "https://www.arlettathefriendlytrader.com" + JDS_PATH
const image = { url: url + "/social-image", width: 1200, height: 630, alt: JDS_TITLE + " — Launching Summer 2027" }

export const metadata: Metadata = {
  title: JDS_TITLE,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", locale: "en_US", siteName: "Arletta The Friendly Trader", title: JDS_TITLE, description, url, images: [image] },
  twitter: { card: "summary_large_image", title: JDS_TITLE, description, images: [image] },
}

const topics = [
  ["Financial literacy", "The power of compounding"],
  ["Money management", "Financial discipline and everyday decisions"],
  ["Investing", "Building wealth with a long-term perspective"],
  ["Stewardship", "Generosity and philanthropy"],
  ["Inheritance", "The responsibility of being an heir"],
  ["Entrepreneurship", "Leadership and legacy building"],
]
const experience = ["Monthly live, interactive virtual meetings", "Educational resources", "Practical financial challenges", "Mentorship", "Achievement recognition", "Leadership development opportunities"]
const milestones = [["May 2027", "Priority membership registration"], ["June 2027", "Parent and Junior Dripper orientation"], ["July 2027", "First official monthly JDS meeting"]]

const shell = "mx-auto max-w-site px-5 sm:px-8"
const eyebrow = "text-sm font-bold tracking-widest uppercase"
const title = "font-display text-3xl font-bold leading-tight sm:text-4xl"
const body = "max-w-2xl text-base leading-relaxed text-brand-brown"

function PriorityLink() {
  return <a href="#priority-list" className="inline-flex min-h-12 items-center justify-center rounded-lg bg-gold-gradient px-5 py-3 text-center text-sm font-bold text-brand-black hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-dark">Join the Founding Member Priority List</a>
}

export default function JdsPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-[#122821] text-brand-white">
        <div className={shell + " relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.5fr_1fr]"}>
          <div className="space-y-5">
            <p className={eyebrow + " text-gold-light"}>Launching Summer 2027 · Ages 10–17</p>
            <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">{JDS_TITLE}</h1>
            <p className="font-display text-2xl leading-snug text-gold-light sm:text-3xl">{JDS_TAGLINE}</p>
            <p className="max-w-lg text-lg leading-relaxed">What if your child learned at 10 what you&apos;re just now learning at 40?</p>
            <PriorityLink />
          </div>
          <div className="relative flex aspect-[5/3] max-h-80 w-full min-w-0 items-center justify-center overflow-hidden rounded-[2rem] border border-gold/50 bg-[radial-gradient(ellipse_at_center,#2b4938,#10251d)] lg:aspect-square" aria-hidden="true">
            <svg viewBox="0 0 300 240" className="absolute inset-0 h-full w-full fill-none stroke-gold-light/40" strokeWidth="1" preserveAspectRatio="xMidYMid meet">
              <circle cx="150" cy="120" r="94" /><circle cx="150" cy="120" r="79" /><path d="M150 13v18m0 178v18M43 120h18m178 0h18M78 48l12 12m120 120 12 12M78 192l12-12M210 60l12-12" />
              <path d="m150 40 80 80-80 80-80-80z" />
            </svg>
            <p className="relative rounded-xl bg-[#142d22] px-3 py-1 font-display text-5xl tracking-widest text-gold-light sm:text-6xl">JDS</p>
          </div>
        </div>
      </section>

      <section className={shell + " grid gap-8 py-14 lg:grid-cols-[1.25fr_1fr] lg:items-start"}>
        <div className="space-y-4">
          <p className={eyebrow + " text-gold-dark"}>About JDS</p>
          <h2 className={title}>Raising financially educated young leaders</h2>
          <p className={body}>Founded by Arletta Harris, affectionately known as Arletta The Friendly Trader, JDS is a year-round financial education and leadership organization for young people ages 10–17.</p>
          <p className={body}>Our mission is to develop financially educated, disciplined, responsible, and generous young leaders who understand the power of money and the responsibility that comes with wealth.</p>
        </div>
        <div className="rounded-2xl border border-gold/35 bg-gold-tint p-6">
          <h2 className="font-display text-2xl font-bold">The road to launch</h2>
          <ol className="mt-4 space-y-4">
            {milestones.map(([date, milestone]) => <li key={date} className="grid gap-1 border-l-2 border-gold pl-4"><span className="font-semibold text-gold-dark">{date}</span><span>{milestone}</span></li>)}
          </ol>
        </div>
      </section>

      <section className="border-y border-gold/20 bg-white">
        <div className={shell + " py-14"}>
          <h2 className={title}>What Junior Drippers Will Learn</h2>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map(([topic, detail]) => <li key={topic} className="rounded-xl border border-gold/30 border-t-2 border-t-[#285b45] bg-brand-white p-5"><h3 className="font-display text-xl font-bold">{topic}</h3><p className="mt-1 text-brand-brown">{detail}</p></li>)}
          </ul>
        </div>
      </section>

      <section className={shell + " grid gap-9 py-14 lg:grid-cols-2"}>
        <div>
          <h2 className={title}>Membership Experience</h2>
          <ul className="mt-5 list-disc space-y-3 pl-5 text-brand-brown marker:text-gold-dark">
            {experience.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <div>
          <h2 className={title}>Membership Options</h2>
          <p className={body + " mt-3"}>For ages 10–17, with graduation at age 18. Year-round enrollment begins after the official launch.</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-gold/40 p-5"><h3 className="font-semibold">Monthly</h3><p className="mt-2 font-display text-3xl font-bold">$35<span className="font-sans text-base font-normal">/month</span></p><p className="mt-2 text-brand-brown">12-month commitment</p></div>
            <div className="rounded-xl border border-[#285b45] bg-[#eef5ee] p-5"><h3 className="font-semibold">Annual</h3><p className="mt-2 font-display text-3xl font-bold">$349<span className="font-sans text-base font-normal">/year</span></p><p className="mt-2 text-[#285b45]">Save $71 over the monthly option</p></div>
          </div>
          <p className="my-4 text-sm text-brand-brown">Pricing is for information only. Membership registration and payment are not open.</p>
          <PriorityLink />
        </div>
      </section>

      <section className="bg-[#122821] text-brand-white">
        <div className={shell + " grid items-center gap-8 py-14 lg:grid-cols-[1.2fr_1fr]"}>
          <div className="space-y-4">
            <p className={eyebrow + " text-gold-light"}>Inaugural camp · June 2028 · Atlanta, Georgia</p>
            <h2 className={title}>Junior Dripper Wealth Camp</h2>
            <p className="font-display text-xl text-gold-light">Five Days. Five Skills. One Financial Future.</p>
            <p className="max-w-xl leading-relaxed">An annual five-day, in-person financial education and leadership experience in Atlanta, including an annual awards ceremony celebrating participating children’s accomplishments.</p>
          </div>
          <div className="rounded-2xl border border-gold/50 p-5 sm:p-7">
            <dl className="space-y-3">
              <div className="flex flex-wrap justify-between gap-x-6"><dt>Active JDS members</dt><dd className="font-bold text-gold-light">$349</dd></div>
              <div className="flex flex-wrap justify-between gap-x-6"><dt>Nonmembers</dt><dd className="font-bold text-gold-light">$499</dd></div>
            </dl>
            <p className="mt-4 border-t border-gold/35 pt-4">Separate camp registration is required and is not open yet.</p>
          </div>
        </div>
      </section>

      <section className={shell + " grid gap-9 py-14 lg:grid-cols-[1fr_1.15fr]"}>
        <div>
          <h2 className={title}>Our Commitment to Giving Back</h2>
          <p className={body + " mt-4"}>Coach Arletta has provided complimentary financial education to more than 300 young people. ATFT will continue offering three complimentary, three-hour Junior Dripper Financial Literacy Masterclasses annually, open to the community regardless of membership status.</p>
          <ul className="mt-5 flex flex-wrap gap-2">{["Spring Break", "Thanksgiving Break", "Christmas Break"].map((season) => <li key={season} className="rounded-full border border-gold/40 bg-gold-tint px-4 py-2 text-sm font-semibold">{season}</li>)}</ul>
        </div>
        <div className="rounded-2xl border border-gold/30 bg-gold-tint p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold">A Message From Our Founder</h2>
          <blockquote className="mt-4 space-y-3 border-l-2 border-gold pl-4 italic leading-relaxed text-brand-brown">
            <p>“I want our children to understand what it means to be an heir before they receive an inheritance.</p>
            <p>I want them to understand compounding before they receive their first paycheck.</p>
            <p>I want them to understand philanthropy before they accumulate wealth.</p>
            <p>And I want them to understand the importance of building a legacy long before they have children of their own.</p>
            <p>We are not simply teaching children about money.</p>
            <p>We are preparing them for life.”</p>
          </blockquote>
          <p className="mt-4 font-semibold">— Arletta Harris, Founder, Junior Dripper Society</p>
        </div>
      </section>

      <section id="priority-list" className="scroll-mt-28 bg-[#e7f0e7]">
        <div className={shell + " grid items-start gap-8 py-14 lg:grid-cols-[0.85fr_1fr]"}>
          <div className="min-w-0 space-y-4">
            <p className={eyebrow + " text-[#285b45]"}>For parents and legal guardians</p>
            <h2 className={title}>Join the Founding Member Priority List</h2>
            <p className={body}>Be among the first to hear about JDS membership and registration. Joining this list is complimentary. It does not enroll your child in membership, and no payment is required.</p>
            <p className={body}>Please enter your own contact details. We only ask for the number of interested children and their age groups, not names, birth dates, or children’s contact information.</p>
          </div>
          <JdsPriorityForm />
        </div>
      </section>
      <p className={shell + " py-6 text-sm leading-relaxed text-brand-brown"}>JDS provides educational instruction. Financial outcomes and investment returns are not guaranteed. Parent or legal guardian registration and consent are required.</p>
    </div>
  )
}
