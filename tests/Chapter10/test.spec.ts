import { test, expect } from '@playwright/test'

test('CheckBox', async ({ page }) => {

    await page.goto('https://www.testmuai.com/selenium-playground/checkbox-demo/')

    await page.waitForTimeout(3000)

    const allCheckBpoxes = await page.locator('input[type=checkbox]')

    await expect (allCheckBpoxes.first()).not.toBeChecked()

    await allCheckBpoxes.first().check()

    

    await page.waitForTimeout(2000)

    const title = await page.getByText('Checked!')
    console.log(title)

    await page.waitForTimeout(2000)

    // await allCheckBpoxes.first().uncheck()

    await page.waitForTimeout(2000)

    console.log(await allCheckBpoxes.first().isChecked())

    console.log('is Enabled: ', await allCheckBpoxes.nth(3).isEnabled())






})