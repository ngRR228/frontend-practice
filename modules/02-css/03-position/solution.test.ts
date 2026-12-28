import { expect } from 'vitest'
import { test } from '../../browser'

test('03-position в Chrome', async ({ page }) => {
  await page.goto(new URL('./index.html', import.meta.url).href)
  for (const [selector, position] of [
    ['.lead', 'static'], ['.card', 'relative'], ['.badge', 'absolute'],
    ['.toolbar', 'sticky'], ['.help', 'fixed'],
  ]) {
    expect(await page.locator(selector).evaluate(el => getComputedStyle(el).position)).toBe(position)
  }
  const help = await page.locator('.help').boundingBox()
  await page.evaluate(() => window.scrollTo(0, 200))
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(0)
  expect(await page.locator('.help').boundingBox()).toEqual(help)
}, 15000)
