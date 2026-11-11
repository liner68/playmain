import {test,expect} from '@playwright/test';
import {orangehcmlogin} from './pages/orangehcmlogin';
// Increase default test timeout to allow page load/waitForLoadState to complete
test.setTimeout(120000);

test('orangehcm login', { timeout: 120000 }, async ({page})=>{

    const loginPage = new orangehcmlogin(page);
    await loginPage.gotologinpage();
    await page.waitForTimeout(5000);
    //await page.locator('//*[@id="app"]/div[1]/div/div[1]/div/div[2]/div[2]/form/div[1]/div/div[2]/input').fill('Admin');
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.locator('//*[@id="app"]/div[1]/div/div[1]/div/div[2]/div[2]/form/div[3]/button').click();

    // Avoid long fixed sleeps; wait for network idle or a page load instead
    await page.waitForLoadState('networkidle', { timeout: 60000 });

})

test('orangehcm create employee', { timeout: 120000 }, async ({page})=>{

    const loginPage = new orangehcmlogin(page);
    await loginPage.gotologinpage();
    await loginPage.login('Admin', 'admin123');
    // click on PIM
    await page.locator('//*[@id="app"]/div[1]/div[1]/aside/nav/div[2]/ul/li[2]/a').click();
    //click on add employee
    await page.locator('//*[@id="app"]/div[1]/div[1]/header/div[2]/nav/ul/li[3]/a').click();
    //employee first name
    await page.fill('//*[@id="app"]/div[1]/div[2]/div[2]/div/div/form/div[1]/div[2]/div[1]/div[1]/div/div/div[2]/div[1]/div[2]/input', 'liner');
    //employee middle name
    await page.fill('//*[@id="app"]/div[1]/div[2]/div[2]/div/div/form/div[1]/div[2]/div[1]/div[1]/div/div/div[2]/div[2]/div[2]/input', 'ram');
    //employee last name
    await page.getByPlaceholder('Last Name').fill('great');
    //click on toggle to create login details
    await page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div/form/div[1]/div[2]/div[2]/div/label/span').click();
    //user nme
    await page.fill('//*[@id="app"]/div[1]/div[2]/div[2]/div/div/form/div[1]/div[2]/div[3]/div/div[1]/div/div[2]/input', 'liner');
    //password
    await page.fill('//*[@id="app"]/div[1]/div[2]/div[2]/div/div/form/div[1]/div[2]/div[4]/div/div[1]/div/div[2]/input', 'liner@123');
    //confirm password
    await page.fill('//*[@id="app"]/div[1]/div[2]/div[2]/div/div/form/div[1]/div[2]/div[4]/div/div[2]/div/div[2]/input', 'liner@123');
    //save button
    await page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div/form/div[2]/button[2]').click();



})

test.fixme('leave', { timeout: 120000 }, async ({page})=>{

    const loginPage = new orangehcmlogin(page);
    await loginPage.gotologinpage();
    await loginPage.login('Admin', 'admin123');
    // click on leave
    await page.locator('//*[@id="app"]/div[1]/div[1]/aside/nav/div[2]/ul/li[3]/a').click();
    //click apply section
    await page.locator('//*[@id="app"]/div[1]/div[1]/header/div[2]/nav/ul/li[1]/a').click();
    //select leave type (custom dropdown) - open then click the visible option
    const leaveDropdown = page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div/form/div[1]/div/div[1]/div/div[2]/div/div');
    await leaveDropdown.click();
    const leaveOption = page.locator('text=CAN - Bereavement');
    await leaveOption.waitFor({ state: 'visible', timeout: 5000 });
    await leaveOption.click();
    //17 leaves is visible or not
    //await expect(page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div/form/div[1]/div/div[2]/div/div[2]/p')).toHaveText('15.00 Day(s)')
    // from date (choose the first matching input to avoid strict-mode violation)
    await page.getByPlaceholder("yyyy-dd-mm").first().fill('2024-10-10');
    //to date - clear existing value then type to avoid duplicate entries
    const toDate = page.getByPlaceholder("yyyy-dd-mm").last();
    await toDate.click();
    await toDate.focus();
    // Select all and delete (Windows: Control+A)
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await toDate.type('2024-10-11');
    
   


    //comment
    await page.fill('//*[@id="app"]/div[1]/div[2]/div[2]/div/div/form/div[3]/div/div/div/div[2]/textarea','test');
    //apply button
    await page.locator('/html/body/div/div[1]/div[2]/div[2]/div/div/form/div[4]/button').click();

})



