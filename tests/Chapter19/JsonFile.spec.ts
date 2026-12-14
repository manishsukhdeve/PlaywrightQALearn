import { test, expect } from '@playwright/test'
import loginData from '../testData/loginData.json'

test('Data Driver Testing Program', async ({ page }) => {

    await page.goto('https://practicetestautomation.com/practice-test-login/')

    // await page.getByLabel('username').fill('student')
    // await page.getByLabel('password').fill('Password123')

    await page.getByLabel('username').fill(loginData.username)
    await page.getByLabel('password').fill(loginData.password)
    await page.getByRole('button', { name: 'Submit' }).click()

    await page.waitForTimeout(3000)
})