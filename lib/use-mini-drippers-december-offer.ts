"use client"

import { useEffect, useState } from "react"
import { isMiniDrippersDecemberOfferOpen } from "@/lib/daily-drip-schedule"

export function useMiniDrippersDecemberOffer() {
  const [open, setOpen] = useState<boolean | null>(null)
  useEffect(() => {
    const update = () => setOpen(isMiniDrippersDecemberOfferOpen(Date.now() / 1000))
    update()
    const interval = window.setInterval(update, 1000)
    return () => window.clearInterval(interval)
  }, [])
  return open
}
