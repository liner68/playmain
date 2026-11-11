import {test, expect} from '@playwright/test';

test('radio button',async ({page}, testInfo)=>{
 
    await page.goto('https://testautomationpractice.blogspot.com/');

    //use some assertion on nmae input box
    //testInfo.setTimeout(60000);
     await page.locator('//*[@id="male"]').click();

   await expect(await page.locator('//*[@id="male"]')).toBeChecked();// radio button is checked or not
  
   await expect(await page.locator('//*[@id="male"]').isChecked()).toBeTruthy();// male radio button is checked or not
    await expect(await page.locator('//*[@id="female"]').isChecked()).toBeFalsy();// female radio button is checked or not



   // await page.waitForTimeout(5000);
    //await page.locator('//*[@id="male"]').click();

    //await page.waitForTimeout(20000);
    

});