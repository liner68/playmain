import {test, expect} from '@playwright/test';

test('keyboard actions',async ({page})=>{   //test.skip will skip the test case and it will not execute
    
    await page.goto('https://gotranscript.com/text-compare');

    //await page.locator('//*[@id="diff"]/form/div[1]/div[1]/textarea').fill('Hello autoamation11');
    await page.fill('//*[@id="diff"]/form/div[1]/div[1]/textarea','Hello autoamation');

    // need to select all the data by using control A
    await page.keyboard.press('Control+A');

    // need to copy all the data by using control c
    await page.keyboard.press('Control+C');

    //need to move for next section
    await page.keyboard.press('Tab');
    await page.keyboard.up('Tab');// to release the tab key

    //need to paste the data by using control v
    await page.keyboard.press('Control+V');

    await page.waitForTimeout(5000);
})