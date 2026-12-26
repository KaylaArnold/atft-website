# Mini Drippers™ Stripe setup

## December 2026 cutover

The public site routes the $99 deposit / $99 monthly offer until midnight ET at the start of December 27, 2026. From 12:01 a.m. ET on December 27 until midnight ET at the start of January 1, 2027, it routes new enrollments to the $99 deposit / $299 monthly offer. Both website checkouts are closed during the one-minute switchover.

The new $299 offer uses its own deposit Price, tuition Price, and Payment Link. Configure the four LATE environment variables below; do not change the historical EARLY or FLASH settings. The website checks the active link's URL, deposit line item, customer creation, off-session setting, and prices before redirecting. This does not verify the customer-facing authorization copy: confirm manually that it clearly authorizes six $299 payments. At the cutover, deactivate the $99/$99 Stripe link at midnight ET and activate the verified $99/$299 link at 12:01 a.m. ET if it is inactive. At the final cutoff, deactivate the $99/$299 link as well. Website routing alone does not deactivate already-shared direct Stripe links. Keep the old link IDs and Prices configured for prior payments and retries. Do not modify existing subscription schedules. Reconcile any deposits paid around the cutoff that do not have a tuition schedule.

The cohort begins January 4, 2027; the first scheduled tuition payment remains January 1. For Vercel Production, the approved destination for `STRIPE_DAILY_DRIP_FLASH_PAYMENT_LINK_URL` is `https://buy.stripe.com/8x25kD3VVgc59KWcEab3q0s`. Continue to use test links in sandbox and Preview when testing payments.

## Production webhook

Endpoint URL:

`https://www.arlettathefriendlytrader.com/api/stripe/webhooks/daily-drip`

Pin the Stripe webhook endpoint to API version `2026-09-30.endive` and subscribe only to:

- `checkout.session.completed`
- `checkout.session.async_payment_succeeded`
- `checkout.session.async_payment_failed`

The endpoint reads the raw request body and verifies the `Stripe-Signature` header before processing an event.

## Required Vercel environment variables

Never commit real secret values to the repository.

- `STRIPE_SECRET_KEY`
- `STRIPE_DAILY_DRIP_WEBHOOK_SECRET`
- `STRIPE_DAILY_DRIP_FLASH_PAYMENT_LINK_ID`
- `STRIPE_DAILY_DRIP_EARLY_PAYMENT_LINK_ID` — required when Tier 2 webhook processing is enabled
- `STRIPE_DAILY_DRIP_ENROLLMENT_FEE_PRICE_ID`
- `STRIPE_DAILY_DRIP_TUITION_PRICE_ID`
- `STRIPE_DAILY_DRIP_EARLY_TUITION_PRICE_ID` — recurring $299 monthly Price for historical early enrollment
- `STRIPE_DAILY_DRIP_LIVEMODE` — use `false` in the sandbox and `true` in production
- `STRIPE_DAILY_DRIP_TEST_ALLOW_OUTSIDE_WINDOW` — optional; set to `true` only with test-mode IDs so prelaunch sandbox events can run
- `STRIPE_DAILY_DRIP_FLASH_PAYMENT_LINK_URL`
- `STRIPE_DAILY_DRIP_EARLY_PAYMENT_LINK_URL`
- `STRIPE_DAILY_DRIP_LATE_PAYMENT_LINK_URL` — new $99 deposit / $299 tuition Payment Link URL
- `STRIPE_DAILY_DRIP_LATE_PAYMENT_LINK_ID` — ID of that same Payment Link
- `STRIPE_DAILY_DRIP_LATE_ENROLLMENT_FEE_PRICE_ID` — new one-time $99 deposit Price ID; do not overwrite the original deposit Price ID
- `STRIPE_DAILY_DRIP_LATE_TUITION_PRICE_ID` — new recurring $299 monthly tuition Price ID, separate from the deposit Price

Reserved for the standard enrollment window:

- `STRIPE_DAILY_DRIP_STANDARD_PAYMENT_LINK_URL`

After adding or changing environment variables, redeploy the Vercel project.

## Payment Link requirements

Each promotional Payment Link must:

- Use the configured one-time $99 enrollment-fee Price and quantity 1.
- Always create a Stripe Customer.
- Save the payment method with `setup_future_usage=off_session`.
- Accept only Card/Link, Cash App Pay, or Klarna payment methods that Stripe returns as reusable and attached to the Checkout Customer. The webhook rejects unsupported or non-reusable methods.
- Have promotion codes, adjustable quantity, optional items, and automatic tax disabled so the total remains exactly $99.
- Display the authorization for six separate automatic tuition payments beginning January 1, 2027: $99 monthly for Tier 1 or $299 monthly for Tier 2.

The website link must remain unset until the sandbox checklist passes. At the deadline, deactivate the Payment Link in Stripe as well as relying on the website and webhook cutoff.

## Sandbox verification checklist

Create test-mode versions of both Prices and the Payment Link. Use test IDs and a test webhook secret in a local or Vercel Preview environment.

Because sandbox testing occurs before October 27, set `STRIPE_DAILY_DRIP_LIVEMODE=false` and `STRIPE_DAILY_DRIP_TEST_ALLOW_OUTSIDE_WINDOW=true` in that test environment. The bypass cannot apply when livemode is `true`.

1. Confirm checkout charges only the one-time $99 enrollment fee.
2. Confirm the Checkout Session was created by the expected test `plink_…` ID.
3. Confirm the PaymentIntent is `succeeded`, has `setup_future_usage=off_session`, and its card or Link PaymentMethod is attached to the Customer.
4. Confirm one subscription schedule is created with a January 1, 2027 start, the correct monthly item ($99 for Tier 1 or $299 for Tier 2), a six-month duration, and `end_behavior=cancel`.
5. Confirm the schedule represents January through June billing and ends before a July renewal invoice.
6. Resend the same webhook event and confirm no second schedule appears.
7. Complete checkout again with the same email and confirm no second cohort schedule appears.
8. Send a signed test event with the wrong Payment Link ID and confirm it is ignored.
9. Test an invalid or missing reusable card and confirm the Customer, Checkout Session, and PaymentIntent receive `atft_daily_drip_status=scheduling_failed`, the webhook returns HTTP 500, and the failed delivery is visible for recovery in Stripe Workbench.
10. With the sandbox bypass off, confirm $99 tuition events are accepted only during the historical October 27–29 and November 26–27 windows or the December 3–26 window (all Eastern). Verify that the website offers only the $299 link after the one-minute cutover while still preserving $299 webhook recovery for prior payments.

Do not put the live Payment Link URL into the production environment until this checklist passes. Before launch, perform one controlled live-mode enrollment and inspect the resulting schedule before making the link public.

## Recovery and duplicate controls

The integration stores cohort, Checkout Session, webhook event, and schedule IDs as Stripe metadata. It searches all Customers sharing the normalized checkout email for an existing schedule carrying the same cohort metadata, then uses a hashed-email Stripe idempotency key to protect concurrent or repeated attempts. It never updates or cancels an existing Mighty-managed subscription and sets the saved card only on the new tuition schedule.

If schedule creation fails, the webhook records `scheduling_failed` metadata when possible, logs the event and Checkout Session IDs, and returns HTTP 500 so Stripe retries the event. Review failed deliveries in Stripe Workbench before manually creating any schedule.
