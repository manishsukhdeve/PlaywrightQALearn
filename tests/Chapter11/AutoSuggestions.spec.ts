import{test, expect} from '@playwright/test'

test('Auto Suggestions', async ({page}) => {

    await page.goto('https://www.youtube.com/@mitanshsukhdeve1884')

    await page.getByPlaceholder('Search').fill('Playwright')

    await page.waitForSelector('.ytSuggestionComponentLeftContainer')

    const allSuggestions = await page.locator('.ytSuggestionComponentLeftContainer')
     
    const count = await allSuggestions.count()

    for (let i=0; i< count; i++)
    {
        const text = await allSuggestions.nth(i).textContent()
        console.log(text)
        expect (text).toContain('playwright')
    }

    await page.waitForTimeout(7000)

})