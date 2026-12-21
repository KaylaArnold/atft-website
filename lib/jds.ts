export const JDS_PATH = "/junior-dripper-society"
export const JDS_PRIORITY_URL = JDS_PATH + "#priority-list"
export const JDS_TITLE = "The Junior Dripper Society (JDS)"
export const JDS_TAGLINE = "Building Wealth. Building Character. Building Generations."
export const JDS_CONSENT = "I am a parent or legal guardian and agree to receive JDS membership announcements and registration information by email."
export const JDS_CONSENT_VERSION = "jds-priority-v1"
export const JDS_AGE_GROUPS = ["10–12", "13–15", "16–17"] as const
export const JDS_PLANS = [
  ["monthly", "Monthly — $35"],
  ["annual", "Annually — $349"],
  ["undecided", "Undecided"],
] as const

export function validateJdsInterest(input: unknown) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return { error: "Please check your details and try again." } as const
  const data = input as Record<string, unknown>
  const name = typeof data.name === "string" ? data.name.trim() : ""
  const email = typeof data.email === "string" ? data.email.trim().toLowerCase() : ""
  const phone = typeof data.phone === "string" ? data.phone.trim() : ""
  const children = data.children
  const ageGroups = JDS_AGE_GROUPS.filter((group) => Array.isArray(data.ageGroups) && data.ageGroups.includes(group))
  const plan = JDS_PLANS.find(([key]) => data.plan === key)
  if (data.website) return { error: "Please check your details and try again." } as const
  if (!name || name.length > 120) return { error: "Enter the parent or legal guardian’s full name." } as const
  if (email.length > 254 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { error: "Enter a valid parent or guardian email address." } as const
  if (phone && (phone.length > 30 || !/^\+?[\d(). -]+$/.test(phone) || phone.replace(/\D/g, "").length < 7)) return { error: "Enter a valid phone number or leave it blank." } as const
  if (typeof children !== "number" || !Number.isSafeInteger(children) || children < 1 || children > 99) return { error: "Enter a whole number of interested children from 1 to 99." } as const
  if (!Array.isArray(data.ageGroups) || !ageGroups.length || data.ageGroups.length !== ageGroups.length) return { error: "Select the applicable children’s age groups." } as const
  if (ageGroups.length > children) return { error: "Select no more age groups than the number of interested children." } as const
  if (!plan) return { error: "Choose a membership preference, or select Undecided." } as const
  if (data.consent !== true) return { error: "Confirm that you’re a parent or legal guardian and agree to receive JDS updates." } as const
  return { data: { name, email, phone, children, ageGroups, plan: plan[1] } } as const
}
