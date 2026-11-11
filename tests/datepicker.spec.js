import {test, expect} from '@playwright/test';

test('date',async ({page})=>{   //test.skip will skip the test case and it will not execute

    await page.goto('https://testautomationpractice.blogspot.com/');

   //await page.locator('#datepicker').fill('10/10/2024');

    //to select date from date picker
    
    const year=2026;
    const month='October';
    const date=31;

    await page.click('#datepicker');

    while(true){
              
        const yeartext=await page.locator('.ui-datepicker-year').textContent();
        const monthtext=await page.locator('.ui-datepicker-month').textContent();
        if(yeartext==year && monthtext==month){
            break;
        }
        else{
            await page.locator('//*[@id="ui-datepicker-div"]/div/a[2]/span').click();//click on next button
            //await page.locator('//*[@id="ui-datepicker-div"]/div/a[1]/span').click();//click on previous button,need to create condition for next and previous
        }
    }

    const dateCell = page.locator('#ui-datepicker-div table tbody a', { hasText: String(date) });
    await expect(dateCell).toBeVisible();
    await dateCell.click();
});