import { test, expect } from '@playwright/test'

test('In Built Locators', async ({ page }) => {

    /*  await page.goto('https://practicetestautomation.com/practice-test-login/')
        await page.getByRole('button', { name: 'Submit' }).click()
        await page.getByRole('link', { name: 'Blog'}).click() */

    /*  await page.goto('https://www.testmuai.com/selenium-playground/input-form-demo/')
        await page.getByText('Get Started Free').click()
        await page.getByText('Login').click() */

    /*  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        await page.getByPlaceholder('Username').fill('Admikn')
        await page.getByPlaceholder('Password').fill('admin123') */

    /*  await page.goto('https://www.testmuai.com/selenium-playground/input-form-demo/')
        await page.getByTitle("Hello, have a question? Let’s chat.").click() */

    /*  await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
        await page.getByAltText('logo image').click() */

    await page.goto('https://practicetestautomation.com/practice-test-login/')
    await page.getByLabel('username').fill('student')
    await page.getByLabel('password').fill('Password123')
    await page.getByRole('button', { name: 'Submit' }).click()

    await page.waitForTimeout(5000)

})