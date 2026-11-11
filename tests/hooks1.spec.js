import {test, expect} from '@playwright/test';

test('home page test',async ({page})=>{

    await page.goto('https://www.demoblaze.com/index.html');
   //log in
    await page.locator('//*[@id="login2"]').click();
    await page.locator('//*[@id="loginusername"]').fill('sincara');
    await page.locator('//*[@id="loginpassword"]').fill('sincara123');
    await page.locator('//*[@id="logInModal"]/div/div/div[3]/button[2]').click();
 
    // list of mobile items on the home page
    const mobileItems = page.locator('.hrefch');
    const mobileCount = await mobileItems.count();
    console.log('Mobile count:', mobileCount);
    await expect(mobileItems).toHaveCount(9);

    //log out

    await page.locator('//*[@id="logout2"]').click();

})