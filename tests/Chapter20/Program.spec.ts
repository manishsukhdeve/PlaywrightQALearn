import { test, expect } from '@playwright/test'

test('Click Project', async ({ page }) => {

    // page default fixture
    // loggedinpage custom fixture

    await page.goto('https://www.saucedemo.com/')

    await page.locator('#user-name').fill('standard_user')
    await page.locator('#password').fill('secret_sauce')
    await page.locator('#login-button').click()

    await page.locator('#item_4_title_link').click()
    await page.waitForTimeout(5000)
})

test('Click add to Cart', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')

    await page.locator('#user-name').fill('standard_user')
    await page.locator('#password').fill('secret_sauce')
    await page.locator('#login-button').click()

    await page.locator('#add-to-cart-sauce-labs-backpack').click()
    await page.locator('.shopping_cart_badge').click()
    await page.waitForTimeout(5000)
})
