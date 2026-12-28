import { expect } from 'vitest'
import { test } from '../../browser'

test('01-box-model в Chrome', async ({ page }) => {
  await page.goto(new URL('./index.html', import.meta.url).href)
  const cards = page.locator('.card')
  expect(await cards.count()).toBe(2)
  const boxes = await cards.evaluateAll(nodes => nodes.map(node => {
    const { x, y, width } = node.getBoundingClientRect()
    const style = getComputedStyle(node)
    return { x, y, width, padding: style.padding, border: style.borderWidth }
  }))
  for (const box of boxes) expect(box).toMatchObject({ width: 240, padding: '16px', border: '2px' })
  expect(boxes[0].y).toBe(boxes[1].y)
  expect(Math.abs(boxes[1].x - boxes[0].x)).toBe(264)
  await page.setViewportSize({ width: 320, height: 600 })
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
}, 15000)
