import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.google.com/sorry/index?continue=https://www.google.com/search%3Fq%3D%2527https%253A%252F%252Fwww.demoblaze.com%252F%26oq%3D%2527https%253A%252F%252Fwww.demoblaze.com%252F%26gs_lcrp%3DEgZjaHJvbWUyBggAEEUYOdIBCDExNTRqMGoyqAIAsAIB%26sourceid%3Dchrome%26ie%3DUTF-8%26sei%3DQwj_aeWQNemqp84Pot6EIQ&q=EgRqM8T2GMSQ_M8GIjAJsd8TUvhAcrnK2gC-lLKLV5dLa6GyKKyZVKjzCADqu-LRWJ2-cjVtgWt0T1Mgz2UyAVJaAUM');
  await page.goto('https://www.google.com/search?q=%27https%3A%2F%2Fwww.demoblaze.com%2F&oq=%27https%3A%2F%2Fwww.demoblaze.com%2F&gs_lcrp=EgZjaHJvbWUyBggAEEUYOdIBCDExNTRqMGoyqAIAsAIB&sourceid=chrome&ie=UTF-8&sei=dwj_aaa3GduRnesP6Le1-Qk');
  await page.getByRole('link', { name: 'Demo Blaze Demo Blaze https' }).click();
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').click();
  await page.locator('#loginusername').fill('liner');
  await page.locator('#loginpassword').click();
  await page.locator('#loginpassword').fill('Test@123');
  await page.locator('#loginpassword').press('Enter');
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.getByRole('link', { name: 'Log out' }).click();
});