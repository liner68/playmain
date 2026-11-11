import {test, expect} from '@playwright/test';

test.skip('alert',async ({page})=>{   //test.skip will skip the test case and it will not execute

    await page.goto('https://testautomationpractice.blogspot.com/');

    // wait until the alert button is available instead of sleeping
    await page.waitForSelector('#alertBtn', { state: 'visible' });
    // enable alert and handle it //
    page.on('dialog', async dialog => {
        expect(dialog.type()).toContain('alert');
        expect(dialog.message()).toContain('I am an alert box!');
        await dialog.accept();// will click on ok button
    });

    await page.click('//*[@id="alertBtn"]');
    // ensure dialog handler ran; optionally assert page state if needed
    await page.waitForTimeout(500); // short pause to allow dialog handling
});

test('confirmation ok and cancel button',async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    // wait until the alert button is available instead of sleeping
    await page.waitForSelector('#confirmBtn', { state: 'visible' });
    // enable alert and handle it //
    page.on('dialog', async dialog => {
        expect(dialog.type()).toContain('confirm');
        expect(dialog.message()).toContain('Press a button!');
        //await dialog.accept();// will click on ok button
        await dialog.dismiss(); // will click on cancel button
    });

    await page.click('//*[@id="confirmBtn"]');
    await expect(page.locator('//*[@id="demo"]')).toHaveText('You pressed Cancel!');
    // ensure dialog handler ran; optionally assert page state if needed
    await page.waitForTimeout(500); // short pause to allow dialog handling
});

test('prompt',async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    // wait until the alert button is available instead of sleeping
    await page.waitForSelector('#promptBtn', { state: 'visible' });
    // enable alert and handle it //
    page.on('dialog', async dialog => {
        expect(dialog.type()).toContain('prompt');
        expect(dialog.message()).toContain('Please enter your name:');
        //await dialog.accept();// will click on ok button
        await dialog.dismiss(); // will click on cancel button
    });

    await page.click('//*[@id="promptBtn"]');
    await expect(page.locator('//*[@id="demo"]')).toHaveText('You pressed Cancel!');
    // ensure dialog handler ran; optionally assert page state if needed
    await page.waitForTimeout(500); // short pause to allow dialog handling
});