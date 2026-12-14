import { test, expect } from '@playwright/test'

test('Frames', async ({ page }) => {

    page.goto('https://jqueryui.com/autocomplete/')

    const frameElement = await page.frameLocator('.demo-frame')

    await frameElement.locator('id=tags').fill('Playwright')

    await page.waitForTimeout(3000)


})