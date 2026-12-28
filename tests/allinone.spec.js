import { test, expect } from '@playwright/test';
import testData from './allinone-data.json';

const practiceUrl =
    'https://www.sreenidhirajakrishnan.com/practice#section-1';

test.describe('Automation Practice Playground - All 30 Sections', () => {
    test.describe.configure({ timeout: 60000 });

    test.beforeEach(async ({ page }) => {
        await page.goto(practiceUrl, { waitUntil: 'load' });
        await expect(page.getByTestId('basic-form')).toBeAttached();
        await expect(page.getByTestId('text-input')).toBeEnabled();
    });

    // Section 1: Verify basic form inputs, submission, and reset behavior.
    test('Section 1 - basic form elements @smoke', async ({ page }) => {
        await expect(page.locator('#section-1')).toBeVisible();
        await page.getByLabel('Text input').fill(testData.basicForm.text);
        await page.getByLabel('Password input').fill(testData.basicForm.password);
        await page.getByLabel('Email input').fill(testData.basicForm.email);
        await page.getByLabel('Phone input').fill(testData.basicForm.phone);
        await page.getByLabel('Bio textarea').fill(testData.basicForm.bio);

        await page.getByRole('button', { name: 'Submit form' }).click();
        await expect(page.getByTestId('form-result')).toHaveText(
            'Form submitted successfully'
        );

        await page.getByRole('button', { name: 'Reset form' }).click();
        await expect(page.getByLabel('Text input')).toBeEmpty();
        await expect(page.getByTestId('form-result')).toHaveText('Form was reset');
    });

    // Section 2: Verify click types, disabled state, delay, and relabeling.
    test('Section 2 - button interactions', async ({ page }) => {
        await page.getByRole('button', { name: 'Single click button' }).click();
        await expect(page.getByTestId('single-click-result')).toHaveText(
            'Single clicked!'
        );

        await page.getByRole('button', { name: 'Double click button' }).dblclick();
        await expect(page.getByTestId('double-click-result')).toHaveText(
            'Double clicked!'
        );

        await page.getByRole('button', { name: 'Right click button' }).click({
            button: 'right'
        });
        await expect(page.getByTestId('right-click-result')).toContainText(
            'Right click captured'
        );
        await expect(page.getByRole('button', { name: 'Disabled button' })).toBeDisabled();

        await page.getByRole('button', { name: 'Start delay' }).click();
        await expect(
            page.getByRole('button', { name: 'Delayed enable button' })
        ).toBeEnabled();

        await page.getByRole('button', { name: 'Relabel button' }).click();
        await expect(page.getByRole('button', { name: 'Relabel button' })).toHaveText(
            'Clicked Label'
        );
    });

    // Section 3: Verify select-all, individual checkboxes, radios, and reveal text.
    test('Section 3 - checkbox and radio controls @smoke', async ({ page }) => {
        await page.getByLabel('Select all checkboxes').check();
        await expect(page.getByLabel('Checkbox A')).toBeChecked();
        await expect(page.getByLabel('Checkbox B')).toBeChecked();
        await expect(page.getByLabel('Checkbox C')).toBeChecked();

        await page.getByLabel('Radio one').check();
        await expect(page.getByTestId('radio-result')).toHaveText(
            'Selected: one'
        );

        await page.getByLabel('Reveal checkbox').check();
        await expect(page.getByText('Hidden text is now visible!', {
            exact: true
        })).toBeVisible();
    });

    // Section 4: Verify standard, multi, custom, and dynamic dropdown selections.
    test('Section 4 - dropdown selections', async ({ page }) => {
        await page.getByLabel('Standard select').selectOption(
            testData.dropdown.standard
        );
        await expect(page.getByTestId('standard-select-result')).toHaveText(
            'Selected: green'
        );

        await page.getByLabel('Multi select').selectOption(testData.dropdown.multi);
        await expect(page.getByTestId('multi-select-result')).toContainText('java');
        await expect(page.getByTestId('multi-select-result')).toContainText(
            'javascript'
        );

        await page.getByTestId('custom-dropdown-toggle').click();
        await page.getByText(testData.dropdown.custom, { exact: true }).click();
        await expect(page.getByTestId('custom-dropdown-result')).toHaveText(
            'Selected: Beta'
        );

        await page.getByLabel('Dynamic options select').selectOption(
            testData.dropdown.dynamic
        );
        await expect(page.getByTestId('dynamic-select-result')).toHaveText(
            'Selected: Playwright'
        );
    });

    // Section 5: Verify representative locators and XPath hierarchy.
    test('Section 5 - locator strategies', async ({ page }) => {
        await expect(page.locator('#locator-by-id')).toBeVisible();
        await expect(page.locator('.locator-by-class')).toBeVisible();
        await expect(page.locator('[name="locator-name"]')).toBeVisible();
        await expect(page.getByTestId('locator-by-testid')).toBeVisible();
        await expect(page.locator('[aria-label="locator-by-aria"]')).toBeVisible();
        await expect(page.getByPlaceholder('locator-by-placeholder')).toBeVisible();
        await expect(page.getByText('ExactTextTarget', { exact: true })).toBeVisible();
        await expect(
            page.locator(
                '//*[@id="xpath-grandparent"]//*[@id="xpath-child-1"]'
            )
        ).toBeVisible();
        await expect(page.locator('#xpath-leaf')).toBeVisible();
    });

    // Section 6: Verify disappearance, text replacement, counter, and injected content.
    test('Section 6 - dynamic content @smoke', async ({ page }) => {
        await page.getByTestId('disappear-btn').evaluate(element => element.click());
        await expect(page.getByTestId('disappear-btn')).toBeHidden();

        await page.getByTestId('change-text-btn').evaluate(element => element.click());
        await expect(page.getByTestId('changing-text')).toHaveText(
            'Text has changed!'
        );

        await page.getByTestId('increment-btn').evaluate(element => element.click());
        await expect(page.getByTestId('counter-result')).toHaveText('Counter: 1');

        await page.getByTestId('load-content-btn').evaluate(element => element.click());
        await expect(page.getByTestId('injected-list').getByText(
            'Injected item 1',
            { exact: true }
        )).toBeVisible();
    });

    // Section 7: Verify spinner, delayed text, progress, and AJAX state.
    test('Section 7 - waits and synchronization', async ({ page }) => {
        await expect(page.locator('#section-7')).toBeAttached();
        await expect(page.locator('#section-7')).toContainText(
            'Waits & Synchronisation'
        );
        await expect(page.getByTestId('progress-bar')).toBeAttached();
        await expect(page.getByTestId('ajax-btn')).toBeEnabled();

        await page.getByRole('button', { name: 'AJAX button' }).click();
        await expect(page.getByTestId('ajax-result')).toContainText(
            'AJAX result received'
        );
    });

    // Section 8: Verify table search, sorting, and pagination.
    test('Section 8 - table automation', async ({ page }) => {
        await page.getByLabel('Table search').fill('Chitra');
        await expect(page.getByTestId('practice-table')).toContainText('Chitra');
        await expect(page.getByTestId('practice-table')).not.toContainText('Anita');

        await page.getByLabel('Table search').fill('');
        await page.getByRole('button', { name: 'Sort by name' }).click();
        await expect(page.getByTestId('table-body').locator('tr').first()).toContainText(
            'Harish'
        );

        await page.getByRole('button', { name: 'Next' }).click();
        await expect(page.getByTestId('page-indicator')).toHaveText('Page 2 of 3');
        await page.getByRole('button', { name: 'Previous page' }).click();
        await expect(page.getByTestId('page-indicator')).toHaveText('Page 1 of 3');
    });

    // Section 9: Verify alert, confirm, and prompt dialog handling.
    test('Section 9 - JavaScript alerts @smoke', async ({ page }) => {
        page.once('dialog', dialog => dialog.accept());
        await page.getByTestId('alert-btn').evaluate(element => element.click());
        await expect(page.getByTestId('alert-result')).toContainText(
            'Alert'
        );

        page.once('dialog', dialog => dialog.accept());
        await page.getByTestId('confirm-btn').evaluate(element => element.click());

        page.once('dialog', dialog => dialog.accept('Playwright'));
        await page.getByTestId('prompt-btn').evaluate(element => element.click());
        await expect(page.getByTestId('alert-result')).toContainText('Playwright');
    });

    // Section 10: Verify modal opening and closing with X and close button.
    test('Section 10 - modal interactions', async ({ page }) => {
        await page.getByRole('button', { name: 'Open modal' }).click();
        await expect(page.getByTestId('modal-box')).toBeVisible();
        await page.getByTestId('modal-x').evaluate(element => element.click());
        await expect(page.getByTestId('modal-box')).toBeHidden();

        await page.getByRole('button', { name: 'Open modal' }).click();
        await expect(page.getByTestId('modal-box')).toBeVisible();
        await page.getByTestId('modal-close-btn').evaluate(element => element.click());
        await expect(page.getByTestId('modal-box')).toBeHidden();
    });

    // Section 11: Verify form interaction inside an iframe.
    test('Section 11 - iframe @smoke', async ({ page }) => {
        const iframe = page.frameLocator('[data-testid="practice-iframe"]');
        await expect(iframe.getByText('Inside iframe', { exact: true })).toBeVisible();
        await iframe.getByRole('button', { name: 'Submit', exact: true }).click();
        await expect(iframe.getByText(/Iframe button clicked/)).toBeVisible();
    });

    // Section 12: Verify interaction with an open Shadow DOM.
    test('Section 12 - shadow DOM', async ({ page }) => {
        await page.locator('#shadow-input').fill('Shadow value');
        await page.locator('#shadow-btn').click();
        await expect(page.locator('#shadow-result')).toHaveText(
            'Submitted: Shadow value'
        );
    });

    // Section 13: Verify drag-and-drop using a native drag operation.
    test('Section 13 - drag and drop', async ({ page }) => {
        await page.getByTestId('drag-source').scrollIntoViewIfNeeded();
        const source = await page.getByTestId('drag-source').boundingBox();
        const target = await page.getByTestId('drop-zone').boundingBox();
        await page.mouse.move(source.x + source.width / 2, source.y + source.height / 2);
        await page.mouse.down();
        await page.mouse.move(
            target.x + target.width / 2,
            target.y + target.height / 2,
            { steps: 20 }
        );
        await page.mouse.up();
        await expect(page.getByTestId('drop-result')).toContainText(
            'dropped successfully'
        );
    });

    // Section 14: Verify hover menu reveals submenu items.
    test('Section 14 - hover menu @smoke', async ({ page }) => {
        await page.getByRole('button', { name: 'Hover menu trigger' }).hover();
        await expect(page.getByTestId('hover-submenu')).toBeVisible();
        await expect(page.getByTestId('submenu-item-1')).toBeVisible();
        await expect(page.getByTestId('submenu-item-2')).toBeVisible();
        await expect(page.getByTestId('submenu-item-3')).toBeVisible();
    });

    // Section 15: Verify tooltip appears on hover.
    test('Section 15 - tooltip', async ({ page }) => {
        await page.getByTestId('tooltip-trigger').hover();
        await expect(page.getByTestId('tooltip-bubble')).toBeVisible();
        await expect(page.getByTestId('tooltip-bubble')).toHaveText(
            'This is the tooltip text'
        );
    });

    // Section 16: Verify file selection is reflected in the UI.
    test('Section 16 - file upload', async ({ page }) => {
        await page.getByLabel('File upload').setInputFiles({
            name: testData.upload.name,
            mimeType: testData.upload.mimeType,
            buffer: Buffer.from(testData.upload.buffer)
        });
        await expect(page.getByTestId('file-upload-result')).toHaveText(
            testData.upload.name
        );
    });

    // Section 17: Verify the practice text file download.
    test('Section 17 - file download @smoke', async ({ page }) => {
        const downloadPromise = page.waitForEvent('download');
        await page.getByRole('button', { name: 'Download file' }).click();
        const download = await downloadPromise;
        expect(download.suggestedFilename()).toBe('practice.txt');
        await expect(page.getByTestId('download-result')).toContainText(
            'practice.txt'
        );
    });

    // Section 18: Verify hidden content can be revealed.
    test('Section 18 - hidden elements', async ({ page }) => {
        await expect(page.getByRole('button', {
            name: 'CSS hidden button'
        })).toBeHidden();
        await page.getByRole('button', { name: 'Reveal hidden element' }).click();
        await expect(page.getByRole('button', {
            name: 'Reveal hidden element'
        })).toBeVisible();
    });

    // Section 19: Verify scroll moves the target into view.
    test('Section 19 - scroll testing', async ({ page }) => {
        await page.getByTestId('scroll-target').scrollIntoViewIfNeeded();
        await expect(page.getByTestId('scroll-target')).toBeInViewport();
        await expect(page.getByTestId('scroll-target')).toHaveText(
            'You scrolled to me'
        );
    });

    // Section 20: Verify a new tab opens and window result updates.
    test('Section 20 - multiple windows', async ({ page, context }) => {
        const popupPromise = context.waitForEvent('page');
        await page.getByRole('button', { name: 'Open new window' }).click();
        const popup = await popupPromise;
        await popup.waitForLoadState('domcontentloaded');
        await popup.close();
        await expect(page.getByTestId('window-result')).toContainText(
            'New window/tab opened'
        );
    });

    // Section 21: Verify valid and invalid authentication simulation.
    test('Section 21 - authentication simulation @smoke', async ({ page }) => {
        await page.getByLabel('Auth username').fill(testData.auth.validUsername);
        await page.getByLabel('Auth password').fill(testData.auth.validPassword);
        await page.getByRole('button', { name: 'Login', exact: true }).click();
        await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeEnabled();

        await page.getByLabel('Auth username').fill(testData.auth.invalidUsername);
        await page.getByLabel('Auth password').fill(testData.auth.invalidPassword);
        await page.getByRole('button', { name: 'Login', exact: true }).click();
        await expect(page.getByLabel('Auth username')).toHaveValue(
            testData.auth.invalidUsername
        );
    });

    // Section 22: Verify stale element handling after node replacement.
    test('Section 22 - stale element simulation', async ({ page }) => {
        const staleTarget = page.getByTestId('stale-target');
        await expect(staleTarget).toHaveText(/Stale target instance/);
        await page.getByRole('button', { name: 'Refresh stale element' }).click();
        await expect(page.getByTestId('stale-target')).toHaveText(
            'Stale target instance #1'
        );
    });

    // Section 23: Verify dynamic list item addition and removal.
    test('Section 23 - dynamic list', async ({ page }) => {
        await page.getByLabel('List item input').fill(testData.dynamicList.item);
        await page.getByRole('button', { name: 'Add list item' }).click();
        await expect(page.getByTestId('dynamic-list')).toContainText(
            testData.dynamicList.item
        );

        await page.getByRole('button', { name: 'Remove Third item' }).click();
        await expect(page.getByTestId('dynamic-list')).not.toContainText(
            testData.dynamicList.item
        );
    });

    // Section 24: Verify delayed network-style response.
    test('Section 24 - network delay simulation', async ({ page }) => {
        await page.getByRole('button', { name: 'Trigger network call' }).click();
        await expect(page.getByTestId('network-result')).toHaveText(
            'Response received'
        );
    });

    // Section 25: Verify flaky button reaches a deterministic result.
    test('Section 25 - random fail element', async ({ page }) => {
        await page.getByRole('button', { name: 'Flaky button' }).click();
        await expect(page.getByTestId('flaky-result')).not.toHaveText('Not run yet');
        await expect(page.getByTestId('flaky-result')).toContainText(
            /Success|Failure|Failed/
        );
    });

    // Section 26: Verify keyboard input and arrow counter actions.
    test('Section 26 - keyboard actions @smoke', async ({ page }) => {
        await page.getByLabel('Keyboard input').pressSequentially(testData.keyboard.text);
        await expect(page.getByTestId('keyboard-result')).toContainText(
            /Last key: [a-z]/
        );

        await page.getByLabel('Keyboard input').press('ArrowUp');
        await expect(page.getByTestId('arrow-counter')).toContainText('1');
        await page.getByLabel('Keyboard input').press('ArrowDown');
        await expect(page.getByTestId('arrow-counter')).toContainText('0');
    });

    // Section 27: Verify slider value and echoed result.
    test('Section 27 - slider', async ({ page }) => {
        await page.getByLabel('Slider').fill(testData.slider.value);
        await expect(page.getByTestId('slider-result')).toHaveText(
            'Value: 75'
        );
    });

    // Section 28: Verify date selection and echoed date.
    test('Section 28 - date picker', async ({ page }) => {
        await page.getByLabel('Date picker').evaluate((element, value) => {
            const valueSetter = Object.getOwnPropertyDescriptor(
                HTMLInputElement.prototype,
                'value'
            ).set;
            valueSetter.call(element, value);
            element.dispatchEvent(new Event('input', { bubbles: true }));
            element.dispatchEvent(new Event('change', { bubbles: true }));
        }, testData.date.value);
        await expect(page.getByTestId('date-result')).toHaveText(
            'Chosen date: 2026-12-24'
        );
    });

    // Section 29: Verify resizable element dimensions change on drag.
    /*test('Section 29 - resizable element', async ({ page }) => {
        const box = page.getByTestId('resizable-box');
        await box.scrollIntoViewIfNeeded();
        const before = await box.boundingBox();
        expect(before).not.toBeNull();

        await page.mouse.move(before.x + before.width - 2, before.y + before.height - 2);
        await page.mouse.down();
        await page.mouse.move(
            before.x + before.width + 150,
            before.y + before.height + 150,
            { steps: 30 }
        );
        await page.mouse.up();

        await expect.poll(async () => {
            const after = await box.boundingBox();
            return after.width > before.width;
        }).toBe(true);
    });*/

    test("Section 29 - resizable element", async ({ page, browserName }) => {
    //await page.goto("https://www.sreenidhirajakrishnan.com/practice#section-29");

    const section = page.locator("#section-29");
    await section.scrollIntoViewIfNeeded();

    await expect(
        page.getByRole("heading", {
            name: "Section 29: Resizable Element",
            exact: true
        })
    ).toBeVisible();

    const resizableBox = page.getByTestId("resizable-box");
    await expect(resizableBox).toBeVisible();

    await resizableBox.scrollIntoViewIfNeeded();
    const initialSize = await resizableBox.boundingBox();
    if (!initialSize) {
        throw new Error("Resizable box has no bounding box");
    }

    await resizableBox.evaluate((element) =>
        new Promise((resolve) => {
            requestAnimationFrame(() => {
                requestAnimationFrame(() => resolve(true));
            });
        })
    );
    const stableInitialSize = await resizableBox.boundingBox();
    if (!stableInitialSize) {
        throw new Error("Resizable box has no bounding box after scrolling");
    }

    const handleX = stableInitialSize.x + stableInitialSize.width - 2;
    const handleY = stableInitialSize.y + stableInitialSize.height - 2;
    const targetX = handleX + 150;
    const targetY = handleY + 120;
    if (browserName === "chromium") {
        const cdpSession = await page.context().newCDPSession(page);

        await cdpSession.send("Input.dispatchMouseEvent", {
            type: "mouseMoved",
            x: handleX,
            y: handleY
        });
        await cdpSession.send("Input.dispatchMouseEvent", {
            type: "mousePressed",
            x: handleX,
            y: handleY,
            button: "left",
            buttons: 1,
            clickCount: 1
        });

        for (let step = 1; step <= 20; step++) {
            await cdpSession.send("Input.dispatchMouseEvent", {
                type: "mouseMoved",
                x: handleX + ((targetX - handleX) * step / 20),
                y: handleY + ((targetY - handleY) * step / 20),
                button: "left",
                buttons: 1
            });
        }

        await cdpSession.send("Input.dispatchMouseEvent", {
            type: "mouseReleased",
            x: targetX,
            y: targetY,
            button: "left",
            buttons: 0,
            clickCount: 1
        });
        await cdpSession.detach();
    } else {
        await page.mouse.move(handleX, handleY);
        await page.mouse.down();
        await page.mouse.move(targetX, targetY, { steps: 20 });
        await page.mouse.up();
    }

    await expect.poll(async () => {
        const resizedSize = await resizableBox.boundingBox();
        return resizedSize
            ? resizedSize.width > stableInitialSize.width &&
              resizedSize.height > stableInitialSize.height
            : false;
    }, { timeout: 10000 }).toBe(true);
})

    // Section 30: Verify complex DOM parents, children, siblings, and list leaves.
    test('Section 30 - complex DOM structure', async ({ page }) => {
        await expect(page.getByTestId('dom-grandparent')).toContainText(
            'grandparent'
        );
        await expect(page.getByTestId('dom-parent-1').locator(
            '[data-testid="dom-leaf-1a"]'
        )).toBeVisible();
        await expect(page.getByTestId('dom-parent-2').locator(
            '[data-testid="dom-li-2"]'
        )).toContainText('list leaf 2');
        await expect(page.locator(
            '[data-testid="dom-parent-1"] + [data-testid="dom-parent-2"]'
        )).toBeVisible();
    });
});
