# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Productpage.spec.js >> placed order ,reg while checkout
- Location: tests\Productpage.spec.js:111:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//*[@id="payment-form"]/div[1]/div/input')

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e5]:
      - link [ref=e8] [cursor=pointer]:
        - /url: /
        - img [ref=e9]
      - list [ref=e12]:
        - listitem [ref=e13]:
          - link [ref=e14] [cursor=pointer]:
            - /url: /
            - generic [ref=e15]: 
            - text: Home
        - listitem [ref=e16]:
          - link [ref=e17] [cursor=pointer]:
            - /url: /products
            - generic [ref=e18]: 
            - text: Products
        - listitem [ref=e19]:
          - link [ref=e20] [cursor=pointer]:
            - /url: /view_cart
            - generic [ref=e21]: 
            - text: Cart
        - listitem [ref=e22]:
          - link [ref=e23] [cursor=pointer]:
            - /url: /logout
            - generic [ref=e24]: 
            - text: Logout
        - listitem [ref=e25]:
          - link [ref=e26] [cursor=pointer]:
            - /url: /delete_account
            - generic [ref=e27]: 
            - text: Delete Account
        - listitem [ref=e28]:
          - link [ref=e29] [cursor=pointer]:
            - /url: /test_cases
            - generic [ref=e30]: 
            - text: Test Cases
        - listitem [ref=e31]:
          - link [ref=e32] [cursor=pointer]:
            - /url: /api_list
            - generic [ref=e33]: 
            - text: API Testing
        - listitem [ref=e34]:
          - link [ref=e35] [cursor=pointer]:
            - /url: https://www.youtube.com/c/AutomationExercise
            - generic [ref=e36]: 
            - text: Video Tutorials
        - listitem [ref=e37]:
          - link [ref=e38] [cursor=pointer]:
            - /url: /contact_us
            - generic [ref=e39]: 
            - text: Contact us
        - listitem [ref=e40]:
          - generic [ref=e41]:
            - generic [ref=e42]: 
            - text: Logged in as babu
  - generic [ref=e44]:
    - list [ref=e46]:
      - listitem [ref=e47]:
        - link [ref=e48] [cursor=pointer]:
          - /url: /
          - text: Home
      - listitem [ref=e49]: Checkout
    - heading [level=2] [ref=e51]: Address Details
    - generic [ref=e53]:
      - list [ref=e55]:
        - listitem [ref=e56]:
          - heading [level=3] [ref=e57]: Your delivery address
        - listitem [ref=e58]: Mr. babu raj
        - listitem [ref=e59]: xyz
        - listitem [ref=e60]: xyz street
        - listitem [ref=e61]: abc street
        - listitem [ref=e62]: Bangalore Karnataka 560001
        - listitem [ref=e63]: India
        - listitem [ref=e64]: "9876543210"
      - list [ref=e66]:
        - listitem [ref=e67]:
          - heading [level=3] [ref=e68]: Your billing address
        - listitem [ref=e69]: Mr. babu raj
        - listitem [ref=e70]: xyz
        - listitem [ref=e71]: xyz street
        - listitem [ref=e72]: abc street
        - listitem [ref=e73]: Bangalore Karnataka 560001
        - listitem [ref=e74]: India
        - listitem [ref=e75]: "9876543210"
    - heading [level=2] [ref=e77]: Review Your Order
    - table [ref=e79]:
      - rowgroup [ref=e80]:
        - row [ref=e81]:
          - cell [ref=e82]: Item
          - cell [ref=e83]: Description
          - cell [ref=e84]: Price
          - cell [ref=e85]: Quantity
          - cell [ref=e86]: Total
          - cell [ref=e87]
      - rowgroup [ref=e88]:
        - row [ref=e89]:
          - cell [ref=e90]:
            - link [ref=e91] [cursor=pointer]:
              - /url: ""
              - img [ref=e92]
          - cell [ref=e93]:
            - heading [level=4] [ref=e94]:
              - link [ref=e95] [cursor=pointer]:
                - /url: /product_details/3
                - text: Sleeveless Dress
            - paragraph [ref=e96]:
              - text: Women >
              - link [ref=e97] [cursor=pointer]:
                - /url: "#"
                - img [ref=e98]
                - text: Dress
          - cell [ref=e100]:
            - paragraph [ref=e101]: Rs. 1000
          - cell [ref=e102]:
            - button [ref=e103] [cursor=pointer]: "2"
          - cell [ref=e104]:
            - paragraph [ref=e105]: Rs. 2000
        - row [ref=e106]:
          - cell [ref=e107]:
            - link [ref=e108] [cursor=pointer]:
              - /url: ""
              - img [ref=e109]
          - cell [ref=e110]:
            - heading [level=4] [ref=e111]:
              - link [ref=e112] [cursor=pointer]:
                - /url: /product_details/4
                - text: Stylish Dress
            - paragraph [ref=e113]: Women > Dress
          - cell [ref=e114]:
            - paragraph [ref=e115]: Rs. 1500
          - cell [ref=e116]:
            - button [ref=e117] [cursor=pointer]: "1"
          - cell [ref=e118]:
            - paragraph [ref=e119]: Rs. 1500
        - row [ref=e120]:
          - cell [ref=e121]:
            - link [ref=e122] [cursor=pointer]:
              - /url: ""
              - img [ref=e123]
          - cell [ref=e124]:
            - heading [level=4] [ref=e125]:
              - link [ref=e126] [cursor=pointer]:
                - /url: /product_details/16
                - text: Sleeves Top and Short - Blue & Pink
            - paragraph [ref=e127]: Kids > Dress
          - cell [ref=e128]:
            - paragraph [ref=e129]: Rs. 478
          - cell [ref=e130]:
            - button [ref=e131] [cursor=pointer]: "1"
          - cell [ref=e132]:
            - paragraph [ref=e133]: Rs. 478
        - row [ref=e134]:
          - cell [ref=e135]:
            - link [ref=e136] [cursor=pointer]:
              - /url: ""
              - img [ref=e137]
          - cell [ref=e138]:
            - heading [level=4] [ref=e139]:
              - link [ref=e140] [cursor=pointer]:
                - /url: /product_details/5
                - text: Winter Top
            - paragraph [ref=e141]: Women > Tops
          - cell [ref=e142]:
            - paragraph [ref=e143]: Rs. 600
          - cell [ref=e144]:
            - button [ref=e145] [cursor=pointer]: "1"
          - cell [ref=e146]:
            - paragraph [ref=e147]: Rs. 600
        - row [ref=e148]:
          - cell [ref=e149]:
            - link [ref=e150] [cursor=pointer]:
              - /url: ""
              - img [ref=e151]
          - cell [ref=e152]:
            - heading [level=4] [ref=e153]:
              - link [ref=e154] [cursor=pointer]:
                - /url: /product_details/1
                - text: Blue Top
            - paragraph [ref=e155]: Women > Tops
          - cell [ref=e156]:
            - paragraph [ref=e157]: Rs. 500
          - cell [ref=e158]:
            - button [ref=e159] [cursor=pointer]: "1"
          - cell [ref=e160]:
            - paragraph [ref=e161]: Rs. 500
        - row [ref=e162]:
          - cell [ref=e163]:
            - link [ref=e164] [cursor=pointer]:
              - /url: ""
              - img [ref=e165]
          - cell [ref=e166]:
            - heading [level=4] [ref=e167]:
              - link [ref=e168] [cursor=pointer]:
                - /url: /product_details/2
                - text: Men Tshirt
            - paragraph [ref=e169]: Men > Tshirts
          - cell [ref=e170]:
            - paragraph [ref=e171]: Rs. 400
          - cell [ref=e172]:
            - button [ref=e173] [cursor=pointer]: "1"
          - cell [ref=e174]:
            - paragraph [ref=e175]: Rs. 400
        - row [ref=e176]:
          - cell [ref=e177]:
            - link [ref=e178] [cursor=pointer]:
              - /url: ""
              - img [ref=e179]
          - cell [ref=e180]:
            - heading [level=4] [ref=e181]:
              - link [ref=e182] [cursor=pointer]:
                - /url: /product_details/13
                - text: Frozen Tops For Kids
            - paragraph [ref=e183]: Kids > Tops & Shirts
          - cell [ref=e184]:
            - paragraph [ref=e185]: Rs. 278
          - cell [ref=e186]:
            - button [ref=e187] [cursor=pointer]: "5"
          - cell [ref=e188]:
            - paragraph [ref=e189]: Rs. 1390
        - row [ref=e190]:
          - cell [ref=e191]
          - cell [ref=e192]
          - cell [ref=e193]:
            - heading [level=4] [ref=e194]: Total Amount
          - cell [ref=e195]:
            - paragraph [ref=e196]: Rs. 6868
    - generic [ref=e197]:
      - generic [ref=e198]: If you would like to add a comment about your order, please write it in the field below.
      - textbox [ref=e199]: testing09098
    - link [ref=e201] [cursor=pointer]:
      - /url: /payment
      - text: Place Order
  - contentinfo [ref=e202]:
    - generic [ref=e207]:
      - heading [level=2] [ref=e208]: Subscription
      - generic [ref=e209]:
        - textbox [ref=e210]:
          - /placeholder: Your email address
        - button [ref=e211] [cursor=pointer]:
          - generic [ref=e212]: 
        - paragraph [ref=e213]: Get the most recent updates from our site and be updated your self...
    - paragraph [ref=e217]: Copyright © 2021 All rights reserved
  - insertion [ref=e219]:
    - generic [ref=e222]:
      - heading [level=2] [ref=e224]: Discover more
      - link [ref=e225] [cursor=pointer]:
        - generic [ref=e226]: API testing tools
        - img [ref=e228]
      - link [ref=e230] [cursor=pointer]:
        - generic [ref=e231]: Development Tools
        - img [ref=e233]
      - link [ref=e235] [cursor=pointer]:
        - generic [ref=e236]: Education
        - img [ref=e238]
  - text: 
```

# Test source

```ts
  48  |     
  49  |     const loginPage = new logincloth(page);
  50  |     await loginPage.gotologinpage();
  51  |     await loginPage.login('babu098@gmail.com', 'babu@123');
  52  |     //click on product
  53  |     await page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[2]/a').click();
  54  |     //hover on 1st prod and click on add
  55  |     const img1=await page.locator('//body[1]/section[2]/div[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/img[1]')
  56  |     await img1.hover();
  57  |   await page.getByText('Add to cart').nth(1).click();
  58  |   await page.getByRole('button', { name: 'Continue Shopping' }).click();
  59  |   const img2= await page.locator('//body[1]/section[2]/div[1]/div[1]/div[2]/div[1]/div[3]/div[1]/div[1]/div[1]/img[1]')
  60  |   await img2.hover();
  61  |   await page.getByText('Add to cart').nth(3).click();
  62  |   const viewCartLink = page.locator('a:has-text("View Cart"), button:has-text("View Cart")').first();
  63  |   await expect(viewCartLink).toBeVisible({ timeout: 10000 });
  64  |   await viewCartLink.click();
  65  |   //check no of rows and columns in the cart table
  66  |   const table = page.locator('#cart_info_table');
  67  | 
  68  |   const columns = table.locator('thead tr td');
  69  |   console.log('total columns', await columns.count());
  70  | 
  71  |   const rows = table.locator('tbody tr');
  72  |   console.log('total rows', await rows.count());
  73  |   
  74  |   //verify products are available in cart
  75  |   await expect(page.locator("xpath=//a[normalize-space()='Blue Top']")).toBeVisible();
  76  |   await expect(page.locator("xpath=//a[normalize-space()='Men Tshirt']")).toBeVisible();
  77  | 
  78  | /* await page.goto('https://automationexercise.com/products');
  79  |   await page.getByText('Add to cart').nth(1).click();
  80  |   await page.getByRole('button', { name: 'Continue Shopping' }).click();
  81  |   await page.getByText('Add to cart').nth(3).click();
  82  |   await page.getByRole('link', { name: 'View Cart' }).click();
  83  |   await page.getByRole('link', { name: 'Blue Top' }).click();
  84  |   await page.getByRole('button', { name: ' Add to cart' }).click();
  85  |   await page.getByRole('link', { name: 'View Cart' }).click(); */
  86  | 
  87  | })
  88  | test('verify product quantity in cart', async ({page})=>{
  89  | 
  90  |     const loginPage = new logincloth(page);
  91  |     await loginPage.gotologinpage();
  92  |     await loginPage.login('babu098@gmail.com', 'babu@123');
  93  |     //click on product
  94  |     await page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[2]/a').click();
  95  |     //click on search bar and type kids and search
  96  |     await page.locator('//*[@id="search_product"]').fill('kids')
  97  |     //search button
  98  |     await page.locator('//*[@id="submit_search"]').click()
  99  |     await expect(page.locator("div[class='productinfo text-center'] p")).toHaveText('Frozen Tops For Kids');
  100 |     //click on view product
  101 |     await page.locator("(//a[normalize-space()='View Product'])[1]").click()
  102 |     // add 4 
  103 |     await page.fill("#quantity",'5')
  104 |     //click add to cart
  105 |     await page.locator("//button[normalize-space()='Add to cart']").click()
  106 |     //click on view link
  107 |     await page.locator("//u[normalize-space()='View Cart']").click()
  108 |     //verify quantity is excat what give
  109 |     await expect(page.locator("//button[normalize-space()='5']")).toHaveText('5')
  110 | })
  111 | test('placed order ,reg while checkout',async ({page})=>{
  112 | 
  113 |   const loginPage = new logincloth(page);
  114 |   await loginPage.gotologinpage();
  115 |   //click on home
  116 |   await page.locator("//a[normalize-space()='Home']").click();
  117 |   // add product to cart: hover image then click the Add to cart inside same product card
  118 |   const img2 = page.locator('xpath=/html/body/section[2]/div/div/div[2]/div/div[4]/div/div[1]/div[1]/img');
  119 |   await img2.hover();
  120 |   const addBtn = img2.locator('xpath=./ancestor::div[1]//a[contains(@class,"add-to-cart") or normalize-space()="Add to cart"]').first();
  121 |   await expect(addBtn).toBeVisible({ timeout: 5000 });
  122 |   await addBtn.click({ force: true });
  123 |   const viewCartLink = page.locator('a:has-text("View Cart"), button:has-text("View Cart")').first();
  124 |   await expect(viewCartLink).toBeVisible({ timeout: 10000 });
  125 |   await viewCartLink.click();
  126 |   //proceed to checkout button
  127 |   await page.locator("//a[normalize-space()='Proceed To Checkout']").click();
  128 |   //register or login alert box
  129 |   await expect(page.locator("//u[normalize-space()='Register / Login']")).toBeVisible();
  130 |   //click on it
  131 |   await page.locator("//u[normalize-space()='Register / Login']").click();
  132 |   //email id and password
  133 |   await loginPage.login('babu098@gmail.com', 'babu@123');
  134 |   //verify login
  135 |   await expect(page.locator("//li[10]//a[1]")).toHaveText(' Logged in as babu')
  136 |   //click on cart
  137 |   await page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[3]/a').click();
  138 |   //proceed to checkout button
  139 |   await page.locator("//a[normalize-space()='Proceed To Checkout']").click();
  140 |   //verify delivary address
  141 |   await expect(page.locator('//*[@id="address_delivery"]/li[2]')).toHaveText(/babu raj/i)
  142 |   await expect(page.locator('//*[@id="address_delivery"]/li[4]')).toHaveText(/xyz street/i)
  143 |   //add description
  144 |   await page.fill('//*[@id="ordermsg"]/textarea','testing09098')
  145 |   // place order button
  146 |   await page.locator('//*[@id="cart_items"]/div/div[7]/a').click();
  147 |   //name of card
> 148 |   await page.fill('//*[@id="payment-form"]/div[1]/div/input','master card')
      |              ^ Error: page.fill: Test timeout of 30000ms exceeded.
  149 |   //card number
  150 |   await page.fill('//*[@id="payment-form"]/div[2]/div/input','2346575432')
  151 |   //CVC no
  152 |   await page.fill('//*[@id="payment-form"]/div[3]/div[1]/input','454')
  153 |   //month
  154 |   await page.getByPlaceholder('MM').fill('09')
  155 |   //year
  156 |   await page.getByPlaceholder('YYYY').fill('2035')
  157 |   //pay and conform button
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
```