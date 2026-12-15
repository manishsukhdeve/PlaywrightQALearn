// Import 'test' to create and run test cases
// Import 'expect' to verify the expected result (assertion)
import { test, expect } from '@playwright/test'

// Define a test case with the name 'Verify Page Title'
test('Verify Page Title', async ({ page }) => {

    // Open the Demoblaze website in the browser
    await page.goto('https://demoblaze.com/index.html')

    // Verify that the page title is exactly 'STORE'
    // If the title matches, the test will pass; otherwise, it will fail
    await expect(page).toHaveTitle('STORE')

})