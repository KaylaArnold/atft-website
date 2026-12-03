import { NextRequest, NextResponse } from "next/server"
import { getDailyDripCheckoutUrl } from "@/lib/daily-drip-enrollment"
import { getPublicCohortCheckoutTier } from "@/lib/daily-drip-schedule"

export const dynamic = "force-dynamic"

export function GET(request: NextRequest) {
  const tier = getPublicCohortCheckoutTier(request.nextUrl.searchParams.get("tier"), Date.now() / 1000)
  const checkoutUrl = tier ? getDailyDripCheckoutUrl(tier) : ""
  if (!checkoutUrl) {
    return NextResponse.redirect(new URL("/community?enrollment=unavailable#enrollment", request.url))
  }

  return NextResponse.redirect(checkoutUrl)
}
