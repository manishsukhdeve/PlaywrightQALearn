import { test, expect } from '@playwright/test'

test('screenshots', async ({ page }) => {

    await page.goto('https://www.youtube.com/watch?v=1zafK5d-sQE&list=PLgpMkYJeZLZCtzEt39N7xJ4oJ73M8rhnq&index=9')

    await page.waitForTimeout(3000)

    await page.screenshot({ path: 'viewPort.png' })

    await page.waitForTimeout(3000)

    await page.screenshot({ path: 'fullpage.png', fullPage: true })

    await page.waitForTimeout(3000)

    const ele1 = await page.locator("//ytd-topbar-logo-renderer[@id='logo']//div[@class='style-scope ytd-topbar-logo-renderer']//span[@class='yt-icon-shape style-scope yt-icon ytSpecIconShapeHost']")

    await ele1.screenshot({ path: 'ElementScreenshot.png' })



})