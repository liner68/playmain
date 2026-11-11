import {test, expect} from '@playwright/test';

test('pg screenshot',async ({page})=>{

await page.goto('https://www.opencart.com/index.php?route=common/home');
await page.screenshot({ path: 'tests/screenshot/'+Date.now()+'.testing.png'})

})

test('full page screenshot',async ({page})=>{

await page.goto('https://www.opencart.com/index.php?route=common/home');
await page.screenshot({ path: 'tests/screenshot/'+Date.now()+'full.png', fullPage:true})

})

test('element screenshot',async ({page})=>{

await page.goto('https://www.opencart.com/index.php?route=common/home');
await page.locator('//*[@id="feature"]/div[2]/div[1]').screenshot({ path: 'tests/screenshot/'+Date.now()+'element.png'})

})