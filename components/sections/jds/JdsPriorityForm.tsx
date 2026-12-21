"use client"

import Link from "next/link"
import { useRef, useState, type FormEvent } from "react"
import { JDS_AGE_GROUPS, JDS_CONSENT, JDS_PLANS, validateJdsInterest } from "@/lib/jds"

const inputClass = "mt-2 w-full min-w-0 rounded-lg border border-brand-brown/40 bg-white px-3 py-3 text-base text-brand-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-dark"
const optionsClass = "flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-brand-brown/25 bg-white px-3 py-2 has-checked:border-gold-dark has-checked:bg-gold-tint"

export default function JdsPriorityForm() {
  const busy = useRef(false)
  const [state, setState] = useState<"idle" | "pending" | "success" | "confirm">("idle")
  const [error, setError] = useState("")

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy.current || state === "success" || state === "confirm") return
    setError("")
    const values = new FormData(event.currentTarget)
    const input = {
      name: values.get("name"), email: values.get("email"), phone: values.get("phone"),
      children: Number(values.get("children")), ageGroups: values.getAll("ageGroups"),
      plan: values.get("plan"), consent: values.get("consent") === "on", website: values.get("website"),
    }
    const result = validateJdsInterest(input)
    if (!result.data) { setError(result.error); return }
    busy.current = true
    setState("pending")
    try {
      const reply = await fetch("/api/jds-priority-list", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
        signal: AbortSignal.timeout(12000),
      })
      const body = await reply.json()
      if (!reply.ok || !body.ok) {
        setError(typeof body.error === "string" ? body.error : "We couldn’t save your signup. Please try again.")
        setState("idle")
        return
      }
      setState(body.confirmEmail ? "confirm" : "success")
    } catch {
      setError("We couldn’t save your signup. Check your connection and try again.")
      setState("idle")
    } finally {
      busy.current = false
    }
  }

  return (
    <div className="min-w-0 rounded-2xl border border-gold/35 bg-brand-white p-5 text-brand-black shadow-sm sm:p-8">
      <div aria-live="polite">
        {state === "success" && <p className="text-lg font-semibold">You’re on the priority list! We’ll email you with JDS membership announcements and registration information. No payment was collected.</p>}
        {state === "confirm" && <p className="text-lg font-semibold">Check your email for a confirmation message to finish joining the priority list. No payment was collected.</p>}
      </div>
      {state !== "success" && state !== "confirm" && (
        <form method="post" action="/api/jds-priority-list" onSubmit={submit} aria-busy={state === "pending"}>
          <fieldset disabled={state === "pending"} className="min-w-0 space-y-5">
            <legend className="sr-only">Parent or legal guardian information</legend>
            <label className="block font-semibold">Parent or legal guardian’s full name
              <input name="name" autoComplete="name" required maxLength={120} className={inputClass} />
            </label>
            <label className="block font-semibold">Parent or legal guardian’s email address
              <input name="email" type="email" autoComplete="email" required maxLength={254} className={inputClass} />
            </label>
            <label className="block font-semibold">Parent or legal guardian’s phone number <span className="font-normal">(optional)</span>
              <input name="phone" type="tel" autoComplete="tel" maxLength={30} className={inputClass} />
            </label>
            <label className="block font-semibold">Number of interested children
              <input name="children" type="number" inputMode="numeric" required min={1} max={99} step={1} className={inputClass} />
            </label>
            <fieldset className="min-w-0">
              <legend className="font-semibold">Children’s age groups</legend>
              <p className="mt-1 text-sm text-brand-brown" id="jds-age-help">Select all that apply.</p>
              <div className="mt-2 grid gap-2 sm:grid-cols-3" aria-describedby="jds-age-help">
                {JDS_AGE_GROUPS.map((group) => (
                  <label className={optionsClass} key={group}>
                    <input type="checkbox" name="ageGroups" value={group} className="size-4 accent-gold-dark" /> {group}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="block font-semibold">Preferred membership option
              <select name="plan" required defaultValue="" className={inputClass}>
                <option value="" disabled>Select an option</option>
                {JDS_PLANS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>
            <div hidden aria-hidden="true">
              <label>Leave blank<input name="website" tabIndex={-1} autoComplete="off" /></label>
            </div>
            <div className="space-y-2">
              <label className="flex cursor-pointer items-start gap-3">
                <input type="checkbox" name="consent" required aria-describedby="jds-privacy" className="mt-1 size-5 shrink-0 accent-gold-dark" />
                <span>{JDS_CONSENT}</span>
              </label>
              <p id="jds-privacy" className="text-sm leading-relaxed text-brand-brown">We use this information for JDS interest and email updates. You can unsubscribe at any time. Read the <Link href="/privacy" className="font-semibold text-gold-dark underline underline-offset-2">ATFT Privacy Policy</Link>.</p>
            </div>
            {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-900">{error}</p>}
            <button type="submit" className="w-full rounded-lg bg-gold-gradient px-4 py-3 text-sm font-bold leading-snug hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-dark disabled:opacity-65">
              {state === "pending" ? "JOINING…" : "JOIN THE FOUNDING MEMBER PRIORITY LIST"}
            </button>
          </fieldset>
        </form>
      )}
    </div>
  )
}
