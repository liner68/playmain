import {test, expect, chromium} from '@playwright/test';
import { log } from 'node:console';

test('pages',async ({})=>{
    
    const browser = await chromium.launch();
    const context = await browser.newContext();

    const page1 = await context.newPage();
    const page2 = await context.newPage();

    //const pagess =context.pages()
    //console.log(pagess.length); //2

    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page1.locator('head > title')).toHaveText('OrangeHRM');

    await page2.goto('https://www.google.com/');
    await expect(page2.locator('head > title')).toHaveText('Google');
});

test('pages multiple',async ({})=>{
    
    const browser = await chromium.launch();
    const context = await browser.newContext();

    const page1 = await context.newPage();
    //const page2 = await context.newPage();


    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page1.locator('head > title')).toHaveText('OrangeHRM');

    // open new page using link
    const pagepromise = context.waitForEvent('page'); // wait for new page event
    await page1.locator('a[href="https://www.google.com/"]').click(); // click link that opens new page

    const newpage = await pagepromise; // get the new page object
    await expect(newpage).toHaveTitle('OrangeHRM: All in One HR Software for Businesses | OrangeHRM')

    await page1.waitForTimeout(5000);

    await browser.close();
});