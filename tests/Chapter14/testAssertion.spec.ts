import { test, expect } from '@playwright/test'

test('Assertion', async ({ page }) => {

    await page.goto('https://practicetestautomation.com/practice-test-login/')

    const userNameField = await page.getByLabel('username')
    const password = await page.getByLabel('password')
    const submit = await page.getByRole('button', {name:'submit'})

    await expect(userNameField).toBeVisible()

    // await expect(password).toBeEnabled()
    await expect.soft(password).not.toBeEnabled()    // intenstionaly failed this entry

    const heading = await page.getByRole('heading', {name:'Test login'})
    await expect(heading).toHaveText('Test login')

    const label = await page.getByText('student', {exact:true}).first()
    await expect(label).toContainText('stu')

    await userNameField.fill('student')
    await password.fill('Password123')
    await submit.click()

    await expect (page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/')

    await expect (page).toHaveTitle('Logged In Successfully | Practice Test Automation')

    await page.waitForTimeout(3000)
})