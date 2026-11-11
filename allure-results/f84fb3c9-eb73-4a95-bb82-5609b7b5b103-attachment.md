# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: playmain.spec.js >> dynamic
- Location: tests\playmain.spec.js:126:6

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('button', { name: 'Click to make me disappear' })

```

# Test source

```ts
  37  |     await expect(page.locator("//h2[normalize-space()='Section 2: Button Interactions']")).toBeVisible()
  38  |     //no click
  39  |     await expect(page.locator("//p[normalize-space()='No click yet']")).toBeVisible()
  40  |     //single click
  41  |     await page.locator("//button[@id='single-click-btn']").click()
  42  |     //singlr clicked text
  43  |     await expect(page.locator("//p[normalize-space()='Single clicked!']")).toBeVisible()
  44  |     //no db click
  45  |     await expect(page.locator("//p[normalize-space()='Not double-clicked']")).toBeVisible()
  46  |     //db click
  47  |     await page.locator("//button[@id='double-click-btn']").dblclick()
  48  |     //db clicked text
  49  |     await expect(page.locator("//p[normalize-space()='Double clicked!']")).toBeVisible()
  50  |     //no right click
  51  |     await expect(page.locator("//p[normalize-space()='Not right-clicked']")).toBeVisible()
  52  |     //right click
  53  |     await page.locator("//button[@id='right-click-btn']").click({button:'right'})
  54  |     //right clicked text
  55  |     await expect(page.locator("//p[normalize-space()='Right click captured (context menu blocked)']")).toBeVisible()
  56  |     //always btn visible
  57  |     await expect(page.locator("//button[@id='disabled-btn']")).toBeVisible()
  58  |     //start 3 sec btn
  59  |     await page.locator("//button[@id='start-delay-btn']").click()
  60  |     //enable after 3 sec
  61  |     await expect(page.locator("//button[@id='delayed-enable-btn']")).toBeVisible()
  62  |     // now enabled vis
  63  |     await expect(page.locator("//*[text()='Now Enabled']")).toBeVisible()
  64  |     //click on now
  65  |     await page.locator("//*[text()='Now Enabled']").click()
  66  |     //org lable
  67  |     await page.locator("//button[@id='relabel-btn']").click()
  68  |     //org lable to clicked lable
  69  |     await page.locator("//*[text()='Clicked Label']").click()
  70  |     //back to org
  71  |     await expect(page.locator("//button[@id='relabel-btn']")).toBeVisible()
  72  | })
  73  | 
  74  | test("checkbox/radio", async({page})=>{
  75  | 
  76  |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1")
  77  |     //start parc button
  78  |     await page.locator("//a[contains(text(),'Start practising ↓')]").click()
  79  |     //section 3
  80  |     await expect(page.locator("//h2[normalize-space()='Section 3: Checkboxes & Radio Buttons']")).toBeVisible()
  81  |     //if checked , uncheck all the options
  82  |     await page.locator("//input[@id='select-all']").uncheck()
  83  |     //check option a
  84  |     await page.locator("//input[@id='check-a']").check()
  85  |     //option c
  86  |     await page.locator("//input[@id='check-c']").check()
  87  |     // select all
  88  |     await page.locator("//input[@id='select-all']").check()
  89  |     //uncheck all
  90  |     await page.locator("//input[@id='select-all']").uncheck()
  91  | 
  92  |     //radio is not selected
  93  |     await expect(page.locator("//p[@data-testid='radio-result']")).toBeVisible()
  94  |     //choce 1
  95  |     await page.locator("//input[@id='radio-1']").check()
  96  |     // check to see hidden text
  97  |     await page.getByTestId("reveal-checkbox").check()
  98  |     //
  99  |     await expect(page.locator("//p[normalize-space()='Hidden text is now visible!']")).toBeVisible()
  100 | })
  101 | 
  102 | test("dropdowns", async({page})=>{
  103 |  
  104 |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1")
  105 |     //start parc button
  106 |     await page.locator("//a[contains(text(),'Start practising ↓')]").click()
  107 |     await page.locator("//main//li[4]//a[1]").click()
  108 |     //section 4
  109 |     await expect(page.locator("//h2[normalize-space()='Section 4: Dropdowns']")).toBeVisible()
  110 |     //selected none
  111 |     await expect(page.locator("//p[@data-testid='standard-select-result']")).toHaveText("Selected: none")
  112 |     //standard select
  113 |     await page.locator("//select[@id='standard-select']").selectOption("Red")
  114 |     // multi-select
  115 |     await page.locator("//select[@id='multi-select']").selectOption(["java", "python"])
  116 |     //cust
  117 |     const customDropdown = page.getByTestId("custom-dropdown-toggle").locator("..")
  118 |     await customDropdown.getByTestId("custom-dropdown-toggle").click()
  119 |     await customDropdown.getByTestId("custom-option-alpha").click()
  120 |     //dynamic
  121 |     await page.locator("//select[@id='dynamic-select']").selectOption("Playwright")
  122 |      
  123 | 
  124 | })
  125 | 
  126 | test.only("dynamic",async({page})=>{
  127 | 
  128 |     await page.goto("https://www.sreenidhirajakrishnan.com/practice?fbclid=PAT01DUAVJIWtleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp7KAZfabzOWLi96ZFkmRw5lg6fv_gYD0cX_uKErD3z_BEKjfNLUVaad_HwqA_aem_GZu5Z8gyiObWr5vGpJmdQg#section-1")
  129 |     // dynamic conte
  130 |     await page.locator("//span[normalize-space()='Dynamic Content']").click()
  131 |     await expect(page.locator("//h2[normalize-space()='Section 6: Dynamic Content']")).toBeVisible()
  132 |     //wait ele delay text
  133 |     //await expect.soft(page.locator("//p[normalize-space()='Waiting for delayed element...']")).toBeVisible()
  134 |     //after 2 sec new text appears
  135 |     await expect(page.locator("//*[text()='I appeared after 2 seconds']")).toBeVisible()
  136 |     //disapper button
> 137 |     await page.getByRole("button",{name : 'Click to make me disappear'}).click()
      |                                                                          ^ Error: locator.click: Target page, context or browser has been closed
  138 |     //expect original text
  139 |     await expect(page.locator("//p[normalize-space()='Original text']")).toHaveText("Original text")
  140 |     //change text button appers
  141 |     await page.locator("//button[@id='change-text-btn']").click()
  142 |     //text changes
  143 |     await page.locator("//*[text()='Text has changed!']").toHaveText("Text has changed!")
  144 | 
  145 | })
```