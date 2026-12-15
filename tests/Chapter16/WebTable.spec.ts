import { test, expect} from '@playwright/test'

test ('WebTable', async ({page}) => {

    await page.goto('https://www.testmuai.com/selenium-playground/table-sort-search-demo/')
    await page.waitForTimeout(4000)

    const allColumns = await page.locator('thead tr th') // CSS Selector
    const ColumnCount = await allColumns.count()
    console.log('Total Columns:', ColumnCount)
    expect (ColumnCount).toBe(4)            // Total Columns: 4

    const allRows = await page.locator('tbody tr')
    const RowCount = await allRows.count()
    console.log('Total Rows:', RowCount)    // Total Rows: 10
    expect (RowCount).toBe(10)

    await page.waitForTimeout(5000)
})