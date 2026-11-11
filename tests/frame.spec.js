import {test, expect} from '@playwright/test';

test('frames',async ({page})=>{   //test.skip will skip the test case and it will not execute

    await page.goto('https://testautomationpractice.blogspot.com/');

    //to get total frames in page

    const allframes=await page.frames(); 
        console.log(allframes.length); 

});