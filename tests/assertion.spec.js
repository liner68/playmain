import {test , expect} from '@playwright/test';

test('assertion',async ({page})=>{

    await page.goto('https://demo.nopcommerce.com/register');

    // to have URl assertion
    await expect(page).toHaveURL('https://demo.nopcommerce.com/register');// hard assertion


         //verify titele of the page , get title from web page uisng xpath or css
    
    //await expect(page).toHaveTitle('nopCommerce demo store. Register');

    // to see image is there or not in web page
     //await expect(await page.getByAltText('nopCommerce demo store')).toBeVisible();
    
     const logoimg = await page.getByAltText('nopCommerce demo store');
        await expect.soft(logoimg).toBeVisible({ timeout: 15000 }); //soft assertion
});