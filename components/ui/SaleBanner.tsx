"use client"

import Link from "next/link"
import { useMiniDrippersCheckoutTier } from "@/lib/use-mini-drippers-december-offer"
import { MINI_DRIPPERS_MONTHLY_TUITION } from "@/lib/daily-drip-schedule"

export default function SaleBanner() {
  const tier = useMiniDrippersCheckoutTier()

  if (!tier) return null

  return (
    <aside aria-label="Current promotion" className="w-full py-3 px-4 text-center text-sm font-semibold flex items-center justify-center gap-3 flex-wrap" style={{ background: "linear-gradient(135deg, #C9A84C 0%, #E8C96A 50%, #C9A84C 100%)", color: "#0F0A02" }}>
      <span>Mini Drippers™ {tier === "flash" ? "December Offer" : "Enrollment"}: $99 Deposit + ${MINI_DRIPPERS_MONTHLY_TUITION[tier]}/Month for Six Months</span>
      <span>{tier === "flash" ? "Ends December 26 at 11:59 PM ET" : "Ends December 31 at 11:59 PM ET"}</span>
      <Link href="/community#enrollment" className="underline font-bold hover:opacity-80 transition-opacity duration-200">See Offer</Link>
    </aside>
  )
}
