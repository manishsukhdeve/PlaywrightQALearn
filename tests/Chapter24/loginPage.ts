import { Page, Locator } from '@playwright/test'
import { TEST_DATA } from '../Chapter24/data/testData'

export class LoginPage {
    page: Page
    userNameField: Locator
    password: Locator
    loginButton: Locator

    constructor(page: Page) {
        this.page = page
        this.userNameField = page.locator('#user-name')
        this.password = page.locator('#password')
        this.loginButton = page.locator('#login-button')
    }

    async openApplication() {
        // await this.page.goto('https://www.saucedemo.com/')
        await this.page.goto('/')
    }

    async doLogin() {
        // await this.userNameField.fill('standard_user')
        await this.userNameField.fill(TEST_DATA.user.username)
        // await this.password.fill('secret_sauce')
        await this.password.fill(TEST_DATA.user.password)
        await this.loginButton.click()
    }
}