# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Productpage.spec.js >> search and verify cart after login
- Location: tests\Productpage.spec.js:242:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator:  locator('//button[normalize-space()=\'Continue Shopping\']')
Expected: visible
Received: hidden
Timeout:  5000ms

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('//button[normalize-space()=\'Continue Shopping\']')
    8 × locator resolved to <button data-dismiss="modal" class="btn btn-success close-modal btn-block">Continue Shopping</button>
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
  - generic [ref=e38]:
    - img "Website for practice" [ref=e39]
    - textbox "Search Product" [ref=e40]: dress
    - button "" [ref=e41] [cursor=pointer]:
      - generic [ref=e42]: 
  - generic [ref=e45]:
    - generic [ref=e46]:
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
      - insertion [ref=e97]:
        - generic [ref=e100]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e102]: Discover more
          - link "South Asians & Diaspora" [ref=e103] [cursor=pointer]:
            - generic "South Asians & Diaspora" [ref=e104]
            - img [ref=e106]
          - link "Men's Jeans" [ref=e108] [cursor=pointer]:
            - generic "Men's Jeans" [ref=e109]
            - img [ref=e111]
          - link "Textiles & Nonwovens" [ref=e113] [cursor=pointer]:
            - generic "Textiles & Nonwovens" [ref=e114]
            - img [ref=e116]
          - link "Casual Apparel" [ref=e118] [cursor=pointer]:
            - generic "Casual Apparel" [ref=e119]
            - img [ref=e121]
          - link "Polo" [ref=e123] [cursor=pointer]:
            - generic "Polo" [ref=e124]
            - img [ref=e126]
          - link "Mast & Harbour" [ref=e128] [cursor=pointer]:
            - generic "Mast & Harbour" [ref=e129]
            - img [ref=e131]
          - link "Women's Dresses" [ref=e133] [cursor=pointer]:
            - generic "Women's Dresses" [ref=e134]
            - img [ref=e136]
          - link "T SHIRT" [ref=e138] [cursor=pointer]:
            - generic "T SHIRT" [ref=e139]
            - img [ref=e141]
    - generic [ref=e144]:
      - heading "Searched Products" [level=2] [ref=e145]
      - generic [ref=e147]:
        - generic [ref=e148]:
          - generic [ref=e149]:
            - img "ecommerce website products" [ref=e150]
            - heading "Rs. 1000" [level=2] [ref=e151]
            - paragraph [ref=e152]:
              - text: Sleeveless
              - link "Dress" [ref=e153] [cursor=pointer]:
                - /url: "#"
                - img [ref=e154]
                - text: Dress
            - generic [ref=e156] [cursor=pointer]:
              - generic [ref=e157]: 
              - text: Add to cart
          - generic [ref=e158]:
            - heading "Rs. 1000" [level=2] [ref=e159]
            - paragraph [ref=e160]: Sleeveless Dress
            - generic [ref=e161] [cursor=pointer]:
              - generic [ref=e162]: 
              - text: Add to cart
        - list [ref=e164]:
          - listitem [ref=e165]:
            - link " View Product" [ref=e166] [cursor=pointer]:
              - /url: /product_details/3
              - generic [ref=e167]: 
              - text: View Product
      - generic [ref=e169]:
        - generic [ref=e170]:
          - generic [ref=e171]:
            - img "ecommerce website products" [ref=e172]
            - heading "Rs. 1500" [level=2] [ref=e173]
            - paragraph [ref=e174]: Stylish Dress
            - generic [ref=e175] [cursor=pointer]:
              - generic [ref=e176]: 
              - text: Add to cart
          - generic [ref=e178]:
            - heading "Rs. 1500" [level=2] [ref=e179]
            - paragraph [ref=e180]: Stylish Dress
            - generic [ref=e181] [cursor=pointer]:
              - generic [ref=e182]: 
              - text: Add to cart
        - list [ref=e184]:
          - listitem [ref=e185]:
            - link " View Product" [ref=e186] [cursor=pointer]:
              - /url: /product_details/4
              - generic [ref=e187]: 
              - text: View Product
      - generic [ref=e189]:
        - generic [ref=e190]:
          - generic [ref=e191]:
            - img "ecommerce website products" [ref=e192]
            - heading "Rs. 478" [level=2] [ref=e193]
            - paragraph [ref=e194]:
              - text: Sleeves Top and Short - Blue & Pink
              - link "Industrial & Product Design" [ref=e195] [cursor=pointer]:
                - img [ref=e197]
                - text: Industrial & Product Design
            - generic [ref=e199] [cursor=pointer]:
              - generic [ref=e200]: 
              - text: Add to cart
          - generic [ref=e201]:
            - heading "Rs. 478" [level=2] [ref=e202]
            - paragraph [ref=e203]: Sleeves Top and Short - Blue & Pink
            - generic [ref=e204] [cursor=pointer]:
              - generic [ref=e205]: 
              - text: Add to cart
        - list [ref=e207]:
          - listitem [ref=e208]:
            - link " View Product" [ref=e209] [cursor=pointer]:
              - /url: /product_details/16
              - generic [ref=e210]: 
              - text: View Product
      - generic [ref=e212]:
        - generic [ref=e213]:
          - generic [ref=e214]:
            - img "ecommerce website products" [ref=e215]
            - heading "Rs. 1050" [level=2] [ref=e216]
            - paragraph [ref=e217]:
              - text: Sleeveless Unicorn Patch Gown - Pink
              - link "Dresses" [ref=e218] [cursor=pointer]:
                - img [ref=e220]
                - text: Dresses
            - generic [ref=e222] [cursor=pointer]:
              - generic [ref=e223]: 
              - text: Add to cart
          - generic [ref=e224]:
            - heading "Rs. 1050" [level=2] [ref=e225]
            - paragraph [ref=e226]: Sleeveless Unicorn Patch Gown - Pink
            - generic [ref=e227] [cursor=pointer]:
              - generic [ref=e228]: 
              - text: Add to cart
        - list [ref=e230]:
          - listitem [ref=e231]:
            - link " View Product" [ref=e232] [cursor=pointer]:
              - /url: /product_details/19
              - generic [ref=e233]: 
              - text: View Product
      - generic [ref=e235]:
        - generic [ref=e236]:
          - generic [ref=e237]:
            - img "ecommerce website products" [ref=e238]
            - heading "Rs. 1190" [level=2] [ref=e239]
            - paragraph [ref=e240]: Cotton Mull Embroidered Dress
            - generic [ref=e241] [cursor=pointer]:
              - generic [ref=e242]: 
              - text: Add to cart
          - generic [ref=e243]:
            - heading "Rs. 1190" [level=2] [ref=e244]
            - paragraph [ref=e245]: Cotton Mull Embroidered Dress
            - generic [ref=e246] [cursor=pointer]:
              - generic [ref=e247]: 
              - text: Add to cart
        - list [ref=e249]:
          - listitem [ref=e250]:
            - link " View Product" [ref=e251] [cursor=pointer]:
              - /url: /product_details/20
              - generic [ref=e252]: 
              - text: View Product
      - generic [ref=e254]:
        - generic [ref=e255]:
          - generic [ref=e256]:
            - img "ecommerce website products" [ref=e257]
            - heading "Rs. 1530" [level=2] [ref=e258]
            - paragraph [ref=e259]: Blue Cotton Indie Mickey Dress
            - generic [ref=e260] [cursor=pointer]:
              - generic [ref=e261]: 
              - text: Add to cart
          - generic [ref=e262]:
            - heading "Rs. 1530" [level=2] [ref=e263]
            - paragraph [ref=e264]: Blue Cotton Indie Mickey Dress
            - generic [ref=e265] [cursor=pointer]:
              - generic [ref=e266]: 
              - text: Add to cart
        - list [ref=e268]:
          - listitem [ref=e269]:
            - link " View Product" [ref=e270] [cursor=pointer]:
              - /url: /product_details/21
              - generic [ref=e271]: 
              - text: View Product
      - generic [ref=e273]:
        - generic [ref=e274]:
          - generic [ref=e275]:
            - img "ecommerce website products" [ref=e276]
            - heading "Rs. 1600" [level=2] [ref=e277]
            - paragraph [ref=e278]:
              - text: Long Maxi Tulle Fancy Dress Up Outfits -Pink
              - link "Apparel" [ref=e279] [cursor=pointer]:
                - img [ref=e281]
                - text: Apparel
            - generic [ref=e283] [cursor=pointer]:
              - generic [ref=e284]: 
              - text: Add to cart
          - generic [ref=e285]:
            - heading "Rs. 1600" [level=2] [ref=e286]
            - paragraph [ref=e287]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
            - generic [ref=e288] [cursor=pointer]:
              - generic [ref=e289]: 
              - text: Add to cart
        - list [ref=e291]:
          - listitem [ref=e292]:
            - link " View Product" [ref=e293] [cursor=pointer]:
              - /url: /product_details/22
              - generic [ref=e294]: 
              - text: View Product
      - generic [ref=e296]:
        - generic [ref=e297]:
          - generic [ref=e298]:
            - img "ecommerce website products" [ref=e299]
            - heading "Rs. 1100" [level=2] [ref=e300]
            - paragraph [ref=e301]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
            - generic [ref=e302] [cursor=pointer]:
              - generic [ref=e303]: 
              - text: Add to cart
          - generic [ref=e304]:
            - heading "Rs. 1100" [level=2] [ref=e305]
            - paragraph [ref=e306]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
            - generic [ref=e307] [cursor=pointer]:
              - generic [ref=e308]: 
              - text: Add to cart
        - list [ref=e310]:
          - listitem [ref=e311]:
            - link " View Product" [ref=e312] [cursor=pointer]:
              - /url: /product_details/23
              - generic [ref=e313]: 
              - text: View Product
      - generic [ref=e315]:
        - generic [ref=e316]:
          - generic [ref=e317]:
            - img "ecommerce website products" [ref=e318]
            - heading "Rs. 2300" [level=2] [ref=e319]
            - paragraph [ref=e320]: Rose Pink Embroidered Maxi Dress
            - generic [ref=e321] [cursor=pointer]:
              - generic [ref=e322]: 
              - text: Add to cart
          - generic [ref=e323]:
            - heading "Rs. 2300" [level=2] [ref=e324]
            - paragraph [ref=e325]: Rose Pink Embroidered Maxi Dress
            - generic [ref=e326] [cursor=pointer]:
              - generic [ref=e327]: 
              - text: Add to cart
        - list [ref=e329]:
          - listitem [ref=e330]:
            - link " View Product" [ref=e331] [cursor=pointer]:
              - /url: /product_details/38
              - generic [ref=e332]: 
              - text: View Product
  - insertion [ref=e334]:
    - generic [ref=e337]:
      - heading "These are topics related to the article that might interest you" [level=2] [ref=e339]: Discover more
      - link "Manufacturing" [ref=e340] [cursor=pointer]:
        - generic "Manufacturing" [ref=e341]
        - img [ref=e343]
      - link "V-Neck T-Shirt" [ref=e345] [cursor=pointer]:
        - generic "V-Neck T-Shirt" [ref=e346]
        - img [ref=e348]
      - link "Flora & Fauna" [ref=e350] [cursor=pointer]:
        - generic "Flora & Fauna" [ref=e351]
        - img [ref=e353]
  - contentinfo [ref=e355]:
    - generic [ref=e360]:
      - heading "Subscription" [level=2] [ref=e361]
      - generic [ref=e362]:
        - textbox "Your email address" [ref=e363]
        - button "" [ref=e364] [cursor=pointer]:
          - generic [ref=e365]: 
        - paragraph [ref=e366]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e370]: Copyright © 2021 All rights reserved
  - link "" [ref=e371] [cursor=pointer]:
    - /url: "#top"
    - generic [ref=e372]: 
```

# Test source

```ts
  158 |   await page.locator('//*[@id="submit"]').click();
  159 |   //conform message
  160 |   await expect(page.locator('//*[@id="form"]/div/div/div/p')).toHaveText('Congratulations! Your order has been confirmed!')
  161 |   //click on download invoice
  162 |   await page.locator('//*[@id="form"]/div/div/div/a').click();
  163 | 
  164 |   //click on continue
  165 |   await page.locator('//*[@id="form"]/div/div/div/div/a').click();
  166 | 
  167 | 
  168 | })
  169 | test('remove product from cart', async({page})=>{
  170 | 
  171 |   const loginPage = new logincloth(page);
  172 |   await loginPage.gotologinpage();
  173 |   await loginPage.login('babu098@gmail.com', 'babu@123');
  174 |   // go to cart
  175 |   await page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[3]/a').click();
  176 |   //cart is empty
  177 |   await expect(page.locator("//b[normalize-space()='Cart is empty!']")).toHaveText('Cart is empty!')
  178 |   // click on here button
  179 |   await page.locator("//u[normalize-space()='here']").click();
  180 |   //add product to cart
  181 |   const img2 = page.locator('xpath=/html/body/section[2]/div/div/div[2]/div/div[4]/div/div[1]/div[1]/img');
  182 |   await img2.hover();
  183 |   const addBtn = img2.locator('xpath=./ancestor::div[1]//a[contains(@class,"add-to-cart") or normalize-space()="Add to cart"]').first();
  184 |   await expect(addBtn).toBeVisible({ timeout: 5000 });
  185 |   await addBtn.click({ force: true });
  186 |   const viewCartLink = page.locator('a:has-text("View Cart"), button:has-text("View Cart")').first();
  187 |   await expect(viewCartLink).toBeVisible({ timeout: 10000 });
  188 |   await viewCartLink.click();
  189 |  // click on home
  190 |  await page.locator("//ul[@class='nav navbar-nav']//a[normalize-space()='Home']").click();
  191 |  //clcick on cart and remove item
  192 |  await page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[3]/a').click();
  193 |  await expect(page.locator("//a[normalize-space()='Sleeveless Dress']")).toHaveText('Sleeveless Dress')
  194 |  //remove
  195 |  await page.locator("//td[@class='cart_delete']").click();
  196 |  //cart is empty
  197 |   await expect(page.locator("//b[normalize-space()='Cart is empty!']")).toHaveText('Cart is empty!')
  198 |   //await page.waitForTimeout('5000')
  199 | })
  200 | test('verify category product', async({page})=>{
  201 | 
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
> 258 |   await expect(page.locator("//button[normalize-space()='Continue Shopping']")).toBeVisible();
      |                                                                                 ^ Error: expect(locator).toBeVisible() failed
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