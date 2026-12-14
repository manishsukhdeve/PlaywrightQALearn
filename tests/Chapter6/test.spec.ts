import {test, expect} from '@playwright/test'

test('Select dropdown', async ({page}) => {

    await page.goto('https://www.testmuai.com/selenium-playground/input-form-demo/')

    // await page.locator('[name =country]').selectOption({label:'Albania'})
    // await page.locator('[name=country]').selectOption({index:10})
    await page.locator('[name=country]').selectOption({value:'IN'})

    await page.waitForTimeout(3000)

})