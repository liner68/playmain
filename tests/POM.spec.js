import {test, expect} from '@playwright/test';
import { LoginPage } from './pages/LoginPage';

test('POM Test',async ({page})=>{

    const loginPage = new LoginPage(page);

    await loginPage.gotologinpage();
    await loginPage.login('liner', 'ranjith@8');
    await page.waitForTimeout(5000);

});


