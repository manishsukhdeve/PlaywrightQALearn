import { test, expect } from '@playwright/test'

test.describe.skip('Home Page Test', () => {

    test('Home Page Title Test', async ({ page }) => {
        console.log('This is home page title test')
    })

    test('Home Page Heading Test', async ({ page }) => {
        console.log('This is home page heading test')
    })
})

test.describe('Login Test', () => {
    
    test('Valid login test', async ({ page }) => {
        console.log('This is valid login test')
    })

    test('Invalid login test', async ({ page }) => {
        console.log('This is invalid login test')
    })
})


