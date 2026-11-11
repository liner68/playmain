import {test,expect} from '@playwright/test';
import {logincloth} from './pages/logincloth';

test.skip('verify product details', async ({page})=>{

    const loginPage = new logincloth(page);
    await loginPage.gotologinpage();
    await loginPage.login('babu098@gmail.com', 'babu@123');
    //click on product
    await page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[2]/a').click();
    //serach is visible
    await expect(page.locator('//*[@id="search_product"]')).toBeVisible();
    //click on view prod for 1st 
    await page.locator("a[href='/product_details/1']").click();
    //prod name
    await expect(page.locator("//h2[normalize-space()='Blue Top']")).toHaveText('Blue Top');
    //add 2 
    await page.locator('//*[@id="quantity"]').fill('2');
    //add to cart button
    await expect(page.locator("//button[normalize-space()='Add to cart']")).toBeVisible();

});
test('search for a product', async ({page})=>{

    const loginPage = new logincloth(page);
    await loginPage.gotologinpage();
    await loginPage.login('babu098@gmail.com', 'babu@123');
    //click on product
    await page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[2]/a').click();
    //serach is visible
    await expect(page.locator('//*[@id="search_product"]')).toBeVisible();
    //type saree in search and enter
    await page.locator('//*[@id="search_product"]').fill('Saree')
    //search button
    await page.locator('//*[@id="submit_search"]').click()
    //find required is visible or not
    await expect(page.locator("//div[@class='productinfo text-center']//p[contains(text(),'Cotton Silk Hand Block Print Saree')]")).toHaveText('Cotton Silk Hand Block Print Saree');
    //view that product
    await page.locator('//body[1]/section[2]/div[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[2]/ul[1]/li[1]/a[1]').click();
    // add quantities
    await page.locator("//input[@id='quantity']").fill('2');
    // add to cart
   // await page.locator("//button[normalize-space()='Add to cart']").click();


})
test('add prod to cart', async ({page})=>{
    
    const loginPage = new logincloth(page);
    await loginPage.gotologinpage();
    await loginPage.login('babu098@gmail.com', 'babu@123');
    //click on product
    await page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[2]/a').click();
    //hover on 1st prod and click on add
    const img1=await page.locator('//body[1]/section[2]/div[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/img[1]')
    await img1.hover();
  await page.getByText('Add to cart').nth(1).click();
  await page.getByRole('button', { name: 'Continue Shopping' }).click();
  const img2= await page.locator('//body[1]/section[2]/div[1]/div[1]/div[2]/div[1]/div[3]/div[1]/div[1]/div[1]/img[1]')
  await img2.hover();
  await page.getByText('Add to cart').nth(3).click();
  const viewCartLink = page.locator('a:has-text("View Cart"), button:has-text("View Cart")').first();
  await expect(viewCartLink).toBeVisible({ timeout: 10000 });
  await viewCartLink.click();
  //check no of rows and columns in the cart table
  const table = page.locator('#cart_info_table');

  const columns = table.locator('thead tr td');
  console.log('total columns', await columns.count());

  const rows = table.locator('tbody tr');
  console.log('total rows', await rows.count());
  
  //verify products are available in cart
  await expect(page.locator("xpath=//a[normalize-space()='Blue Top']")).toBeVisible();
  await expect(page.locator("xpath=//a[normalize-space()='Men Tshirt']")).toBeVisible();

/* await page.goto('https://automationexercise.com/products');
  await page.getByText('Add to cart').nth(1).click();
  await page.getByRole('button', { name: 'Continue Shopping' }).click();
  await page.getByText('Add to cart').nth(3).click();
  await page.getByRole('link', { name: 'View Cart' }).click();
  await page.getByRole('link', { name: 'Blue Top' }).click();
  await page.getByRole('button', { name: ' Add to cart' }).click();
  await page.getByRole('link', { name: 'View Cart' }).click(); */

})
test('verify product quantity in cart', async ({page})=>{

    const loginPage = new logincloth(page);
    await loginPage.gotologinpage();
    await loginPage.login('babu098@gmail.com', 'babu@123');
    //click on product
    await page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[2]/a').click();
    //click on search bar and type kids and search
    await page.locator('//*[@id="search_product"]').fill('kids')
    //search button
    await page.locator('//*[@id="submit_search"]').click()
    await expect(page.locator("div[class='productinfo text-center'] p")).toHaveText('Frozen Tops For Kids');
    //click on view product
    await page.locator("(//a[normalize-space()='View Product'])[1]").click()
    // add 4 
    await page.fill("#quantity",'5')
    //click add to cart
    await page.locator("//button[normalize-space()='Add to cart']").click()
    //click on view link
    await page.locator("//u[normalize-space()='View Cart']").click()
    //verify quantity is excat what give
    await expect(page.locator("//button[normalize-space()='5']")).toHaveText('5')
})
test('placed order ,reg while checkout',async ({page})=>{

  const loginPage = new logincloth(page);
  await loginPage.gotologinpage();
  //click on home
  await page.locator("//a[normalize-space()='Home']").click();
  // add product to cart: hover image then click the Add to cart inside same product card
  const img2 = page.locator('xpath=/html/body/section[2]/div/div/div[2]/div/div[4]/div/div[1]/div[1]/img');
  await img2.hover();
  const addBtn = img2.locator('xpath=./ancestor::div[1]//a[contains(@class,"add-to-cart") or normalize-space()="Add to cart"]').first();
  await expect(addBtn).toBeVisible({ timeout: 5000 });
  await addBtn.click({ force: true });
  const viewCartLink = page.locator('a:has-text("View Cart"), button:has-text("View Cart")').first();
  await expect(viewCartLink).toBeVisible({ timeout: 10000 });
  await viewCartLink.click();
  //proceed to checkout button
  await page.locator("//a[normalize-space()='Proceed To Checkout']").click();
  //register or login alert box
  await expect(page.locator("//u[normalize-space()='Register / Login']")).toBeVisible();
  //click on it
  await page.locator("//u[normalize-space()='Register / Login']").click();
  //email id and password
  await loginPage.login('babu098@gmail.com', 'babu@123');
  //verify login
  await expect(page.locator("//li[10]//a[1]")).toHaveText(' Logged in as babu')
  //click on cart
  await page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[3]/a').click();
  //proceed to checkout button
  await page.locator("//a[normalize-space()='Proceed To Checkout']").click();
  //verify delivary address
  await expect(page.locator('//*[@id="address_delivery"]/li[2]')).toHaveText(/babu raj/i)
  await expect(page.locator('//*[@id="address_delivery"]/li[4]')).toHaveText(/xyz street/i)
  //add description
  await page.fill('//*[@id="ordermsg"]/textarea','testing09098')
  // place order button
  await page.locator('//*[@id="cart_items"]/div/div[7]/a').click();
  //name of card
  await page.fill('//*[@id="payment-form"]/div[1]/div/input','master card')
  //card number
  await page.fill('//*[@id="payment-form"]/div[2]/div/input','2346575432')
  //CVC no
  await page.fill('//*[@id="payment-form"]/div[3]/div[1]/input','454')
  //month
  await page.getByPlaceholder('MM').fill('09')
  //year
  await page.getByPlaceholder('YYYY').fill('2035')
  //pay and conform button
  await page.locator('//*[@id="submit"]').click();
  //conform message
  await expect(page.locator('//*[@id="form"]/div/div/div/p')).toHaveText('Congratulations! Your order has been confirmed!')
  //click on download invoice
  await page.locator('//*[@id="form"]/div/div/div/a').click();

  //click on continue
  await page.locator('//*[@id="form"]/div/div/div/div/a').click();


})
test('remove product from cart', async({page})=>{

  const loginPage = new logincloth(page);
  await loginPage.gotologinpage();
  await loginPage.login('babu098@gmail.com', 'babu@123');
  // go to cart
  await page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[3]/a').click();
  //cart is empty
  await expect(page.locator("//b[normalize-space()='Cart is empty!']")).toHaveText('Cart is empty!')
  // click on here button
  await page.locator("//u[normalize-space()='here']").click();
  //add product to cart
  const img2 = page.locator('xpath=/html/body/section[2]/div/div/div[2]/div/div[4]/div/div[1]/div[1]/img');
  await img2.hover();
  const addBtn = img2.locator('xpath=./ancestor::div[1]//a[contains(@class,"add-to-cart") or normalize-space()="Add to cart"]').first();
  await expect(addBtn).toBeVisible({ timeout: 5000 });
  await addBtn.click({ force: true });
  const viewCartLink = page.locator('a:has-text("View Cart"), button:has-text("View Cart")').first();
  await expect(viewCartLink).toBeVisible({ timeout: 10000 });
  await viewCartLink.click();
 // click on home
 await page.locator("//ul[@class='nav navbar-nav']//a[normalize-space()='Home']").click();
 //clcick on cart and remove item
 await page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[3]/a').click();
 await expect(page.locator("//a[normalize-space()='Sleeveless Dress']")).toHaveText('Sleeveless Dress')
 //remove
 await page.locator("//td[@class='cart_delete']").click();
 //cart is empty
  await expect(page.locator("//b[normalize-space()='Cart is empty!']")).toHaveText('Cart is empty!')
  //await page.waitForTimeout('5000')
})
test('verify category product', async({page})=>{

  const loginPage = new logincloth(page);
  await loginPage.gotologinpage();
  await loginPage.login('babu098@gmail.com', 'babu@123');
  //verify category
  await expect(page.locator("//h2[normalize-space()='Category']")).toBeVisible()
  // select women and dress
  await page.locator("//a[normalize-space()='Women']").click();
  //select dress
  await page.locator("//div[@id='Women']//a[contains(text(),'Dress')]").click();
 // verify women product
  await expect(page.locator("//h2[contains(text(),'Women -')]")).toBeVisible()
  // select men
  await page.locator("//a[normalize-space()='Men']").click();
  await expect(page.locator("//a[normalize-space()='Tshirts']")).toHaveText('Tshirts')
  await expect(page.locator("//a[normalize-space()='Jeans']")).toHaveText('Jeans')


})
test('view and cart brand products', async({page})=>{

  const loginPage = new logincloth(page);
  await loginPage.gotologinpage();
  await loginPage.login('babu098@gmail.com', 'babu@123');
  //product list based on brand — extract and clean brand names
  const brandItems = page.locator("//ul[@class='nav nav-pills nav-stacked']/li");
  const texts = await brandItems.allTextContents();
  const brands = texts.map(t => t.replace(/^\s*\(?\d+\)?\s*/,'').trim()).filter(Boolean); //will get only brand names
  console.log('brands', brands);
  //count of brands
  const brandHandles = await page.$$("xpath=//ul[@class='nav nav-pills nav-stacked']/li");
  const count = brandHandles.length;
  await expect(count).toBe(8);
  console.log("count of brands",count)
  //click on polo
  await page.locator("//a[@href='/brand_products/Polo']").click()
  //click on madme
  await page.locator("//a[@href='/brand_products/Madame']").click()
  //return home
  await page.locator("//a[normalize-space()='Home']").click()
})
test('search and verify cart after login', async({page})=>{
  const loginPage = new logincloth(page);
  await loginPage.gotologinpage();
  //product page
  await page.locator("//a[@href='/products']").click()
  //search box
  await page.fill("//input[@id='search_product']",'dress')
  //search button
  await page.locator("//button[@id='submit_search']").click()
  //img3
  const img3 = page.locator('//div[3]//div[1]//div[1]//div[1]//img[1]');
  await img3.hover();
  const addBtn3 = img3.locator('xpath=./ancestor::div[1]//a[contains(@class,"add-to-cart") or normalize-space()="Add to cart"]').first();
  await expect(addBtn3).toBeVisible({ timeout: 5000 });
  await addBtn3.click({ force: true });
  //continue button
  await expect(page.locator("//button[normalize-space()='Continue Shopping']")).toBeVisible();
  await page.locator("//button[normalize-space()='Continue Shopping']").click();
  //img4
  const img4 = page.locator('xpath=/html/body/section[2]/div/div/div[2]/div/div[4]/div/div[1]/div[1]/img');
  await img4.hover();
  const addBtn4 = img4.locator('xpath=./ancestor::div[1]//a[contains(@class,"add-to-cart")]').first();
  await expect(addBtn4).toBeVisible({ timeout: 5000 });
  await addBtn4.click({ force: true });
  //continue button
  await expect(page.locator("//button[normalize-space()='Continue Shopping']")).toBeVisible();
  await page.locator("//button[normalize-space()='Continue Shopping']").click();
  //cart
  await page.locator("xpath=//body[1]/header[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/li[3]/a[1]").click()
  //verfy ur product is available in cart
  await expect(page.locator("//a[normalize-space()='Stylish Dress']")).toBeVisible();
  await expect(page.locator("//a[normalize-space()='Sleeves Top and Short - Blue & Pink']")).toBeVisible();
  //click on login
  await page.locator("//a[normalize-space()='Signup / Login']").click()
  await loginPage.login('babu098@gmail.com', 'babu@123');
  //cart - after login
  await page.locator("xpath=//body[1]/header[1]/div[1]/div[1]/div[1]/div[2]/div[1]/ul[1]/li[3]/a[1]").click()
  //verfy ur product is available in cart - after login
  await expect(page.locator("//a[normalize-space()='Stylish Dress']")).toBeVisible();
  await expect(page.locator("//a[normalize-space()='Sleeves Top and Short - Blue & Pink']")).toBeVisible();

})
test('add review on the product' , async({page})=>{

  const loginPage = new logincloth(page);
  await loginPage.gotologinpage();
  await loginPage.login('babu098@gmail.com', 'babu@123');
  //product page
  await page.locator("//a[@href='/products']").click()
  // view product - tshirt
  await page.locator("//div[25]//div[1]//div[2]//ul[1]//li[1]//a[1]").click()
  //your name
  await page.fill("//input[@id='name']",'babu')
  //email
  await page.fill("//input[@id='email']",'babu9899@gmail.com')
  //review
  await page.fill("//textarea[@id='review']",'good product')
  //submit button
  await page.locator("//button[@id='button-review']").click()
  //verify thank you statement is visible
  await expect(page.locator("//span[normalize-space()='Thank you for your review.']")).toBeVisible()
  await page.waitForTimeout(5000)
  await expect(page.locator("//span[normalize-space()='Thank you for your review.']")).toHaveText('Thank you for your review.')

})
test('add to cart from recommended items', async({page})=>{

  const loginPage = new logincloth(page);
  await loginPage.gotologinpage();
  await loginPage.login('babu098@gmail.com', 'babu@123');
  //verify recommended 
  await expect(page.locator("//h2[normalize-space()='recommended items']")).toBeVisible()
  //click right arrow to find product
  await page.locator('.right.recommended-item-control').click();
  await page.locator('.item.active > div:nth-child(2) > .product-image-wrapper > .single-products > .productinfo > .btn').click();
  await page.getByRole('paragraph').filter({ hasText: 'View Cart' }).click();
  //verify
  await expect(page.locator("//a[normalize-space()='Winter Top']")).toBeVisible()
})
test('scroll up button', async({page})=>{

  const loginPage = new logincloth(page);
  await loginPage.gotologinpage();
  await loginPage.login('babu098@gmail.com', 'babu@123');
  //verify subscription
  await expect(page.locator("//h2[normalize-space()='Subscription']")).toBeVisible()
  await page.fill("//input[@id='susbscribe_email']",'liner565@gmail.com')
  await page.locator("//i[@class='fa fa-arrow-circle-o-right']").click()
  //await page.waitForTimeout(5000)
  //click on up button
  await page.locator("//i[@class='fa fa-angle-up']").click()
  await expect(page.locator("//div[@class='item active']//h2[contains(text(),'Full-Fledged practice website for Automation Engin')]")).toBeVisible()

})