import { TEST_DATA } from "../data/testData";
import { test, expect } from '../fixture/PageObjectFixture'

test('authonticateUser', async ({ page, loginPage }) => {

    await loginPage.openApplication()
    await loginPage.doLogin()
    await expect(page).toHaveURL(TEST_DATA.urls.inventory)

    await page.context().storageState({ path: 'auth.user.json' })
})