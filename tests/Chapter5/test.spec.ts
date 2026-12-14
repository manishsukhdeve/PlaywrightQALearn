import {test, expect } from '@playwright/test'

test('Login Flow', async ({page}) => {

    await page.goto('https://practicetestautomation.com/practice-test-login/')

    expect (page).toHaveTitle('Test Login | Practice Test Automation')

    await page.getByLabel('username').fill('student')
    await page.getByLabel('password').fill('Password123')
    await page.getByRole('button', {name:'submit'}).click()

    await page.waitForTimeout(2000)

    expect (page).toHaveTitle('Logged In Successfully | Practice Test Automation')
    expect (page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/')

    await page.waitForTimeout(2000)

    await page.getByRole('link', {name:'Log out'}).click()

    expect(page).toHaveURL('https://practicetestautomation.com/practice-test-login/')
    expect(page).toHaveTitle('Test Login | Practice Test Automation')

    await page.waitForTimeout(2000)

})