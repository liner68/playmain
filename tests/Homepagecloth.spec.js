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
test('')