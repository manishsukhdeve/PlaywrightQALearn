import { test, expect } from '@playwright/test'

test('Multiple Browser Tabs', async ({ page, context }) => {

    // Navigate to the OrangeHRM login page
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    // Start listening for a new browser tab
    const pagePromise = context.waitForEvent('page')

    // Click on the link that opens a new browser tab
    await page.getByRole('link', { name: 'OrangeHRM, Inc' }).click()

    // Capture the newly opened browser tab
    const newPage = await pagePromise

    // Print the title of the new browser tab
    console.log(await newPage.title())

    // Switch focus back to the original browser tab
    await page.bringToFront()

    // Print the title of the original browser tab
    console.log(await page.title())

    // Wait for 5 seconds for demonstration purposes
    await page.waitForTimeout(5000)

})