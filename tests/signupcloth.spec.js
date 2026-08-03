import {test,expect} from '@playwright/test';

test('signup',async ({page})=>{

    await page.goto('https://automationexercise.com/login');

    await expect(page.locator('//*[@id="form"]/div/div/div[3]/div/h2')).toHaveText('New User Signup!');
    //name
    await page.getByPlaceholder('Name').fill('babu');
    //email
    await page.locator('//*[@id="form"]/div/div/div[3]/div/form/input[3]').fill('babu098@gmail.com');
    //signup button
    await page.locator('//*[@id="form"]/div/div/div[3]/div/form/button').click();
   //male
   const maleTitle = await page.locator('//*[@id="id_gender1"]').check();
   //female
   //const femaleTitle = await page.locator('//*[@id="id_gender2"]').check();
   //password
   await page.fill('//*[@id="password"]','babu@123');
   //date
   await page.locator('//*[@id="days"]').selectOption('10');
   //month
    await page.locator('//*[@id="months"]').selectOption('May');
    //year
    await page.locator('//*[@id="years"]').selectOption('2000');
   //checkbox1
   await page.locator('//*[@id="newsletter"]').check();
   //checkbox2
    await page.locator('//*[@id="optin"]').check();
    //titleee
   await expect(page.locator('//*[@id="form"]/div/div/div/div[1]/form/h2/b')).toHaveText('Address Information');

   //first name
   await page.fill('#first_name','babu');
   //last name
   await page.fill('#last_name','raj');
   //company
   await page.fill('#company','xyz');
   //address1
   await page.fill('#address1','xyz street');
   //address2
   await page.fill('#address2','abc street');
   //country
   await page.locator('//*[@id="country"]').selectOption('India');
   //state
   await page.fill('#state','Karnataka');
   //city
   await page.fill('#city','Bangalore');
   //zipcode
   await page.fill('#zipcode','560001');
   //mobile number
   await page.fill('#mobile_number','9876543210');
   //create account button
   await page.locator('//*[@id="form"]/div/div/div/div[1]/form/button').click();
   //text
   await expect(page.locator('//*[@id="form"]/div/div/div/p[1]')).toHaveText('Congratulations! Your new account has been successfully created!');

   //continue button
   await page.locator('//*[@id="form"]/div/div/div/div/a').click();

})