import { expect } from 'vitest'
import { test } from '../../browser'

test('02-label в Chrome', async ({ page }) => {
  await page.goto(new URL('./index.html', import.meta.url).href)
  for (const [type, name, text] of [
    ['email', 'email', 'Электронная почта'],
    ['checkbox', 'news', 'Получать новости'],
  ]) {
    const input = page.getByLabel(text, { exact: true })
    expect(await input.count(), text).toBe(1)
    expect(await input.getAttribute('name')).toBe(name)
    expect(await input.getAttribute('type')).toBe(type)
    const label = page.locator('form label').filter({ hasText: text })
    expect(await label.isVisible()).toBe(true)
    const checked = type === 'checkbox' && await input.isChecked()
    await label.click()
    if (type === 'checkbox') expect(await input.isChecked()).toBe(!checked)
    else expect(await input.evaluate(el => el === document.activeElement)).toBe(true)
  }
}, 15000)
