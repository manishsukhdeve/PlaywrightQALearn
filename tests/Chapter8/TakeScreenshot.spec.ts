import { test, expect } from '@playwright/test'

test('Screenshot', async ({ page }) => {

    await page.goto('https://manishsukhdeve.wixsite.com/resume/resume')

    await page.waitForTimeout(2000)

    // Take a screenshot of the currently visible browser viewport
    // Save the screenshot in the project folder as 'ViewPort.png'
    await page.screenshot({ path: 'ViewPort.png' })

    await page.waitForTimeout(2000)

    // Take a screenshot of the entire webpage, including the content below the visible screen
    // fullPage: true captures the complete page height
    // Save the screenshot as 'fullPage.png'
    await page.screenshot({ path: 'fullPage.png', fullPage: true })

    await page.waitForTimeout(2000)

    // Locate the heading containing the name 'Manish Sukhdeve'
    // Store the locator in the variable 'ElementName'
    const ElementName = page.getByRole('heading', { name: 'Manish Sukhdeve' })

    // Take a screenshot of only the located heading element
    // Save the screenshot as 'ElementScreenshot.png'
    await ElementName.screenshot({ path: 'ElementScreenshot.png' })

    await page.waitForTimeout(2000)

})