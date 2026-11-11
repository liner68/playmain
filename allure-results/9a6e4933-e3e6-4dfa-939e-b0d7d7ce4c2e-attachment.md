# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Productpage.spec.js >> add to cart from recommended items
- Location: tests\Productpage.spec.js:307:5

# Error details

```
Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://automationexercise.com/login
Call log:
  - navigating to "https://automationexercise.com/login", waiting until "load"

```

# Test source

```ts
  1  | export class logincloth {
  2  |     constructor(page) {
  3  |         this.page = page;
  4  |         this.email = page.locator('//*[@id="form"]/div/div/div[1]/div/form/input[2]');
  5  |         this.password = page.locator('//*[@id="form"]/div/div/div[1]/div/form/input[3]');
  6  |         this.loginButton = page.locator('//*[@id="form"]/div/div/div[1]/div/form/button');
  7  |     }
  8  | 
  9  |     async gotologinpage() {
> 10 |         await this.page.goto('https://automationexercise.com/login');
     |                         ^ Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://automationexercise.com/login
  11 |     }
  12 | 
  13 |     async login(email, password) {
  14 |         await this.email.fill(email);
  15 |         await this.password.fill(password);
  16 |         await this.loginButton.click();
  17 |     }
  18 | }
  19 | 
```