// import { test, expect } from '@playwright/test'
import { test } from '../Chapter20/fixture/loginFixture'

test('Click Project', async ({ loggedInPage }) => {

    // page default fixture
    // loggedinpage custom fixture

    await loggedInPage.locator('#item_4_title_link').click()
    await loggedInPage.waitForTimeout(5000)
})

test('Click add to Cart', async ({ loggedInPage }) => {

    await loggedInPage.locator('#add-to-cart-sauce-labs-backpack').click()
    await loggedInPage.locator('.shopping_cart_badge').click()
    await loggedInPage.waitForTimeout(5000)
})
