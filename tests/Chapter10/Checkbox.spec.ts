import { test, expect } from '@playwright/test'

test('checkBoxValidation', async ({ page }) => {

    await page.goto('https://www.testmuai.com/selenium-playground/checkbox-demo/')
    await page.waitForTimeout(3000)

    const allCheckboxes = await page.locator('input[type="checkbox"]')

    await expect(allCheckboxes.first()).not.toBeChecked() // Checking checkbox is check or not (not checked)

    await allCheckboxes.first().check()  // First checkbox checked
    console.log(await allCheckboxes.first().isChecked())    // true

    await page.waitForTimeout(2000)

    await allCheckboxes.first().uncheck()   // First checkbox unchecked
    console.log(await allCheckboxes.first().isChecked())    // false

    console.log(await allCheckboxes.nth(4).isEnabled())  // false

    await page.waitForTimeout(5000)

})