import { test, expect } from '@playwright/test'

test('DropDownTest', async ({ page }) => {

    await page.goto('https://www.testmuai.com/selenium-playground/input-form-demo/')

    await page.waitForTimeout(2000)

    // await page.locator('[name=country]').selectOption({ label: 'India' })

    // await page.locator('[name=country]').selectOption({ index: 10 })

    await page.locator('[name=country]').selectOption({ value: 'AU' })

    await page.waitForTimeout(5000)

})