# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Productpage.spec.js >> add review on the product
- Location: tests\Productpage.spec.js:284:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator:  locator('//span[normalize-space()=\'Thank you for your review.\']')
Expected: visible
Received: hidden
Timeout:  5000ms

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('//span[normalize-space()=\'Thank you for your review.\']')
    8 × locator resolved to <span>Thank you for your review.</span>
      - unexpected value "hidden"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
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
          - link " Logout" [ref=e23] [cursor=pointer]:
            - /url: /logout
            - generic [ref=e24]: 
            - text: Logout
        - listitem [ref=e25]:
          - link " Delete Account" [ref=e26] [cursor=pointer]:
            - /url: /delete_account
            - generic [ref=e27]: 
            - text: Delete Account
        - listitem [ref=e28]:
          - link " Test Cases" [ref=e29] [cursor=pointer]:
            - /url: /test_cases
            - generic [ref=e30]: 
            - text: Test Cases
        - listitem [ref=e31]:
          - link " API Testing" [ref=e32] [cursor=pointer]:
            - /url: /api_list
            - generic [ref=e33]: 
            - text: API Testing
        - listitem [ref=e34]:
          - link " Video Tutorials" [ref=e35] [cursor=pointer]:
            - /url: https://www.youtube.com/c/AutomationExercise
            - generic [ref=e36]: 
            - text: Video Tutorials
        - listitem [ref=e37]:
          - link " Contact us" [ref=e38] [cursor=pointer]:
            - /url: /contact_us
            - generic [ref=e39]: 
            - text: Contact us
        - listitem [ref=e40]:
          - generic [ref=e41]:
            - generic [ref=e42]: 
            - text: Logged in as babu
  - generic [ref=e45]:
    - generic [ref=e47]:
      - heading "Category" [level=2] [ref=e48]
      - generic [ref=e49]:
        - heading " Women" [level=4] [ref=e52]:
          - link " Women" [ref=e53] [cursor=pointer]:
            - /url: "#Women"
            - generic [ref=e55]: 
            - text: Women
        - heading " Men" [level=4] [ref=e58]:
          - link " Men" [ref=e59] [cursor=pointer]:
            - /url: "#Men"
            - generic [ref=e61]: 
            - text: Men
        - heading " Kids" [level=4] [ref=e64]:
          - link " Kids" [ref=e65] [cursor=pointer]:
            - /url: "#Kids"
            - generic [ref=e67]: 
            - text: Kids
      - generic [ref=e68]:
        - heading "Brands" [level=2] [ref=e69]
        - list [ref=e71]:
          - listitem [ref=e72]:
            - link "(6) Polo" [ref=e73] [cursor=pointer]:
              - /url: /brand_products/Polo
              - generic [ref=e74]: (6)
              - text: Polo
          - listitem [ref=e75]:
            - link "(5) H&M" [ref=e76] [cursor=pointer]:
              - /url: /brand_products/H&M
              - generic [ref=e77]: (5)
              - text: H&M
          - listitem [ref=e78]:
            - link "(5) Madame" [ref=e79] [cursor=pointer]:
              - /url: /brand_products/Madame
              - generic [ref=e80]: (5)
              - text: Madame
          - listitem [ref=e81]:
            - link "(3) Mast & Harbour" [ref=e82] [cursor=pointer]:
              - /url: /brand_products/Mast & Harbour
              - generic [ref=e83]: (3)
              - text: Mast & Harbour
          - listitem [ref=e84]:
            - link "(4) Babyhug" [ref=e85] [cursor=pointer]:
              - /url: /brand_products/Babyhug
              - generic [ref=e86]: (4)
              - text: Babyhug
          - listitem [ref=e87]:
            - link "(3) Allen Solly Junior" [ref=e88] [cursor=pointer]:
              - /url: /brand_products/Allen Solly Junior
              - generic [ref=e89]: (3)
              - text: Allen Solly Junior
          - listitem [ref=e90]:
            - link "(3) Kookie Kids" [ref=e91] [cursor=pointer]:
              - /url: /brand_products/Kookie Kids
              - generic [ref=e92]: (3)
              - text: Kookie Kids
          - listitem [ref=e93]:
            - link "(5) Biba" [ref=e94] [cursor=pointer]:
              - /url: /brand_products/Biba
              - generic [ref=e95]: (5)
              - text: Biba
    - generic [ref=e96]:
      - generic [ref=e97]:
        - img "ecommerce website products" [ref=e100]
        - generic [ref=e102]:
          - img "ecommerce website products" [ref=e103]
          - heading "Premium Polo T-Shirts" [level=2] [ref=e104]:
            - text: Premium
            - link "Polo" [ref=e105] [cursor=pointer]:
              - /url: "#"
              - img [ref=e106]
              - text: Polo
            - link "T-Shirts" [ref=e108] [cursor=pointer]:
              - /url: "#"
              - img [ref=e109]
              - text: T-Shirts
          - paragraph [ref=e111]:
            - text: "Category: Men >"
            - link "Tshirts" [ref=e112] [cursor=pointer]:
              - /url: "#"
              - img [ref=e113]
              - text: Tshirts
            - link "Casual Apparel" [ref=e115] [cursor=pointer]:
              - img [ref=e117]
              - text: Casual Apparel
          - img "ecommerce website products" [ref=e119]
          - generic [ref=e120]:
            - generic [ref=e121]: Rs. 1500
            - generic [ref=e122]: "Quantity:"
            - spinbutton [ref=e123]: "1"
            - button " Add to cart" [ref=e124] [cursor=pointer]:
              - generic [ref=e125]: 
              - text: Add to cart
          - paragraph [ref=e126]: "Availability: In Stock"
          - paragraph [ref=e127]: "Condition: New"
          - paragraph [ref=e128]: "Brand: Polo"
      - generic [ref=e129]:
        - list [ref=e131]:
          - listitem [ref=e132]:
            - link "Write Your Review" [ref=e133]:
              - /url: "#reviews"
        - generic [ref=e135]:
          - generic [ref=e136]:
            - textbox "Your Name" [ref=e137]
            - textbox "Email Address" [ref=e138]
          - textbox "Add Review Here!" [ref=e139]
          - button "Submit" [ref=e140] [cursor=pointer]
  - insertion [ref=e142]:
    - generic [ref=e145]:
      - heading "These are topics related to the article that might interest you" [level=2] [ref=e147]: Discover more
      - link "Programming" [ref=e148] [cursor=pointer]:
        - generic "Programming" [ref=e149]
        - img [ref=e151]
      - link "Fashion & Style" [ref=e153] [cursor=pointer]:
        - generic "Fashion & Style" [ref=e154]
        - img [ref=e156]
      - link "Apparel" [ref=e158] [cursor=pointer]:
        - generic "Apparel" [ref=e159]
        - img [ref=e161]
  - contentinfo [ref=e163]:
    - generic [ref=e168]:
      - heading "Subscription" [level=2] [ref=e169]
      - generic [ref=e170]:
        - textbox "Your email address" [ref=e171]
        - button "" [ref=e172] [cursor=pointer]:
          - generic [ref=e173]: 
        - paragraph [ref=e174]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e178]: Copyright © 2021 All rights reserved
  - text: 
```

# Test source

```ts
  202 |   const loginPage = new logincloth(page);
  203 |   await loginPage.gotologinpage();
  204 |   await loginPage.login('babu098@gmail.com', 'babu@123');
  205 |   //verify category
  206 |   await expect(page.locator("//h2[normalize-space()='Category']")).toBeVisible()
  207 |   // select women and dress
  208 |   await page.locator("//a[normalize-space()='Women']").click();
  209 |   //select dress
  210 |   await page.locator("//div[@id='Women']//a[contains(text(),'Dress')]").click();
  211 |  // verify women product
  212 |   await expect(page.locator("//h2[contains(text(),'Women -')]")).toBeVisible()
  213 |   // select men
  214 |   await page.locator("//a[normalize-space()='Men']").click();
  215 |   await expect(page.locator("//a[normalize-space()='Tshirts']")).toHaveText('Tshirts')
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
> 302 |   await expect(page.locator("//span[normalize-space()='Thank you for your review.']")).toBeVisible()
      |                                                                                        ^ Error: expect(locator).toBeVisible() failed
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
  316 |   await page.locator('.item.active > div:nth-child(2) > .product-image-wrapper > .single-products > .productinfo > .btn').click();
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