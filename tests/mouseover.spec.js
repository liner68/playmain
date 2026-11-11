import {test, expect} from '@playwright/test';

test('mouse',async ({page})=>{   //test.skip will skip the test case and it will not execute

    await page.goto('https://demo.opencart.com/');
     await page.waitForTimeout(5000);
    const desktop=await page.locator('//*[@id="narbar-menu"]/ul/li[1]/a')
    const mac=await page.locator('//*[@id="narbar-menu"]/ul/li[1]/div/div/ul/li[2]/a')
// mouse hover action
    await desktop.hover();
    await mac.hover();

    await page.waitForTimeout(5000);



});