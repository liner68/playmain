import {test,expect} from '@playwright/test';

test('locator',async ({page})=>{
    await page.goto('https://www.demoblaze.com/')
  // to click the log in buttton in web page using properties
    await page.locator('id=login2').click();

    // finf user name column in web page and add user name in it
    //await page.locator('id=loginusername').fill('liner');
    await page.fill('id=loginusername','liner');

    await page.fill('id=loginpassword','Test@123');

    await page.click('//*[@id="logInModal"]/div/div/div[3]/button[2]');

    //to find the log out button is there or not in web page
    const logoutlink =await page.locator('//*[@id="logout2"]')
    await expect(logoutlink).toBeVisible();

    //close
    await page.close();


});