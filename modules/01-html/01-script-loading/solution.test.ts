import { expect } from 'vitest'
import { test } from '../../browser'

test('01-script-loading в Chrome', async ({ page }) => {
  await page.goto(new URL('./index.html', import.meta.url).href)
  const scripts = await page.locator('head script[src]').evaluateAll(nodes =>
    nodes.map(node => {
      const script = node as HTMLScriptElement
      return {
        name: new URL(script.src).pathname.split('/').pop(),
        async: script.async,
        defer: script.defer,
        type: script.type,
      }
    }))
  expect(scripts.map(item => item.name).sort()).toEqual(['catalog.js', 'checkout.js', 'report.js'])
  for (const script of scripts) {
    expect(['', 'text/javascript', 'application/javascript']).toContain(script.type)
    expect(script.async).toBe(script.name === 'report.js')
    expect(script.defer).toBe(script.name !== 'report.js')
  }
  expect(scripts.filter(item => item.defer).map(item => item.name)).toEqual(['catalog.js', 'checkout.js'])
}, 15000)
