import {test, expect} from '@playwright/test';

test('input box',async ({page}, testInfo)=>{
 
    await page.goto('https://testautomationpractice.blogspot.com/');

    //use some assertion on nmae input box
    testInfo.setTimeout(60000);
   await expect.soft(await page.locator('//*[@id="name"]')).toBeVisible();// input box is visible or not
  
   await expect.soft(await page.locator('//*[@id="name"]')).toBeEmpty();// input box is empty or not
    await expect.soft(await page.locator('//*[@id="name"]')).toBeEnabled();// input box is enabled or not



   // await page.waitForTimeout(5000);
    await page.locator('//*[@id="name"]').fill('Robin');

    //await page.waitForTimeout(20000);
    

});