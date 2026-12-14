import { test, expect } from '@playwright/test'
import { LoginPage } from '../Chapter22/loginPage'
import { ProductListPage } from '../Chapter22/productListPage'
import { cartPage } from '../Chapter22/cartPage'

test('Validate Login', async ({ page }) => {

    const loginPage = new LoginPage(page)
    await loginPage.openApplication()
    await loginPage.doLogin()
    expect(await page).toHaveURL('https://www.saucedemo.com/inventory.html')

    const ActualTitle = 'Swag Labs'
    const ExpectedTitle = 'Swag Labs'

    if (ActualTitle == ExpectedTitle) {
        console.log(`Validate Login Test Pass`)
    }
    else {
        console.log('Validate login Test Fail')
    }

    await page.waitForTimeout(3000)
})

test('ValidateAddToCart', async ({ page }) => {

    const loginPage = new LoginPage(page)
    await loginPage.openApplication()
    await loginPage.doLogin()
    expect(await page).toHaveURL('https://www.saucedemo.com/inventory.html')

    const productListPage = new ProductListPage(page)
    await productListPage.clickAddToCartButton()
    expect(await productListPage.cartBadgeIcon).toHaveText('1')
    await productListPage.clickCartIcon()

    expect(await page).toHaveURL('https://www.saucedemo.com/cart.html')

    const cartpage = new cartPage(page)
    expect(await cartpage.cartProduct).toHaveText('Sauce Labs Backpack')

    await page.waitForTimeout(3000)
})

