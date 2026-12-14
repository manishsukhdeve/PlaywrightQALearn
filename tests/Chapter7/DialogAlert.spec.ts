import { test, expect } from '@playwright/test'

test('Alert Box', async ({ page }) => {

    await page.goto('https://www.testmuai.com/selenium-playground/javascript-alert-box-demo/')

    await page.waitForTimeout(2000)

    // JavaScript AlertsClick Me
    /* page.on('dialog', async dialog => {
        dialog.accept()
    })
    await page.getByRole('button', { name: 'Click Me' }).first().click() */

    // Confirm box:Click Me
    /* page.on('dialog', async dialog => {
        dialog.dismiss()
    })
    await page.getByRole('button', { name: 'Click Me' }).nth(1).click() */

    // Prompt box:Click Me
    page.on('dialog', async dialog => {
        dialog.accept('Playwright')
        console.log(dialog.message())
    })
    await page.getByRole('button', { name: 'Click Me' }).nth(2).click()

    await page.waitForTimeout(5000)

})