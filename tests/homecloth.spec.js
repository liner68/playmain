import {test,expect} from '@playwright/test';
import {logincloth} from './pages/logincloth';

test('login with valid credentials',async ({page})=>{
 
    await page.goto('https://automationexercise.com/login');
    //enter email and password
    await page.fill('//*[@id="form"]/div/div/div[1]/div/form/input[2]','babu098@gmail.com');
    await page.fill('//*[@id="form"]/div/div/div[1]/div/form/input[3]','babu@123');
    //click login button
    await page.locator('//*[@id="form"]/div/div/div[1]/div/form/button').click();
    //verify title
    await expect(page).toHaveTitle('Automation Exercise');
    //logout
    await page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[4]/a').click();


})
test('login with invalid credentials',async ({page})=>{

    await page.goto('https://automationexercise.com/login');
     //enter email and password
    await page.fill('//*[@id="form"]/div/div/div[1]/div/form/input[2]','rama098@gmail.com');
    await page.fill('//*[@id="form"]/div/div/div[1]/div/form/input[3]','rama@123');
    //click login button
    await page.locator('//*[@id="form"]/div/div/div[1]/div/form/button').click();
    //verify
    await expect(page.locator('//*[@id="form"]/div/div/div[1]/div/form/p')).toHaveText('Your email or password is incorrect!');

})
test('context form',async ({page})=>{

    const loginPage = new logincloth(page);
    await loginPage.gotologinpage();
    await loginPage.login('babu098@gmail.com', 'babu@123');
    //context form is visible after login
    await expect(page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[9]/a')).toBeVisible();
    //click on contact 
    await page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[9]/a').click();
    
    //name and email
    await page.getByPlaceholder('Name').fill('babu');
    await page.fill('//*[@id="contact-us-form"]/div[2]/input','babu098@gmail.com');
    //subject
    await page.fill('//*[@id="contact-us-form"]/div[3]/input','testing');
    //message
    await page.fill('//*[@id="contact-us-form"]/div[4]/textarea','testing automation');
    //upload file
    await page.locator('//*[@id="contact-us-form"]/div[5]/input').setInputFiles('tests/Ranjith_QA_latest_v2.pdf');
    //click submit button
    await page.locator('//*[@id="contact-us-form"]/div[6]/input').click();
    await page.waitForTimeout(5000);
    //alert
    page.on('dialog', async dialog => {
        expect(dialog.type()).toContain('confirm');
        expect(dialog.message()).toContain('Press OK to proceed!');
        await dialog.accept();// will click on ok button
        //await dialog.dismiss(); // will click on cancel button
    });
    
    /*//click home button
    await page.locator('//*[@id="form-section"]/a/span').click();
    //logout
    await page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[4]/a').click(); */


 
})
test('test cases page',async ({page})=>{

    const loginPage = new logincloth(page);
    await loginPage.gotologinpage();
    await loginPage.login('babu098@gmail.com', 'babu@123');
    //click on test case section
    await page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[6]/a').click();
    //verify title
    await expect(page.locator('//*[@id="form"]/div/div[1]/div/h2/b')).toHaveText('Test Cases');
    //return home
    await page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[1]/a').click();
})
test.only('subscribe', async({page})=>{
     
    const loginPage = new logincloth(page);
    await loginPage.gotologinpage();
    await loginPage.login('babu098@gmail.com', 'babu@123');
    await expect(page.locator('//*[@id="footer"]/div[1]/div/div/div[2]/div/h2')).toHaveText('Subscription');
    //add email
    await page.locator('//*[@id="susbscribe_email"]').fill('babu989@gmail.com');
    // button
    await page.locator('//*[@id="subscribe"]').click();
    


})