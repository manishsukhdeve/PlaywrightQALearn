import { test as base } from '@playwright/test'
import { LoginPage } from '../loginPage'
import { ProductListPage } from '../productListPage'
import { cartPage } from '../cartPage'

type myFicture =
    {
        loginPage: LoginPage
        productListPage: ProductListPage
        cartpage: cartPage
    }

export const test = base.extend<myFicture>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page))
    },
    productListPage: async ({ page }, use) => {
        await use(new ProductListPage(page))
    },
    cartpage: async ({ page }, use) => {
        await use(new cartPage(page))
    }
})

export { expect } from '@playwright/test'

