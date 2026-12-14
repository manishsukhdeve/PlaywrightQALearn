import { test, expect} from '@playwright/test'

test ('Async Await Promise', async ({page}) => {
    
    await page.goto('https://bstackdemo.com/')
    await expect(page).toHaveTitle('StackDemo')
    await page.locator('#signin').click()
    await page.waitForTimeout(2000)
})
