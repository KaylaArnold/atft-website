import { JDS_CONSENT_VERSION, validateJdsInterest } from "@/lib/jds"

const response = (body: object, status: number) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } })

export async function POST(request: Request) {
  const origin = request.headers.get("origin")
  if (origin && origin !== new URL(request.url).origin) {
    return response({ error: "Please submit this form on the ATFT website." }, 403)
  }
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return response({ error: "Invalid form submission." }, 415)
  }
  const reader = request.body?.getReader()
  if (!reader) return response({ error: "Invalid form submission." }, 400)
  const decoder = new TextDecoder()
  let bytes = 0
  let raw = ""
  let input: unknown
  try {
    for (;;) {
      const part = await reader.read()
      if (part.done) break
      bytes += part.value.byteLength
      if (bytes > 8192) {
        await reader.cancel()
        return response({ error: "The submission is too large." }, 413)
      }
      raw += decoder.decode(part.value, { stream: true })
    }
    input = JSON.parse(raw + decoder.decode())
  } catch {
    return response({ error: "Invalid form submission." }, 400)
  }
  const result = validateJdsInterest(input)
  if (!result.data) return response({ error: result.error }, 400)

  const token = process.env.JDS_MAILERLITE_API_KEY?.trim()
  const group = process.env.JDS_MAILERLITE_GROUP_ID?.trim()
  if (!token || !group || !/^\d+$/.test(group)) {
    return response({ error: "The priority list is not accepting submissions yet. Please check back soon." }, 503)
  }

  const { name, email, phone, children, ageGroups, plan } = result.data
  try {
    // Upsert by normalized email: no duplicate subscriber records and no removal
    // from existing groups. Explicitly avoid forcing any subscription status.
    const upstream = await fetch("https://connect.mailerlite.com/api/subscribers", {
      method: "POST",
      headers: { Authorization: "Bearer " + token, Accept: "application/json", "Content-Type": "application/json" },
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        email,
        groups: [group],
        fields: {
          jds_guardian_name: name,
          jds_children_count: children,
          jds_age_groups: ageGroups.join(", "),
          jds_membership_preference: plan,
          jds_consent_version: JDS_CONSENT_VERSION,
          jds_consent_at: new Date().toISOString(),
          ...(phone ? { jds_guardian_phone: phone } : {}),
        },
      }),
    })
    if (!upstream.ok) {
      console.error("[jds-priority-list] MailerLite returned", upstream.status)
      return response({ error: "We couldn’t save your signup right now. Please try again shortly." }, 503)
    }
    const payload = await upstream.json()
    if (!payload?.data?.id) return response({ error: "We couldn’t confirm your signup. Please try again shortly." }, 503)
    if (payload.data.status === "unconfirmed") return response({ ok: true, confirmEmail: true }, 200)
    if (payload.data.status !== "active") {
      return response({ error: "We couldn’t confirm your signup for this email. Please try another address or contact ATFT Support." }, 422)
    }
    return response({ ok: true }, 200)
  } catch {
    console.error("[jds-priority-list] MailerLite request failed")
    return response({ error: "We couldn’t save your signup right now. Please try again shortly." }, 503)
  }
}
