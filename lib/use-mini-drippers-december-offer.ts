"use client"

import { useEffect, useState } from "react"
import { getActiveMiniDrippersCheckoutTier, type MiniDrippersPublicCheckoutTier } from "@/lib/daily-drip-schedule"

export function useMiniDrippersCheckoutTier() {
  const [tier, setTier] = useState<MiniDrippersPublicCheckoutTier | null>()
  useEffect(() => {
    const update = () => setTier(getActiveMiniDrippersCheckoutTier(Date.now() / 1000))
    update()
    const interval = window.setInterval(update, 1000)
    return () => window.clearInterval(interval)
  }, [])
  return tier
}
