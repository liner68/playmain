# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: playmain.spec.js >> auth simulator,valid id and pass
- Location: tests\playmain.spec.js:332:6

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('button', { name: 'Auth username' })

```

# Test source

```ts
  238 |     
  239 | 
  240 | })
  241 | test("shadow dom", async({page})=>{
  242 | 
  243 |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1")
  244 |     //sec 12
  245 |     await page.click("//span[normalize-space()='Shadow DOM']")
  246 |     //for shadow dom we cannot use xpath so we need to use css to locate element
  247 |     await page.fill("#shadow-input","testing")
  248 |     await page.click("#shadow-btn")
  249 | 
  250 | 
  251 | })
  252 | 
  253 | test("drag and drop",async({page})=>{
  254 | 
  255 |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1")
  256 |     await expect(page.locator("//span[normalize-space()='Drag & Drop']")).toBeVisible()
  257 |     const source = page.locator("//div[@id='drag-source']")
  258 |     const des= page.locator("//div[@id='drop-zone']")
  259 |     await source.dragTo(des)
  260 | })
  261 | 
  262 | test("hover and tool tip", async({page})=>{
  263 | 
  264 |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1")
  265 |     //hover mr
  266 |     await page.locator("//button[@id='hover-menu-trigger']").hover()
  267 |     //info on mouse tool tip
  268 |     await page.locator("//span[@id='tooltip-trigger']").hover()
  269 | 
  270 | })
  271 | 
  272 | test("file upload",async({page})=>{
  273 | 
  274 |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1")
  275 |     //file
  276 |     await page.locator("//span[normalize-space()='File Upload']").click()
  277 |     await page.locator("//input[@id='file-upload']").setInputFiles(
  278 |         path.resolve(process.cwd(), "tests", "Ranjith_QA_latest_v2.pdf")
  279 |     )
  280 |     await expect(page.locator("//*[text()='Ranjith_QA_latest_v2.pdf']")).toHaveText("Ranjith_QA_latest_v2.pdf")
  281 | })
  282 | 
  283 | test("download",async({page})=>{
  284 | 
  285 |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1")
  286 |     //click on download 
  287 |     await page.click("//span[normalize-space()='Download']")
  288 |     await page.click("//button[@id='download-btn']")
  289 |     //asert
  290 |     await expect(page.locator("//p[normalize-space()='Download triggered: practice.txt']")).toHaveText("Download triggered: practice.txt")
  291 |     
  292 | })
  293 | 
  294 | test("hidden element",async({page})=>{
  295 | 
  296 |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1")
  297 |     //click on download 
  298 |     await page.click("//span[normalize-space()='Hidden Elements']")
  299 |     await page.click("//button[@id='reveal-btn']")
  300 |     //asert
  301 |     await expect(page.locator("//p[normalize-space()='Previously hidden element is now visible!']")).toHaveText("Previously hidden element is now visible!")
  302 |     
  303 |     
  304 | })
  305 | 
  306 | test("tab switch", async ({ page }) => {
  307 | 
  308 |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1");
  309 | 
  310 |     // Click Multiple Windows
  311 |     await page.click("//span[normalize-space()='Multiple Windows']");
  312 | 
  313 |     // Open and capture the new tab
  314 |     const [newPage] = await Promise.all([
  315 |         page.waitForEvent('popup'),
  316 |         page.click("//button[@id='open-window-btn']")
  317 |     ]);
  318 | 
  319 |     // Verify the new tab
  320 |     await newPage.waitForLoadState();
  321 | 
  322 |     // Return to the original tab
  323 |     await page.bringToFront();
  324 | 
  325 |     // Assert on the original page
  326 |     await expect(
  327 |         page.locator("//p[normalize-space()='New window/tab opened']")
  328 |     ).toHaveText("New window/tab opened");
  329 | 
  330 | });
  331 | 
  332 | test.only("auth simulator,valid id and pass", async({page})=>{
  333 | 
  334 |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1");
  335 |     //sec 21
  336 |     await expect(page.locator("//span[normalize-space()='Authentication Simulation']")).toBeVisible()
  337 |     //uname
> 338 |     await page.getByRole("button",{name :"Auth username"}).fill("admin")
      |                                                            ^ Error: locator.fill: Target page, context or browser has been closed
  339 |     //pass
  340 |     await page.getByRole("button",{name:"Auth password"}).fill("admin123")
  341 | })
```