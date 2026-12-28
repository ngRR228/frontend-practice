import { expect } from 'vitest'
import { test } from '../../browser'

test('02-display в Chrome', async ({ page }) => {
  await page.goto(new URL('./index.html', import.meta.url).href)
  for (const [selector, display] of [
    ['.section-title', 'block'], ['.author', 'inline'], ['.badge', 'inline-block'],
  ]) {
    expect(await page.locator(selector).evaluate(el => getComputedStyle(el).display)).toBe(display)
  }
  expect(await page.locator('.badge').boundingBox()).toMatchObject({ width: 96, height: 24 })
}, 15000)
