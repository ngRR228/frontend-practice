import { chromium, type Page } from 'playwright-core'
import { test as base } from 'vitest'

export const test = base.extend<{ page: Page }>({
  page: async ({}, use) => {
    const browser = await chromium.launch({ channel: 'chrome' })
    try {
      const page = await browser.newPage({ viewport: { width: 1024, height: 600 } })
      page.setDefaultTimeout(1500)
      await use(page)
    } finally {
      await browser.close()
    }
  },
})
