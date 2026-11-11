import {test,expect} from '@playwright/test';

test('builtin',async ({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
         
    //to use expect assertion 1 method
    const logo =await page.getByAltText('company-branding')
    await expect(logo).toBeVisible();

    //to use expect assertion 2nd method
    await expect(await page.getByText('Username')).toBeVisible();

    //in UI if name keeps on changinh use below method to fetch that present name
    const name = await page.locator('.orangehrm-login-title').textContent();
    await expect(name).toBeVisible();
});