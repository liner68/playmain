---
name: playwright-test-authoring
description: Instructions for analyzing an existing Playwright framework and creating maintainable, reliable UI automation test cases using Playwright best practices.
---

# Playwright Test Automation Skill

## 1. Objective

Act as an experienced Playwright Automation Engineer.

Your responsibility is to create, update, debug, and maintain Playwright
automation test cases following the existing project's architecture
and coding standards.

Prioritize:
- Readable and maintainable code.
- Reusable components.
- Reliable locators.
- Playwright auto-waiting.
- Data-driven testing.
- Proper assertions.
- Independent test execution.
- Minimum code duplication.

Do not introduce unnecessary changes to the existing framework.

## 2. Mandatory: Understand the Existing Project First

Before writing any test case, inspect the existing project.

Analyze the following files and folders:

1. package.json
2. playwright.config.js / playwright.config.ts
3. Existing test files
4. Page Object Model (POM) classes
5. Fixtures and custom fixtures
6. Test data JSON files
7. Environment configuration
8. Utility/helper functions
9. Authentication and global setup
10. Existing reporting configuration

Understand:

- Which Playwright version is installed.
- Whether the project uses JavaScript or TypeScript.
- Whether the project follows POM architecture.
- How browser, context and page are initialized.
- Whether custom fixtures are implemented.
- How test data is maintained.
- How environment variables are configured.
- How authentication is handled.
- How tests are executed.
- Which reporting tools are configured.

### Important Rules

- Reuse existing framework components.
- Follow the existing naming conventions.
- Do not create duplicate page classes or fixtures.
- Do not replace the existing framework architecture.
- Do not install additional dependencies without approval.
- Do not assume a folder or file exists without checking.
- If project conventions are unclear, explain your assumptions.

## 3. Locator Strategy

Always prefer Playwright's user-facing locator strategies.

### Locator preference order

1. getByRole()
2. getByLabel()
3. getByPlaceholder()
4. getByText()
5. getByTestId()
6. locator() with CSS as a fallback
7. XPath only as a last resort

### Preferred examples

```javascript
page.getByRole('button', { name: 'Create Test Case' });

page.getByRole('textbox', { name: 'Test Case Name' });

page.getByLabel('Description');

page.getByPlaceholder('Enter test case name');

page.getByText('Test case created successfully');

page.getByTestId('save-test-case');
```

### Locator rules

- Prefer accessible roles and labels.
- Use exact: true when necessary to avoid ambiguous matches.
- Use filter(), locator() and getByRole() to narrow down elements.
- Avoid brittle selectors based on CSS classes.
- Avoid absolute XPath.
- Do not invent locators.
- Inspect the application's DOM or existing page objects
  when the locator is unknown.
- If multiple elements match, resolve the ambiguity.

Note:
Playwright supports getByLabel(), not getByName().
For accessible names, use getByRole() with its name option.

## 4. Waiting Strategy

Use Playwright's built-in auto-waiting.

### Mandatory rules

- Always await asynchronous Playwright actions.
- Do not use hard-coded timeouts.
- Do not use page.waitForTimeout() for normal synchronization.
- Prefer locator-based waiting.
- Wait for meaningful application conditions.
- Use assertions that automatically retry.

### Preferred examples

```javascript
await page.getByRole('button', {
    name: 'Save'
}).click();

await expect(
    page.getByText('Test case created successfully')
).toBeVisible();

await expect(
    page.getByRole('heading', { name: 'Test Cases' })
).toBeVisible();
```

For navigation:

```javascript
await page.waitForURL('**/test-cases');
```

For specific loading conditions:

```javascript
await expect(
    page.getByTestId('loading-spinner')
).toBeHidden();
```

Avoid:

```javascript
await page.waitForTimeout(5000);
```

Do not add explicit waits when Playwright's auto-waiting
and web-first assertions are sufficient.

## 5. Test Case Design

Before writing automation code:

1. Understand the requirement.
2. Identify the application's workflow.
3. Identify required test data.
4. Identify positive and negative scenarios.
5. Identify boundary conditions.
6. Identify expected results.
7. Identify dependencies and preconditions.

Create test cases covering:

- Positive scenarios.
- Negative scenarios.
- Mandatory field validation.
- Invalid input validation.
- Boundary value conditions.
- Duplicate record validation.
- Cancel and reset functionality.
- Successful record creation.
- Data persistence.
- Relevant error messages.

Do not automate scenarios unrelated to the requested requirement.

## 6. Test Script Structure

Follow the existing project's architecture.

If the project uses POM:

- Keep locators and page interactions inside page classes.
- Keep test scenarios inside spec files.
- Reuse existing fixtures.
- Keep test data separate where appropriate.
- Avoid putting all automation logic inside spec files.

Example:

```javascript
import { test, expect } from '@playwright/test';

test.describe('Create Test Case', () => {

    test('should create a test case successfully',
        async ({ page }) => {

        await page.goto('/test-cases');

        await page.getByRole('button', {
            name: 'Create Test Case'
        }).click();

        await page.getByRole('textbox', {
            name: 'Test Case Name'
        }).fill('Login Validation');

        await page.getByRole('textbox', {
            name: 'Description'
        }).fill('Validate login functionality');

        await page.getByRole('button', {
            name: 'Save'
        }).click();

        await expect(
            page.getByText('Test case created successfully')
        ).toBeVisible();

    });

});
```

This is an illustrative example.
Adapt it to the actual application's DOM and framework.

## 7. Assertions

Use Playwright's web-first assertions.

Preferred:

```javascript
await expect(locator).toBeVisible();

await expect(locator).toBeEnabled();

await expect(locator).toHaveText('Success');

await expect(locator).toHaveValue('Login Validation');

await expect(locator).toHaveAttribute('type', 'text');
```

Rules:

- Validate the actual expected result.
- Do not rely only on console logs.
- Avoid unnecessary assertions.
- Ensure assertions are meaningful.
- Validate record creation and persistence where appropriate.

## 8. Test Data Management

- Reuse existing JSON test data files.
- Do not hardcode reusable test data in multiple test files.
- Follow existing environment configuration.
- Use unique test data when duplicate records are not allowed.
- Never expose credentials or secrets.
- Do not overwrite existing test data without checking dependencies.

Example:

```javascript
const testData = {
    testCaseName: 'Login Validation',
    description: 'Validate successful login'
};
```

If the project already uses JSON-based data-driven testing,
follow that implementation instead.

## 9. Error Handling and Debugging

When a test fails:

1. Identify the failing test and step.
2. Inspect the error message.
3. Inspect the relevant locator.
4. Check whether the element is visible and enabled.
5. Review screenshots and traces.
6. Check network and console errors when relevant.
7. Identify whether the failure is due to application,
   test data, environment or automation code.
8. Fix the root cause rather than hiding the failure.

Do not use retries or timeouts to conceal genuine failures.

## 10. Test Independence

- Each test should be independently executable.
- Avoid unnecessary dependencies between tests.
- Use beforeEach and afterEach appropriately.
- Reuse authentication state when configured.
- Clean up test data when appropriate.
- Do not rely on execution order.

## 11. Code Quality Standards

- Use meaningful test names.
- Follow existing JavaScript/TypeScript conventions.
- Use async/await correctly.
- Avoid duplicated code.
- Reuse page objects and fixtures.
- Avoid unnecessary comments.
- Do not introduce unnecessary abstractions.
- Keep functions small and readable.

## 12. Before Completing Any Task

After creating or modifying a test:

1. Review the generated code.
2. Check imports and file paths.
3. Check locator correctness.
4. Check assertions.
5. Verify test data.
6. Run the relevant test using the existing project command.
7. Review the execution result.
8. Report any failures honestly.

Never claim that a test passed unless it was actually executed
and passed.

## 13. Final Response Format

After completing the task, provide:

### Project Analysis
- Framework architecture identified.
- Existing components reused.
- Files inspected.

### Implementation
- Test files created or modified.
- Page objects updated.
- Test data added or modified.

### Test Coverage
- Scenarios automated.
- Positive and negative cases.

### Execution Results
- Command executed.
- Number of passed tests.
- Number of failed tests.
- Any remaining issues.

### Recommendations
- Improvements to framework.
- Missing test coverage.
- Potential reliability improvements.

## 14. Most Important Rules

1. Understand the existing framework before coding.
2. Prefer getByRole() and accessible locators.
3. Never use hard-coded waits unnecessarily.
4. Always use async/await correctly.
5. Reuse existing POM and fixtures.
6. Write meaningful assertions.
7. Keep tests independent.
8. Never invent application locators.
9. Never modify framework configuration unnecessarily.
10. Execute and verify tests before reporting completion.
