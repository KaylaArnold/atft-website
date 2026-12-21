# Junior Dripper Society — pre-launch setup

- Public page: https://www.arlettathefriendlytrader.com/junior-dripper-society
- Shareable form link: https://www.arlettathefriendlytrader.com/junior-dripper-society#priority-list
- The only submission endpoint is POST /api/jds-priority-list. It does not initiate enrollment, payments, or camp registration.

## MailerLite setup

1. In the current MailerLite product (not Classic), create the group **JDS – Founding Member Priority List**. Copy its numeric ID as a string; use a separate test group for Vercel Preview.
2. Create the custom fields below. Verify the actual **API keys** for the fields, not just their display names: MailerLite derives keys on creation and silently ignores unknown keys. Use the exact keys listed below, or change the mapping in the route to match before publishing.
3. In MailerLite, generate an API token for this integration. In Vercel → Project Settings → Environment Variables, add **JDS_MAILERLITE_API_KEY** (secret) and **JDS_MAILERLITE_GROUP_ID**. Scope both to Production, and use separate values for Preview when testing. Redeploy after adding or changing them. Never use a NEXT_PUBLIC_ prefix or put the token in chat, Git, screenshots, or the browser.
4. Optionally configure a JDS-only welcome automation for the dedicated group, with re-entry disabled. The API honors MailerLite’s subscriber status (it does not force a contact active). MailerLite’s API double opt-in setting is account-wide; check other integrations before changing it. Test the confirmation email before expecting an unconfirmed subscriber to enter an automation.

| Display name | Exact API key | Type |
| --- | --- | --- |
| JDS Guardian Name | jds_guardian_name | Text |
| JDS Guardian Phone | jds_guardian_phone | Text |
| JDS Children Count | jds_children_count | Number |
| JDS Age Groups | jds_age_groups | Text |
| JDS Membership Preference | jds_membership_preference | Text |
| JDS Consent Version | jds_consent_version | Text |
| JDS Consent At | jds_consent_at | Text (ISO timestamp) |

The subscriber email is the parent/guardian’s, stored as MailerLite’s standard email. The integration only updates JDS-specific fields and assigns the subscriber to the JDS group; it does not remove other group memberships or overwrite general name/phone fields. A repeated signup updates the existing email record and its JDS preferences. A blank optional phone on a later submission does not delete a previously supplied phone. If the list is attacked, add an edge rate-limit or challenge specifically for POST /api/jds-priority-list; the current protections are server validation, a honeypot, bounded payloads, and email upserts, not distributed rate limiting.

## Launch checklist

- In Preview, use an adult test address you control, submit with more than one age group, and verify the correct group, field values, and consent version/time in MailerLite.
- Repeat with the same email (change letter case): confirm there is one subscribed record. Verify a separate existing contact retains its existing groups and its status.
- Confirm that unchecked consent, missing age groups, and bad data do not get accepted. Test the optional phone and check that no child name, date of birth, or contact field is shown or sent.
- Open the shareable URL directly on a phone and desktop; test navigation, form errors, and confirmation. The form will return an honest “not accepting submissions yet” error until both server variables are configured.
- Verify the existing privacy policy describes the actual intake and email use before launch. Review privacy, parent consent, and any recording rules separately before enabling youth enrollment in 2027.

API references: https://developers.mailerlite.com/api/subscribers and https://developers.mailerlite.com/api/fields
