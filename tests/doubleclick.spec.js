import {test, expect} from '@playwright/test';

test('double',async ({page})=>{   //test.skip will skip the test case and it will not execute

    await page.goto('https://testautomationpractice.blogspot.com/');

   const button=await page.locator('//*[@id="HTML10"]/div[1]/button')

   //double click
    await button.dblclick();
    await expect(page.locator('//*[@id="field2"]')).toHaveValue('Hello World!');

    await page.waitForTimeout(5000);

});