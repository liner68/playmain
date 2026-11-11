import {test, expect} from '@playwright/test';

test('singuplogin',async ({page})=>{

await page.goto('https://www.demoblaze.com/');

//sign up button
await page.click('#signin2');

//singup user name
await page.locator('#sign-username').fill('raj');

//singup password
await page.locator('#sign-password').fill('Test@123');

//click sign up button
await page.click('#signInModal > div > div > div.modal-footer > button.btn.btn-primary');


});