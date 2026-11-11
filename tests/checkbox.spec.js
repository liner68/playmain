import {test, expect} from '@playwright/test';

test('Checkbox',async ({page}, testInfo)=>{
 
    await page.goto('https://testautomationpractice.blogspot.com/');

    //use some assertion on nmae input box
    //testInfo.setTimeout(60000);
     await page.locator('//*[@id="sunday"]').click();

   await expect(await page.locator('//*[@id="sunday"]')).toBeChecked();// checkbox is checked or not
  
   await expect(await page.locator('//*[@id="sunday"]').isChecked()).toBeTruthy();// sunday checkbox is checked or not
    await expect(await page.locator('//*[@id="monday"]').isChecked()).toBeFalsy();// monday checkbox is checked or not

      ///multiple checkbox selection using array and loop

      const checkbox = ['//*[@id="sunday"]', '//*[@id="monday"]', '//*[@id="tuesday"]'];

      for(const loc of checkbox){  // loop through the array and click on each checkbox
        await page.locator(loc).check();
      }

      for(const loc of checkbox){ //uncheck the checkbox using loop
        if(await page.locator(loc).isChecked()){
        await page.locator(loc).uncheck();
        }
       } 


   // await page.waitForTimeout(5000);
    //await page.locator('//*[@id="male"]').click();

    await page.waitForTimeout(5000);
    

});