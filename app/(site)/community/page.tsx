import type { Metadata } from "next"
import CommunityHero from "@/components/sections/community/CommunityHero"
import CommunityBenefits from "@/components/sections/community/CommunityBenefits"
import DailyDripEnrollment from "@/components/sections/community/DailyDripEnrollment"
import DailyDripClosing from "@/components/sections/community/DailyDripClosing"

export const metadata: Metadata = {
  title: "ATFT Community & Mini Drippers™",
  description: "Explore the January–June 2027 Mini Drippers™ cohort or join the ATFT Community with immediate, ongoing monthly access.",
}

export default function CommunityPage() {
  return (
    <div className="pt-[72px]">
      <CommunityHero />
      <CommunityBenefits />
      <DailyDripEnrollment />
      <DailyDripClosing />
    </div>
  )
}
