import {test,expect} from '@playwright/test';

test('test01',async ({page})=>{
await page.goto('https://www.demoblaze.com/');
await expect(page).toHaveTitle('STORE');
})

test('test02',async ({page})=>{
await page.goto('https://www.opencart.com/index.php?route=common/home');
await expect(page).toHaveTitle('OpenCart - Open Source Shopping Cart Solution');
})