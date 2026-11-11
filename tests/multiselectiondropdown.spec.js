import {test, expect} from '@playwright/test';

test('singuplogin',async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    //select multiple option from multi select dropdown
    await page.waitForTimeout(5000);
    //await page.selectOption('#post-body-1307673142697428135 > div:nth-child(13) > label', ['Red','Blue','Green']);

    //1 check how many options rae there in drop down, we need to add options
   //await expect(page.locator('#post-body-1307673142697428135 > div:nth-child(13) > label options')).toHaveCount(7);

   //2 usig js array $$
   const options = await page.$$('#colors option'); //here u need to select options and take that css or xpath not options heading
   await expect(options.length).toBe(7);

   //3 check red/blue is present in drop down

   const content=await page.locator('#colors').textContent()
   await expect(content.includes('Red')).toBeTruthy();

    await page.waitForTimeout(5000);

});