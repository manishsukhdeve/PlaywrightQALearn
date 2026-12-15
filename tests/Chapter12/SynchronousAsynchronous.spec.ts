import {test, expect} from '@playwright/test'

test('Synchronous vs Asynchronous', async ({page}) => {

    console.log('step 1 Order Food')

    setTimeout(() => {
        console.log('step 2 - Food is ready')
    }, 3000);

    console.log('step 3 - Chat with friends')

})