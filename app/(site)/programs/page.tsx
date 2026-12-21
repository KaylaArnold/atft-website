import type { Metadata } from "next"
import Link from "next/link"
import { JDS_PATH, JDS_TAGLINE, JDS_TITLE } from "@/lib/jds"
import ProgramsHero from "@/components/sections/programs/ProgramsHero"
import DripperPathway from "@/components/sections/programs/DripperPathway"
import ProgramsGrid from "@/components/sections/programs/ProgramsGrid"

export const metadata: Metadata = {
  title: "Programs",
  description: "Explore all trading education programs by Arletta The Friendly Trader — from beginner to advanced, in-person to online.",
}

export default function ProgramsPage() {
  return (
    <div className="pt-[72px]">
      <ProgramsHero />
      <section className="mx-auto max-w-site px-5 py-8 sm:px-8" aria-labelledby="jds-program-intro">
        <div className="flex flex-col items-start gap-5 rounded-2xl border border-gold/40 bg-[#e7f0e7] p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2">
            <p className="text-sm font-bold uppercase tracking-wide text-[#285b45]">Launching Summer 2027</p>
            <h2 id="jds-program-intro" className="font-display text-2xl font-bold sm:text-3xl">{JDS_TITLE}</h2>
            <p className="font-semibold">{JDS_TAGLINE}</p>
            <p className="text-brand-brown">Year-round financial education and leadership for ages 10–17.</p>
          </div>
          <Link href={JDS_PATH} className="inline-flex min-h-12 shrink-0 items-center rounded-lg bg-gold-gradient px-5 py-3 text-center text-sm font-bold text-brand-black hover:brightness-105">Explore JDS</Link>
        </div>
      </section>
      <DripperPathway />
      <ProgramsGrid />
    </div>
  )
}
