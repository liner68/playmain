# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Productpage.spec.js >> add to cart from recommended items
- Location: tests\Productpage.spec.js:307:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('.item.active > div:nth-child(2) > .product-image-wrapper > .single-products > .productinfo > .btn')
    - locator resolved to <a data-product-id="5" class="btn btn-default add-to-cart">…</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not stable
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not stable
    - retrying click action
      - waiting 100ms
    - waiting for element to be visible, enabled and stable
    - element is not stable
  - retrying click action
    - waiting 500ms
    - waiting for element to be visible, enabled and stable
    - element is not visible
  - retrying click action
    - waiting 500ms

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e5]:
      - link "Website for automation practice" [ref=e8] [cursor=pointer]:
        - /url: /
        - img "Website for automation practice" [ref=e9]
      - list [ref=e12]:
        - listitem [ref=e13]:
          - link " Home" [ref=e14] [cursor=pointer]:
            - /url: /
            - generic [ref=e15]: 
            - text: Home
        - listitem [ref=e16]:
          - link " Products" [ref=e17] [cursor=pointer]:
            - /url: /products
            - generic [ref=e18]: 
            - text: Products
        - listitem [ref=e19]:
          - link " Cart" [ref=e20] [cursor=pointer]:
            - /url: /view_cart
            - generic [ref=e21]: 
            - text: Cart
        - listitem [ref=e22]:
          - link " Signup / Login" [ref=e23] [cursor=pointer]:
            - /url: /login
            - generic [ref=e24]: 
            - text: Signup / Login
        - listitem [ref=e25]:
          - link " Test Cases" [ref=e26] [cursor=pointer]:
            - /url: /test_cases
            - generic [ref=e27]: 
            - text: Test Cases
        - listitem [ref=e28]:
          - link " API Testing" [ref=e29] [cursor=pointer]:
            - /url: /api_list
            - generic [ref=e30]: 
            - text: API Testing
        - listitem [ref=e31]:
          - link " Video Tutorials" [ref=e32] [cursor=pointer]:
            - /url: https://www.youtube.com/c/AutomationExercise
            - generic [ref=e33]: 
            - text: Video Tutorials
        - listitem [ref=e34]:
          - link " Contact us" [ref=e35] [cursor=pointer]:
            - /url: /contact_us
            - generic [ref=e36]: 
            - text: Contact us
  - generic [ref=e39]:
    - generic [ref=e41]:
      - heading "Login to your account" [level=2] [ref=e42]
      - generic [ref=e43]:
        - textbox "Email Address" [active] [ref=e44]: babu098@gmail.com
        - textbox "Password" [ref=e45]
        - button "Login" [ref=e46] [cursor=pointer]
    - heading "OR" [level=2] [ref=e48]
    - generic [ref=e50]:
      - heading "New User Signup!" [level=2] [ref=e51]
      - generic [ref=e52]:
        - textbox "Name" [ref=e53]
        - textbox "Email Address" [ref=e54]
        - button "Signup" [ref=e55] [cursor=pointer]
  - contentinfo [ref=e56]:
    - generic [ref=e61]:
      - heading "Subscription" [level=2] [ref=e62]
      - generic [ref=e63]:
        - textbox "Your email address" [ref=e64]
        - button "" [ref=e65] [cursor=pointer]:
          - generic [ref=e66]: 
        - paragraph [ref=e67]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e71]: Copyright © 2021 All rights reserved
  - text: 
  - insertion [ref=e73]:
    - generic [ref=e76]:
      - heading "These are topics related to the article that might interest you" [level=2] [ref=e78]: Discover more
      - link "Login security solutions" [ref=e79] [cursor=pointer]:
        - generic "Login security solutions" [ref=e80]
        - img [ref=e82]
      - link "Automation practice website" [ref=e84] [cursor=pointer]:
        - generic "Automation practice website" [ref=e85]
        - img [ref=e87]
      - link "Software" [ref=e89] [cursor=pointer]:
        - generic "Software" [ref=e90]
        - img [ref=e92]
```

# Test source

```ts
  216 |   await expect(page.locator("//a[normalize-space()='Jeans']")).toHaveText('Jeans')
  217 | 
  218 | 
  219 | })
  220 | test('view and cart brand products', async({page})=>{
  221 | 
  222 |   const loginPage = new logincloth(page);
  223 |   await loginPage.gotologinpage();
  224 |   await loginPage.login('babu098@gmail.com', 'babu@123');
  225 |   //product list based on brand — extract and clean brand names
  226 |   const brandItems = page.locator("//ul[@class='nav nav-pills nav-stacked']/li");
  227 |   const texts = await brandItems.allTextContents();
  228 |   const brands = texts.map(t => t.replace(/^\s*\(?\d+\)?\s*/,'').trim()).filter(Boolean); //will get only brand names
  229 |   console.log('brands', brands);
  230 |   //count of brands
  231 |   const brandHandles = await page.$$("xpath=//ul[@class='nav nav-pills nav-stacked']/li");
  232 |   const count = brandHandles.length;
  233 |   await expect(count).toBe(8);
  234 |   console.log("count of brands",count)
  235 |   //click on polo
  236 |   await page.locator("//a[@href='/brand_products/Polo']").click()
  237 |   //click on madme
  238 |   await page.locator("//a[@href='/brand_products/Madame']").click()
  239 |   //return home
  240 |   await page.locator("//a[normalize-space()='Home']").click()
  241 | })
  242 | test('search and verify cart after login', async({page})=>{
  243 |   const loginPage = new logincloth(page);
  244 |   await loginPage.gotologinpage();
  245 |   //product page
  246 |   await page.locator("//a[@href='/products']").click()
  247 |   //search box
  248 |   await page.fill("//input[@id='search_product']",'dress')
  249 |   //search button
  250 |   await page.locator("//button[@id='submit_search']").click()
  251 |   //img3
  252 |   const img3 = page.locator('//div[3]//div[1]//div[1]//div[1]//img[1]');
  253 |   await img3.hover();
  254 |   const addBtn3 = img3.locator('xpath=./ancestor::div[1]//a[contains(@class,"add-to-cart") or normalize-space()="Add to cart"]').first();
  255 |   await expect(addBtn3).toBeVisible({ timeout: 5000 });
  256 |   await addBtn3.click({ force: true });
  257 |   //continue button
  258 |   await expect(page.locator("//button[normalize-space()='Continue Shopping']")).toBeVisible();
  259 |   await page.locator("//button[normalize-space()='Continue Shopping']").click();
  260 |   //img4
  261 |   const img4 = page.locator('xpath=/html/body/section[2]/div/div/div[2]/div/div[4]/div/div[1]/div[1]/img');
  262 |   await img4.hover();
  263 |   const addBtn4 = img4.locator('xpath=./ancestor::div[1]//a[contains(@class,"add-to-cart")]').first();
  264 |   await expect(addBtn4).toBeVisible({ timeout: 5000 });
  265 |   await addBtn4.click({ force: true });
  266 |   //continue button
  267 |   await expect(page.locator("//button[normalize-space()='Continue Shopping']")).toBeVisible();
  268 |   await page.locator("//button[normalize-space()='Continue Shopping']").click();
  269 |   //cart
  270 |   await page.locator("xpath=//body[1]/header[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/li[3]/a[1]").click()
  271 |   //verfy ur product is available in cart
  272 |   await expect(page.locator("//a[normalize-space()='Stylish Dress']")).toBeVisible();
  273 |   await expect(page.locator("//a[normalize-space()='Sleeves Top and Short - Blue & Pink']")).toBeVisible();
  274 |   //click on login
  275 |   await page.locator("//a[normalize-space()='Signup / Login']").click()
  276 |   await loginPage.login('babu098@gmail.com', 'babu@123');
  277 |   //cart - after login
  278 |   await page.locator("xpath=//body[1]/header[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/li[3]/a[1]").click()
  279 |   //verfy ur product is available in cart - after login
  280 |   await expect(page.locator("//a[normalize-space()='Stylish Dress']")).toBeVisible();
  281 |   await expect(page.locator("//a[normalize-space()='Sleeves Top and Short - Blue & Pink']")).toBeVisible();
  282 | 
  283 | })
  284 | test('add review on the product' , async({page})=>{
  285 | 
  286 |   const loginPage = new logincloth(page);
  287 |   await loginPage.gotologinpage();
  288 |   await loginPage.login('babu098@gmail.com', 'babu@123');
  289 |   //product page
  290 |   await page.locator("//a[@href='/products']").click()
  291 |   // view product - tshirt
  292 |   await page.locator("//div[25]//div[1]//div[2]//ul[1]//li[1]//a[1]").click()
  293 |   //your name
  294 |   await page.fill("//input[@id='name']",'babu')
  295 |   //email
  296 |   await page.fill("//input[@id='email']",'babu9899@gmail.com')
  297 |   //review
  298 |   await page.fill("//textarea[@id='review']",'good product')
  299 |   //submit button
  300 |   await page.locator("//button[@id='button-review']").click()
  301 |   //verify thank you statement is visible
  302 |   await expect(page.locator("//span[normalize-space()='Thank you for your review.']")).toBeVisible()
  303 |   await page.waitForTimeout(5000)
  304 |   await expect(page.locator("//span[normalize-space()='Thank you for your review.']")).toHaveText('Thank you for your review.')
  305 | 
  306 | })
  307 | test('add to cart from recommended items', async({page})=>{
  308 | 
  309 |   const loginPage = new logincloth(page);
  310 |   await loginPage.gotologinpage();
  311 |   await loginPage.login('babu098@gmail.com', 'babu@123');
  312 |   //verify recommended 
  313 |   await expect(page.locator("//h2[normalize-space()='recommended items']")).toBeVisible()
  314 |   //click right arrow to find product
  315 |   await page.locator('.right.recommended-item-control').click();
> 316 |   await page.locator('.item.active > div:nth-child(2) > .product-image-wrapper > .single-products > .productinfo > .btn').click();
      |                                                                                                                           ^ Error: locator.click: Test timeout of 30000ms exceeded.
  317 |   await page.getByRole('paragraph').filter({ hasText: 'View Cart' }).click();
  318 |   //verify
  319 |   await expect(page.locator("//a[normalize-space()='Winter Top']")).toBeVisible()
  320 | })
  321 | test('scroll up button', async({page})=>{
  322 | 
  323 |   const loginPage = new logincloth(page);
  324 |   await loginPage.gotologinpage();
  325 |   await loginPage.login('babu098@gmail.com', 'babu@123');
  326 |   //verify subscription
  327 |   await expect(page.locator("//h2[normalize-space()='Subscription']")).toBeVisible()
  328 |   await page.fill("//input[@id='susbscribe_email']",'liner565@gmail.com')
  329 |   await page.locator("//i[@class='fa fa-arrow-circle-o-right']").click()
  330 |   //await page.waitForTimeout(5000)
  331 |   //click on up button
  332 |   await page.locator("//i[@class='fa fa-angle-up']").click()
  333 |   await expect(page.locator("//div[@class='item active']//h2[contains(text(),'Full-Fledged practice website for Automation Engin')]")).toBeVisible()
  334 | 
  335 | })
```