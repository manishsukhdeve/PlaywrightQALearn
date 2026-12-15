// import { test, expect } from '@playwright/test'
// import { LoginPage } from '../Pages/loginPage'
// import { ProductListPage } from '../Pages/productListPage'
// import { cartPage } from '../Pages/cartPage'
import { TEST_DATA } from '../data/testData'
import { test, expect } from '../fixture/PageObjectFixture'

test('Validate Login', async ({ page, loginPage, productListPage, cartpage }) => {

    // const loginPage = new LoginPage(page)
    /* await loginPage.openApplication()
    await loginPage.doLogin() */
    // expect(await page).toHaveURL('https://www.saucedemo.com/inventory.html')
    await page.goto(TEST_DATA.urls.inventory)
    expect(await page).toHaveURL(TEST_DATA.urls.inventory)
    await page.waitForTimeout(3000)
})

test('ValidateAddToCart', async ({ page, loginPage, productListPage, cartpage }) => {

    // const loginPage = new LoginPage(page)
    /* await loginPage.openApplication()
    await loginPage.doLogin() */
    // expect(await page).toHaveURL('https://www.saucedemo.com/inventory.html')
    await page.goto(TEST_DATA.urls.inventory)
    expect(await page).toHaveURL(TEST_DATA.urls.inventory)

    // const productListPage = new ProductListPage(page)
    await productListPage.clickAddToCartButton()
    expect(await productListPage.cartBadgeIcon).toHaveText('1')
    await productListPage.clickCartIcon()
    // expect(await page).toHaveURL('https://www.saucedemo.com/cart.html')
    expect(await page).toHaveURL(TEST_DATA.urls.cart)
    await page.waitForTimeout(3000)
})

test('Validate cart item', async ({ page, loginPage, productListPage, cartpage }) => {
    // const loginPage = new LoginPage(page)
    /* await loginPage.openApplication()
    await loginPage.doLogin() */
    await page.goto(TEST_DATA.urls.inventory)
    expect(await page).toHaveURL('https://www.saucedemo.com/inventory.html')

    // const productListPage = new ProductListPage(page)
    await productListPage.clickAddToCartButton()
    expect(await productListPage.cartBadgeIcon).toHaveText('1')
    await productListPage.clickCartIcon()
    expect(await page).toHaveURL('https://www.saucedemo.com/cart.html')

    // const cartpage = new cartPage(page)
    expect(await cartpage.cartProduct).toHaveText('Sauce Labs Backpack')

    await page.waitForTimeout(3000)
})


