import {test, expect} from '@playwright/test';

test('tables',async ({page})=>{   //test.skip will skip the test case and it will not execute

    await page.goto('https://testautomationpractice.blogspot.com/');

   const table=await page.locator('#productTable')

   //to get total rows in table

   const row=await table.locator('tbody tr')
    console.log(await row.count());
    await expect(row).toHaveCount(5);

    //to get total columns in table

    const column=await table.locator('thead tr th')
    console.log(await column.count());
    await expect(column).toHaveCount(4);

    //to select specifi product and click on check box

   /* const matchrow=await row.filter({has : page.locator('td'), hasText:'Smartwatch'});
  //  await page.waitForTimeout(50000);
    await matchrow.locator('input[type=checkbox]').check();*/
    await page.waitForTimeout(5000);

    //to select multiple option by using re-uable function
 
    await selectproduct(row,page,'Smartwatch');
    await selectproduct(row,page,'Laptop');
    await selectproduct(row,page,'Tablet');

});

async function selectproduct(row,page,name){
    const matchrow=row.filter({has : page.locator('td'), hasText:name});
  //  await page.waitForTimeout(50000);
    await matchrow.locator('input[type=checkbox]').check();
    //await page.waitForTimeout(5000);
}