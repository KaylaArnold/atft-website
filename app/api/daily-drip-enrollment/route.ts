import { NextRequest, NextResponse } from "next/server"
import { getDailyDripCheckoutUrl } from "@/lib/daily-drip-enrollment"
import { getPublicCohortCheckoutTier } from "@/lib/daily-drip-schedule"
import { getDailyDripConfig, verifyDailyDripLateCheckout } from "@/lib/stripe/daily-drip-flash"
import { getStripeClient } from "@/lib/stripe/server"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

export async function GET(request: NextRequest) {
  const unavailable = () => NextResponse.redirect(new URL("/community?enrollment=unavailable#enrollment", request.url), { headers: { "Cache-Control": "no-store" } })
  const tier = getPublicCohortCheckoutTier(request.nextUrl.searchParams.get("tier"), Date.now() / 1000)
  const checkoutUrl = tier ? getDailyDripCheckoutUrl(tier) : ""
  if (!checkoutUrl) return unavailable()

  if (tier === "early") {
    try {
      await verifyDailyDripLateCheckout(getStripeClient(), getDailyDripConfig(), checkoutUrl)
    } catch (error) {
      console.error("[daily-drip-enrollment] Late Checkout verification failed", error instanceof Error ? error.message : "Unknown error")
      return unavailable()
    }
    // A Stripe lookup started before midnight must not extend the enrollment window.
    if (getPublicCohortCheckoutTier(tier, Date.now() / 1000) !== tier) return unavailable()
  }

  return NextResponse.redirect(checkoutUrl, { headers: { "Cache-Control": "no-store" } })
}
