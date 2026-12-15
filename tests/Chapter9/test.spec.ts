import { test, expect } from '@playwright/test'

test('iframe', async ({ page }) => {

    await page.goto('https://jqueryui.com/autocomplete/')

    const iframe = await page.frameLocator('.demo-frame')

    await iframe.locator('id=tags').fill('Playwright')

    await page.waitForTimeout(3000)

})