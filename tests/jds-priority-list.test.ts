import assert from "node:assert/strict"
import { test } from "node:test"
import { POST } from "../app/api/jds-priority-list/route"
import { validateJdsInterest } from "../lib/jds"

const sample = { name: "Test Guardian", email: " Test@Example.com ", phone: "", children: 2, ageGroups: ["13–15", "10–12"], plan: "annual", consent: true, website: "" }
const url = "https://example.com/api/jds-priority-list"
const request = (body: unknown, origin = "https://example.com") =>
  new Request(url, { method: "POST", headers: { "Content-Type": "application/json", Origin: origin }, body: JSON.stringify(body) })

test("normalizes the email and age groups without retaining unrelated input", () => {
  const result = validateJdsInterest({ ...sample, extra: "discard" })
  assert.deepEqual(result.data, { name: "Test Guardian", email: "test@example.com", phone: "", children: 2, ageGroups: ["10–12", "13–15"], plan: "Annually — $349" })
})

test("rejects invalid count, age groups, email, plan, consent and honeypot", () => {
  for (const invalid of [{ children: 1 }, { children: 1.5 }, { ageGroups: [] }, { ageGroups: ["10–12", "10–12"] }, { email: "foo" }, { plan: "other" }, { consent: false }, { website: "spam" }]) {
    assert.ok(validateJdsInterest({ ...sample, ...invalid }).error)
  }
})

test("route rejects cross-origin, oversized, and invalid submissions without forwarding", async () => {
  assert.equal((await POST(request(sample, "https://other.example"))).status, 403)
  assert.equal((await POST(request({ ...sample, name: "a".repeat(8200) }))).status, 413)
  assert.equal((await POST(request({ ...sample, consent: false }))).status, 400)
})

test("route fails closed without configuration, handles provider errors and upserts only JDS values", async (t) => {
  const key = process.env.JDS_MAILERLITE_API_KEY
  const group = process.env.JDS_MAILERLITE_GROUP_ID
  t.after(() => {
    if (key === undefined) delete process.env.JDS_MAILERLITE_API_KEY
    else process.env.JDS_MAILERLITE_API_KEY = key
    if (group === undefined) delete process.env.JDS_MAILERLITE_GROUP_ID
    else process.env.JDS_MAILERLITE_GROUP_ID = group
  })
  delete process.env.JDS_MAILERLITE_API_KEY
  assert.equal((await POST(request(sample))).status, 503)
  process.env.JDS_MAILERLITE_API_KEY = "test-key"
  process.env.JDS_MAILERLITE_GROUP_ID = "12345"
  let providerStatus = "active"
  let providerCode = 200
  const contacts = new Map()
  t.mock.method(globalThis, "fetch", async (target: string, options: RequestInit) => {
    assert.equal(target, "https://connect.mailerlite.com/api/subscribers")
    assert.equal(new Headers(options.headers).get("authorization"), "Bearer test-key")
    const sent = JSON.parse(String(options.body))
    assert.deepEqual(sent.groups, ["12345"])
    assert.equal(sent.status, undefined)
    assert.equal(sent.fields.name, undefined)
    assert.equal(sent.fields.extra, undefined)
    assert.equal(sent.fields.jds_guardian_phone, undefined)
    assert.equal(sent.fields.jds_children_count, 2)
    assert.equal(sent.fields.jds_consent_version, "jds-priority-v1")
    if (providerCode >= 400) return Response.json({}, { status: providerCode })
    contacts.set(sent.email, sent.fields)
    return Response.json({ data: { id: "123", status: providerStatus } }, { status: providerCode })
  })
  assert.deepEqual(await (await POST(request({ ...sample, extra: "discard" }))).json(), { ok: true })
  assert.equal((await POST(request({ ...sample, email: "test@example.com" }))).status, 200)
  assert.equal(contacts.size, 1)
  providerStatus = "unconfirmed"
  assert.deepEqual(await (await POST(request(sample))).json(), { ok: true, confirmEmail: true })
  providerStatus = "unsubscribed"
  assert.equal((await POST(request(sample))).status, 422)
  providerCode = 429
  const failure = await POST(request(sample))
  assert.equal(failure.status, 503)
  assert.doesNotMatch(await failure.text(), /test-key|12345/)
})
