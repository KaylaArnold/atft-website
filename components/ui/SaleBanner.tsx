"use client"

import Link from "next/link"
import { useMiniDrippersDecemberOffer } from "@/lib/use-mini-drippers-december-offer"

export default function SaleBanner() {
  const offerOpen = useMiniDrippersDecemberOffer()

  if (!offerOpen) return null

  return (
    <aside aria-label="Current promotion" className="w-full py-3 px-4 text-center text-sm font-semibold flex items-center justify-center gap-3 flex-wrap" style={{ background: "linear-gradient(135deg, #C9A84C 0%, #E8C96A 50%, #C9A84C 100%)", color: "#0F0A02" }}>
      <span>Mini Drippers™ December Offer: $99 Deposit + $99/Month for Six Months</span>
      <span>Ends December 31 at 11:59 PM ET</span>
      <Link href="/community#enrollment" className="underline font-bold hover:opacity-80 transition-opacity duration-200">See Offer</Link>
    </aside>
  )
}
