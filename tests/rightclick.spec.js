import {test, expect} from '@playwright/test';

test('right',async ({page})=>{   //test.skip will skip the test case and it will not execute

    await page.goto('https://demo.opencart.com/');

    const desktop=await page.locator('//*[@id="narbar-menu"]/ul/li[1]/a')

    //right click
    await desktop.click({button:'right'});

    await page.waitForTimeout(5000);


});