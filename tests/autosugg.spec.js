import {test, expect} from '@playwright/test';

test('singuplogin',async ({page})=>{

    await page.goto('https://www.redbus.in/?gad_source=1&gad_campaignid=22479772058&gclid=CjwKCAjwq6DQBhBVEiwA4ZD5XEqzunkKymH_F-wzq0v0KU__aG6nGsK2gUO-rvMo8VU2yakCZPPgWRoCQqsQAvD_BwE');

      
    await page.locator('#root > main > div > div > div:nth-child(2) > search > div > div > div.mainContent___3ff57f > div.inputsWrapper___028937 > div.inputAndSwapWrapper___0efe74 > div > div > div > div > label > div > input').fill('Delhi');


});