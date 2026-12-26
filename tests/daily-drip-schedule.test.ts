import assert from "node:assert/strict"
import test from "node:test"
import {
  ATFT_COMMUNITY_ACCESS_START,
  DAILY_DRIP_EARLY_END_EXCLUSIVE,
  DAILY_DRIP_EARLY_START,
  DAILY_DRIP_FLASH_END_EXCLUSIVE,
  DAILY_DRIP_FLASH_START,
  DAILY_DRIP_THANKSGIVING_FLASH_END_EXCLUSIVE,
  DAILY_DRIP_THANKSGIVING_FLASH_START,
  DAILY_DRIP_TUITION_START,
  MINI_DRIPPERS_DECEMBER_OFFER_END,
  MINI_DRIPPERS_DECEMBER_OFFER_START,
  MINI_DRIPPERS_299_ENROLLMENT_START,
  MINI_DRIPPERS_299_ENROLLMENT_END,
  getActiveMiniDrippersCheckoutTier,
  getPublicCohortCheckoutTier,
  getCurrentDailyDripTier,
  isAtftCommunityAccessOpen,
  isDailyDripEarlyCheckoutWindow,
  isDailyDripEarlyWindow,
  isDailyDripFlashCheckoutWindow,
  isDailyDripFlashWindow,
  isDailyDripThanksgivingFlashWindow,
  isDailyDripWaitlistOpen,
} from "../lib/daily-drip-schedule.ts"

test("flash-sale timestamps use the required Eastern Time boundaries", () => {
  assert.equal(DAILY_DRIP_FLASH_START, Date.parse("2026-10-27T00:00:00-04:00") / 1000)
  assert.equal(DAILY_DRIP_FLASH_END_EXCLUSIVE, Date.parse("2026-10-30T00:00:00-04:00") / 1000)
  assert.equal(DAILY_DRIP_EARLY_START, Date.parse("2026-10-30T00:00:00-04:00") / 1000)
  assert.equal(DAILY_DRIP_EARLY_END_EXCLUSIVE, Date.parse("2027-01-18T00:00:00-05:00") / 1000)
  assert.equal(DAILY_DRIP_THANKSGIVING_FLASH_START, Date.parse("2026-11-26T00:00:00-05:00") / 1000)
  assert.equal(DAILY_DRIP_THANKSGIVING_FLASH_END_EXCLUSIVE, Date.parse("2026-11-28T00:00:00-05:00") / 1000)
  assert.equal(ATFT_COMMUNITY_ACCESS_START, Date.parse("2026-11-28T00:00:00-05:00") / 1000)
  assert.equal(DAILY_DRIP_TUITION_START, Date.parse("2027-01-01T00:00:00-05:00") / 1000)
})

test("flash sale opens inclusively and closes before October 30", () => {
  assert.equal(isDailyDripFlashWindow(DAILY_DRIP_FLASH_START - 1), false)
  assert.equal(isDailyDripFlashWindow(DAILY_DRIP_FLASH_START), true)
  assert.equal(isDailyDripFlashWindow(DAILY_DRIP_FLASH_END_EXCLUSIVE - 1), true)
  assert.equal(isDailyDripFlashWindow(DAILY_DRIP_FLASH_END_EXCLUSIVE), false)
})

test("early enrollment opens after the flash sale and closes before standard enrollment", () => {
  assert.equal(isDailyDripEarlyWindow(DAILY_DRIP_EARLY_START - 1), false)
  assert.equal(isDailyDripEarlyWindow(DAILY_DRIP_EARLY_START), true)
  assert.equal(isDailyDripEarlyWindow(DAILY_DRIP_EARLY_END_EXCLUSIVE - 1), true)
  assert.equal(isDailyDripEarlyWindow(DAILY_DRIP_EARLY_END_EXCLUSIVE), false)
})

test("Thanksgiving flash checkout opens on Thanksgiving and closes after Black Friday", () => {
  assert.equal(isDailyDripThanksgivingFlashWindow(DAILY_DRIP_THANKSGIVING_FLASH_START - 1), false)
  assert.equal(isDailyDripThanksgivingFlashWindow(DAILY_DRIP_THANKSGIVING_FLASH_START), true)
  assert.equal(isDailyDripThanksgivingFlashWindow(DAILY_DRIP_THANKSGIVING_FLASH_END_EXCLUSIVE - 1), true)
  assert.equal(isDailyDripThanksgivingFlashWindow(DAILY_DRIP_THANKSGIVING_FLASH_END_EXCLUSIVE), false)
  assert.equal(isDailyDripFlashCheckoutWindow(DAILY_DRIP_THANKSGIVING_FLASH_START), true)
})

test("year-round ATFT Community Access opens when the Black Friday sale closes", () => {
  assert.equal(isAtftCommunityAccessOpen(ATFT_COMMUNITY_ACCESS_START - 1), false)
  assert.equal(isAtftCommunityAccessOpen(ATFT_COMMUNITY_ACCESS_START), true)
  assert.equal(isAtftCommunityAccessOpen(ATFT_COMMUNITY_ACCESS_START + 31_536_000), true)
})

test("legacy $299 webhook continues to recognize payments already made on the old link", () => {
  assert.equal(isDailyDripEarlyCheckoutWindow(ATFT_COMMUNITY_ACCESS_START - 1), true)
  assert.equal(isDailyDripEarlyCheckoutWindow(ATFT_COMMUNITY_ACCESS_START), true)
  assert.equal(isDailyDripEarlyCheckoutWindow(DAILY_DRIP_EARLY_END_EXCLUSIVE - 1), true)
  assert.equal(isDailyDripEarlyCheckoutWindow(DAILY_DRIP_EARLY_END_EXCLUSIVE), false)
})

test("December $99 cohort checkout closes at midnight Eastern on December 27", () => {
  const start = Date.parse("2026-12-03T05:00:00Z") / 1000
  const end = Date.parse("2026-12-27T05:00:00Z") / 1000
  assert.equal(MINI_DRIPPERS_DECEMBER_OFFER_START, start)
  assert.equal(MINI_DRIPPERS_DECEMBER_OFFER_END, end)
  assert.equal(getPublicCohortCheckoutTier("flash", start - 1), null)
  assert.equal(getPublicCohortCheckoutTier("flash", start), "flash")
  assert.equal(getPublicCohortCheckoutTier("flash", end - 0.001), "flash")
  assert.equal(getPublicCohortCheckoutTier("flash", end), null)
  for (const tier of ["early", "standard", "unknown", null]) {
    assert.equal(getPublicCohortCheckoutTier(tier, start), null)
  }
  assert.equal(isDailyDripFlashCheckoutWindow(start - 1), false)
  assert.equal(isDailyDripFlashCheckoutWindow(start), true)
  assert.equal(isDailyDripFlashCheckoutWindow(end - 1), true)
  assert.equal(isDailyDripFlashCheckoutWindow(end), false)
})

test("$299 cohort checkout opens at 12:01 a.m. ET with neither tier open in between", () => {
  const start = Date.parse("2026-12-27T05:01:00Z") / 1000
  const end = Date.parse("2027-01-01T05:00:00Z") / 1000
  assert.equal(MINI_DRIPPERS_299_ENROLLMENT_START, start)
  assert.equal(MINI_DRIPPERS_299_ENROLLMENT_END, end)
  for (const timestamp of [MINI_DRIPPERS_DECEMBER_OFFER_END, start - 0.001]) {
    assert.equal(getActiveMiniDrippersCheckoutTier(timestamp), null)
    assert.equal(getPublicCohortCheckoutTier("flash", timestamp), null)
    assert.equal(getPublicCohortCheckoutTier("early", timestamp), null)
  }
  assert.equal(getActiveMiniDrippersCheckoutTier(start), "early")
  assert.equal(getPublicCohortCheckoutTier("flash", start), null)
  assert.equal(getPublicCohortCheckoutTier("early", start), "early")
  assert.equal(getPublicCohortCheckoutTier("early", end - 0.001), "early")
  assert.equal(getPublicCohortCheckoutTier("early", end), null)
  assert.equal(getPublicCohortCheckoutTier("standard", start), null)
  assert.equal(isDailyDripEarlyCheckoutWindow(start), true)
})

test("public enrollment phase switches at the same boundaries", () => {
  assert.equal(getCurrentDailyDripTier((DAILY_DRIP_FLASH_START - 1) * 1000), "prelaunch")
  assert.equal(getCurrentDailyDripTier(DAILY_DRIP_FLASH_START * 1000), "flash")
  assert.equal(getCurrentDailyDripTier(DAILY_DRIP_EARLY_START * 1000), "early")
  assert.equal(getCurrentDailyDripTier(DAILY_DRIP_THANKSGIVING_FLASH_START * 1000), "early")
  assert.equal(getCurrentDailyDripTier(DAILY_DRIP_EARLY_END_EXCLUSIVE * 1000), "standard")
})

test("waitlist remains open until standard enrollment begins", () => {
  assert.equal(isDailyDripWaitlistOpen("prelaunch"), true)
  assert.equal(isDailyDripWaitlistOpen("flash"), true)
  assert.equal(isDailyDripWaitlistOpen("early"), true)
  assert.equal(isDailyDripWaitlistOpen("standard"), false)
})
