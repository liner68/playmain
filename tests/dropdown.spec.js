import {test, expect} from '@playwright/test';

test('dropdown',async ({page}, testInfo)=>{
 
    await page.goto('https://testautomationpractice.blogspot.com/');


   //await page.locator('#country').selectOption({label:'India'});// select option by label
   //await page.locator('#country').selectOption('India');// select option by value
   //await page.locator('#country').selectOption({value: 'uk'});//select option by value
   //await page.locator('#country').selectOption({index: 3});// select option by index

     //assertions
   //await expect(await page.locator('#country option')).toHaveCount(10);//count of options in dropdown

   //const options = await page.$$('#country option'); // get all options in dropdown count
   //console.log('Total options in dropdown: ' + options.length);

   const cont = await page.locator('#country').textContent(); 
   await expect(cont.includes('India')).toBeTruthy(); // verify that dropdown contains option India


     
});