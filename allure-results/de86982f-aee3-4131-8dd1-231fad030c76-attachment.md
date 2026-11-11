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
Error: locator.hover: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('xpath=/html/body/section[2]/div/div/div[2]/div/div[4]/div/div[1]/div[1]/img')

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
            - /url: /login
            - generic [ref=e24]: 
            - text: Signup / Login
        - listitem [ref=e25]:
          - link [ref=e26] [cursor=pointer]:
            - /url: /test_cases
            - generic [ref=e27]: 
            - text: Test Cases
        - listitem [ref=e28]:
          - link [ref=e29] [cursor=pointer]:
            - /url: /api_list
            - generic [ref=e30]: 
            - text: API Testing
        - listitem [ref=e31]:
          - link [ref=e32] [cursor=pointer]:
            - /url: https://www.youtube.com/c/AutomationExercise
            - generic [ref=e33]: 
            - text: Video Tutorials
        - listitem [ref=e34]:
          - link [ref=e35] [cursor=pointer]:
            - /url: /contact_us
            - generic [ref=e36]: 
            - text: Contact us
  - generic [ref=e39]:
    - generic [ref=e41]:
      - heading [level=2] [ref=e42]: Login to your account
      - generic [ref=e43]:
        - textbox [ref=e44]:
          - /placeholder: Email Address
        - textbox [ref=e45]:
          - /placeholder: Password
        - button [ref=e46] [cursor=pointer]: Login
    - heading [level=2] [ref=e48]: OR
    - generic [ref=e50]:
      - heading [level=2] [ref=e51]: New User Signup!
      - generic [ref=e52]:
        - textbox [ref=e53]:
          - /placeholder: Name
        - textbox [ref=e54]:
          - /placeholder: Email Address
        - button [ref=e55] [cursor=pointer]: Signup
  - contentinfo [ref=e56]:
    - generic [ref=e61]:
      - heading [level=2] [ref=e62]: Subscription
      - generic [ref=e63]:
        - textbox [ref=e64]:
          - /placeholder: Your email address
        - button [ref=e65] [cursor=pointer]:
          - generic [ref=e66]: 
        - paragraph [ref=e67]: Get the most recent updates from our site and be updated your self...
    - paragraph [ref=e71]: Copyright © 2021 All rights reserved
  - text: 
  - insertion [ref=e73]:
    - generic [ref=e76]:
      - heading [level=2] [ref=e78]: Discover more
      - link [ref=e79] [cursor=pointer]:
        - generic [ref=e80]: Software testing books
        - img [ref=e82]
      - link [ref=e84] [cursor=pointer]:
        - generic [ref=e85]: Software testing tutorials
        - img [ref=e87]
      - link [ref=e89] [cursor=pointer]:
        - generic [ref=e90]: Dictionaries & Encyclopedias
        - img [ref=e92]
```

# Test source

```ts
  19  |     //add to cart button
  20  |     await expect(page.locator("//button[normalize-space()='Add to cart']")).toBeVisible();
  21  | 
  22  | });
  23  | test('search for a product', async ({page})=>{
  24  | 
  25  |     const loginPage = new logincloth(page);
  26  |     await loginPage.gotologinpage();
  27  |     await loginPage.login('babu098@gmail.com', 'babu@123');
  28  |     //click on product
  29  |     await page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[2]/a').click();
  30  |     //serach is visible
  31  |     await expect(page.locator('//*[@id="search_product"]')).toBeVisible();
  32  |     //type saree in search and enter
  33  |     await page.locator('//*[@id="search_product"]').fill('Saree')
  34  |     //search button
  35  |     await page.locator('//*[@id="submit_search"]').click()
  36  |     //find required is visible or not
  37  |     await expect(page.locator("//div[@class='productinfo text-center']//p[contains(text(),'Cotton Silk Hand Block Print Saree')]")).toHaveText('Cotton Silk Hand Block Print Saree');
  38  |     //view that product
  39  |     await page.locator('//body[1]/section[2]/div[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[2]/ul[1]/li[1]/a[1]').click();
  40  |     // add quantities
  41  |     await page.locator("//input[@id='quantity']").fill('2');
  42  |     // add to cart
  43  |    // await page.locator("//button[normalize-space()='Add to cart']").click();
  44  | 
  45  | 
  46  | })
  47  | test('add prod to cart', async ({page})=>{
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
> 119 |   await img2.hover();
      |              ^ Error: locator.hover: Test timeout of 30000ms exceeded.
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
  148 |   await page.fill('//*[@id="payment-form"]/div[1]/div/input','master card')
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
```