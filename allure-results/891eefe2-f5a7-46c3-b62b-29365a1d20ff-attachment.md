# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Productpage.spec.js >> add prod to cart
- Location: tests\Productpage.spec.js:47:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByText('Add to cart').nth(3)
    - locator resolved to <a data-product-id="2" class="btn btn-default add-to-cart">…</a>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is not stable
  - retrying click action
    - waiting for element to be visible, enabled and stable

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
  - generic [ref=e44]:
    - img "Website for practice" [ref=e45]
    - textbox "Search Product" [ref=e46]
    - button "" [ref=e47] [cursor=pointer]:
      - generic [ref=e48]: 
  - generic [ref=e51]:
    - generic [ref=e53]:
      - heading "Category" [level=2] [ref=e54]
      - generic [ref=e55]:
        - heading " Women" [level=4] [ref=e58]:
          - link " Women" [ref=e59] [cursor=pointer]:
            - /url: "#Women"
            - generic [ref=e61]: 
            - text: Women
        - heading " Men" [level=4] [ref=e64]:
          - link " Men" [ref=e65] [cursor=pointer]:
            - /url: "#Men"
            - generic [ref=e67]: 
            - text: Men
        - heading " Kids" [level=4] [ref=e70]:
          - link " Kids" [ref=e71] [cursor=pointer]:
            - /url: "#Kids"
            - generic [ref=e73]: 
            - text: Kids
      - generic [ref=e74]:
        - heading "Brands" [level=2] [ref=e75]
        - list [ref=e77]:
          - listitem [ref=e78]:
            - link "(6) Polo" [ref=e79] [cursor=pointer]:
              - /url: /brand_products/Polo
              - generic [ref=e80]: (6)
              - text: Polo
          - listitem [ref=e81]:
            - link "(5) H&M" [ref=e82] [cursor=pointer]:
              - /url: /brand_products/H&M
              - generic [ref=e83]: (5)
              - text: H&M
          - listitem [ref=e84]:
            - link "(5) Madame" [ref=e85] [cursor=pointer]:
              - /url: /brand_products/Madame
              - generic [ref=e86]: (5)
              - text: Madame
          - listitem [ref=e87]:
            - link "(3) Mast & Harbour" [ref=e88] [cursor=pointer]:
              - /url: /brand_products/Mast & Harbour
              - generic [ref=e89]: (3)
              - text: Mast & Harbour
          - listitem [ref=e90]:
            - link "(4) Babyhug" [ref=e91] [cursor=pointer]:
              - /url: /brand_products/Babyhug
              - generic [ref=e92]: (4)
              - text: Babyhug
          - listitem [ref=e93]:
            - link "(3) Allen Solly Junior" [ref=e94] [cursor=pointer]:
              - /url: /brand_products/Allen Solly Junior
              - generic [ref=e95]: (3)
              - text: Allen Solly Junior
          - listitem [ref=e96]:
            - link "(3) Kookie Kids" [ref=e97] [cursor=pointer]:
              - /url: /brand_products/Kookie Kids
              - generic [ref=e98]: (3)
              - text: Kookie Kids
          - listitem [ref=e99]:
            - link "(5) Biba" [ref=e100] [cursor=pointer]:
              - /url: /brand_products/Biba
              - generic [ref=e101]: (5)
              - text: Biba
    - generic [ref=e103]:
      - heading "All Products" [level=2] [ref=e104]
      - generic [ref=e106]:
        - generic [ref=e107]:
          - generic [ref=e108]:
            - img "ecommerce website products" [ref=e109]
            - heading "Rs. 500" [level=2] [ref=e110]
            - paragraph [ref=e111]: Blue Top
            - generic [ref=e112] [cursor=pointer]:
              - generic [ref=e113]: 
              - text: Add to cart
          - generic [ref=e115]:
            - heading "Rs. 500" [level=2] [ref=e116]
            - paragraph [ref=e117]: Blue Top
            - generic [ref=e118] [cursor=pointer]:
              - generic [ref=e119]: 
              - text: Add to cart
        - list [ref=e121]:
          - listitem [ref=e122]:
            - link " View Product" [ref=e123] [cursor=pointer]:
              - /url: /product_details/1
              - generic [ref=e124]: 
              - text: View Product
      - generic [ref=e126]:
        - generic [ref=e127]:
          - generic [ref=e128]:
            - img "ecommerce website products" [ref=e129]
            - heading "Rs. 400" [level=2] [ref=e130]
            - paragraph [ref=e131]: Men Tshirt
            - generic [ref=e132] [cursor=pointer]:
              - generic [ref=e133]: 
              - text: Add to cart
          - generic [ref=e134]:
            - heading "Rs. 400" [level=2] [ref=e135]
            - paragraph [ref=e136]: Men Tshirt
            - generic [ref=e137] [cursor=pointer]:
              - generic [ref=e138]: 
              - text: Add to cart
        - list [ref=e140]:
          - listitem [ref=e141]:
            - link " View Product" [ref=e142] [cursor=pointer]:
              - /url: /product_details/2
              - generic [ref=e143]: 
              - text: View Product
      - generic [ref=e145]:
        - generic [ref=e146]:
          - generic [ref=e147]:
            - img "ecommerce website products" [ref=e148]
            - heading "Rs. 1000" [level=2] [ref=e149]
            - paragraph [ref=e150]: Sleeveless Dress
            - generic [ref=e151] [cursor=pointer]:
              - generic [ref=e152]: 
              - text: Add to cart
          - generic [ref=e153]:
            - heading "Rs. 1000" [level=2] [ref=e154]
            - paragraph [ref=e155]: Sleeveless Dress
            - generic [ref=e156] [cursor=pointer]:
              - generic [ref=e157]: 
              - text: Add to cart
        - list [ref=e159]:
          - listitem [ref=e160]:
            - link " View Product" [ref=e161] [cursor=pointer]:
              - /url: /product_details/3
              - generic [ref=e162]: 
              - text: View Product
      - generic [ref=e164]:
        - generic [ref=e165]:
          - generic [ref=e166]:
            - img "ecommerce website products" [ref=e167]
            - heading "Rs. 1500" [level=2] [ref=e168]
            - paragraph [ref=e169]: Stylish Dress
            - generic [ref=e170] [cursor=pointer]:
              - generic [ref=e171]: 
              - text: Add to cart
          - generic [ref=e172]:
            - heading "Rs. 1500" [level=2] [ref=e173]
            - paragraph [ref=e174]: Stylish Dress
            - generic [ref=e175] [cursor=pointer]:
              - generic [ref=e176]: 
              - text: Add to cart
        - list [ref=e178]:
          - listitem [ref=e179]:
            - link " View Product" [ref=e180] [cursor=pointer]:
              - /url: /product_details/4
              - generic [ref=e181]: 
              - text: View Product
      - generic [ref=e183]:
        - generic [ref=e184]:
          - generic [ref=e185]:
            - img "ecommerce website products" [ref=e186]
            - heading "Rs. 600" [level=2] [ref=e187]
            - paragraph [ref=e188]: Winter Top
            - generic [ref=e189] [cursor=pointer]:
              - generic [ref=e190]: 
              - text: Add to cart
          - generic [ref=e191]:
            - heading "Rs. 600" [level=2] [ref=e192]
            - paragraph [ref=e193]: Winter Top
            - generic [ref=e194] [cursor=pointer]:
              - generic [ref=e195]: 
              - text: Add to cart
        - list [ref=e197]:
          - listitem [ref=e198]:
            - link " View Product" [ref=e199] [cursor=pointer]:
              - /url: /product_details/5
              - generic [ref=e200]: 
              - text: View Product
      - generic [ref=e202]:
        - generic [ref=e203]:
          - generic [ref=e204]:
            - img "ecommerce website products" [ref=e205]
            - heading "Rs. 400" [level=2] [ref=e206]
            - paragraph [ref=e207]: Summer White Top
            - generic [ref=e208] [cursor=pointer]:
              - generic [ref=e209]: 
              - text: Add to cart
          - generic [ref=e210]:
            - heading "Rs. 400" [level=2] [ref=e211]
            - paragraph [ref=e212]: Summer White Top
            - generic [ref=e213] [cursor=pointer]:
              - generic [ref=e214]: 
              - text: Add to cart
        - list [ref=e216]:
          - listitem [ref=e217]:
            - link " View Product" [ref=e218] [cursor=pointer]:
              - /url: /product_details/6
              - generic [ref=e219]: 
              - text: View Product
      - generic [ref=e221]:
        - generic [ref=e222]:
          - generic [ref=e223]:
            - img "ecommerce website products" [ref=e224]
            - heading "Rs. 1000" [level=2] [ref=e225]
            - paragraph [ref=e226]: Madame Top For Women
            - generic [ref=e227] [cursor=pointer]:
              - generic [ref=e228]: 
              - text: Add to cart
          - generic [ref=e229]:
            - heading "Rs. 1000" [level=2] [ref=e230]
            - paragraph [ref=e231]: Madame Top For Women
            - generic [ref=e232] [cursor=pointer]:
              - generic [ref=e233]: 
              - text: Add to cart
        - list [ref=e235]:
          - listitem [ref=e236]:
            - link " View Product" [ref=e237] [cursor=pointer]:
              - /url: /product_details/7
              - generic [ref=e238]: 
              - text: View Product
      - generic [ref=e240]:
        - generic [ref=e241]:
          - generic [ref=e242]:
            - img "ecommerce website products" [ref=e243]
            - heading "Rs. 700" [level=2] [ref=e244]
            - paragraph [ref=e245]: Fancy Green Top
            - generic [ref=e246] [cursor=pointer]:
              - generic [ref=e247]: 
              - text: Add to cart
          - generic [ref=e248]:
            - heading "Rs. 700" [level=2] [ref=e249]
            - paragraph [ref=e250]: Fancy Green Top
            - generic [ref=e251] [cursor=pointer]:
              - generic [ref=e252]: 
              - text: Add to cart
        - list [ref=e254]:
          - listitem [ref=e255]:
            - link " View Product" [ref=e256] [cursor=pointer]:
              - /url: /product_details/8
              - generic [ref=e257]: 
              - text: View Product
      - generic [ref=e259]:
        - generic [ref=e260]:
          - generic [ref=e261]:
            - img "ecommerce website products" [ref=e262]
            - heading "Rs. 499" [level=2] [ref=e263]
            - paragraph [ref=e264]: Sleeves Printed Top - White
            - generic [ref=e265] [cursor=pointer]:
              - generic [ref=e266]: 
              - text: Add to cart
          - generic [ref=e267]:
            - heading "Rs. 499" [level=2] [ref=e268]
            - paragraph [ref=e269]: Sleeves Printed Top - White
            - generic [ref=e270] [cursor=pointer]:
              - generic [ref=e271]: 
              - text: Add to cart
        - list [ref=e273]:
          - listitem [ref=e274]:
            - link " View Product" [ref=e275] [cursor=pointer]:
              - /url: /product_details/11
              - generic [ref=e276]: 
              - text: View Product
      - generic [ref=e278]:
        - generic [ref=e279]:
          - generic [ref=e280]:
            - img "ecommerce website products" [ref=e281]
            - heading "Rs. 359" [level=2] [ref=e282]
            - paragraph [ref=e283]: Half Sleeves Top Schiffli Detailing - Pink
            - generic [ref=e284] [cursor=pointer]:
              - generic [ref=e285]: 
              - text: Add to cart
          - generic [ref=e286]:
            - heading "Rs. 359" [level=2] [ref=e287]
            - paragraph [ref=e288]: Half Sleeves Top Schiffli Detailing - Pink
            - generic [ref=e289] [cursor=pointer]:
              - generic [ref=e290]: 
              - text: Add to cart
        - list [ref=e292]:
          - listitem [ref=e293]:
            - link " View Product" [ref=e294] [cursor=pointer]:
              - /url: /product_details/12
              - generic [ref=e295]: 
              - text: View Product
      - generic [ref=e297]:
        - generic [ref=e298]:
          - generic [ref=e299]:
            - img "ecommerce website products" [ref=e300]
            - heading "Rs. 278" [level=2] [ref=e301]
            - paragraph [ref=e302]: Frozen Tops For Kids
            - generic [ref=e303] [cursor=pointer]:
              - generic [ref=e304]: 
              - text: Add to cart
          - generic [ref=e305]:
            - heading "Rs. 278" [level=2] [ref=e306]
            - paragraph [ref=e307]: Frozen Tops For Kids
            - generic [ref=e308] [cursor=pointer]:
              - generic [ref=e309]: 
              - text: Add to cart
        - list [ref=e311]:
          - listitem [ref=e312]:
            - link " View Product" [ref=e313] [cursor=pointer]:
              - /url: /product_details/13
              - generic [ref=e314]: 
              - text: View Product
      - generic [ref=e316]:
        - generic [ref=e317]:
          - generic [ref=e318]:
            - img "ecommerce website products"
            - heading "Rs. 679" [level=2] [ref=e319]
            - paragraph [ref=e320]: Full Sleeves Top Cherry - Pink
            - generic [ref=e321] [cursor=pointer]:
              - generic [ref=e322]: 
              - text: Add to cart
          - generic [ref=e323]:
            - heading "Rs. 679" [level=2] [ref=e324]
            - paragraph [ref=e325]: Full Sleeves Top Cherry - Pink
            - generic [ref=e326] [cursor=pointer]:
              - generic [ref=e327]: 
              - text: Add to cart
        - list [ref=e329]:
          - listitem [ref=e330]:
            - link " View Product" [ref=e331] [cursor=pointer]:
              - /url: /product_details/14
              - generic [ref=e332]: 
              - text: View Product
      - generic [ref=e334]:
        - generic [ref=e335]:
          - generic [ref=e336]:
            - img "ecommerce website products"
            - heading "Rs. 315" [level=2] [ref=e337]
            - paragraph [ref=e338]: Printed Off Shoulder Top - White
            - generic [ref=e339] [cursor=pointer]:
              - generic [ref=e340]: 
              - text: Add to cart
          - generic [ref=e341]:
            - heading "Rs. 315" [level=2] [ref=e342]
            - paragraph [ref=e343]: Printed Off Shoulder Top - White
            - generic [ref=e344] [cursor=pointer]:
              - generic [ref=e345]: 
              - text: Add to cart
        - list [ref=e347]:
          - listitem [ref=e348]:
            - link " View Product" [ref=e349] [cursor=pointer]:
              - /url: /product_details/15
              - generic [ref=e350]: 
              - text: View Product
      - generic [ref=e352]:
        - generic [ref=e353]:
          - generic [ref=e354]:
            - img "ecommerce website products"
            - heading "Rs. 478" [level=2] [ref=e355]
            - paragraph [ref=e356]: Sleeves Top and Short - Blue & Pink
            - generic [ref=e357] [cursor=pointer]:
              - generic [ref=e358]: 
              - text: Add to cart
          - generic [ref=e359]:
            - heading "Rs. 478" [level=2] [ref=e360]
            - paragraph [ref=e361]: Sleeves Top and Short - Blue & Pink
            - generic [ref=e362] [cursor=pointer]:
              - generic [ref=e363]: 
              - text: Add to cart
        - list [ref=e365]:
          - listitem [ref=e366]:
            - link " View Product" [ref=e367] [cursor=pointer]:
              - /url: /product_details/16
              - generic [ref=e368]: 
              - text: View Product
      - generic [ref=e370]:
        - generic [ref=e371]:
          - generic [ref=e372]:
            - img "ecommerce website products"
            - heading "Rs. 1200" [level=2] [ref=e373]
            - paragraph [ref=e374]: Little Girls Mr. Panda Shirt
            - generic [ref=e375] [cursor=pointer]:
              - generic [ref=e376]: 
              - text: Add to cart
          - generic [ref=e377]:
            - heading "Rs. 1200" [level=2] [ref=e378]
            - paragraph [ref=e379]: Little Girls Mr. Panda Shirt
            - generic [ref=e380] [cursor=pointer]:
              - generic [ref=e381]: 
              - text: Add to cart
        - list [ref=e383]:
          - listitem [ref=e384]:
            - link " View Product" [ref=e385] [cursor=pointer]:
              - /url: /product_details/18
              - generic [ref=e386]: 
              - text: View Product
      - generic [ref=e388]:
        - generic [ref=e389]:
          - generic [ref=e390]:
            - img "ecommerce website products"
            - heading "Rs. 1050" [level=2] [ref=e391]
            - paragraph [ref=e392]: Sleeveless Unicorn Patch Gown - Pink
            - generic [ref=e393] [cursor=pointer]:
              - generic [ref=e394]: 
              - text: Add to cart
          - generic [ref=e395]:
            - heading "Rs. 1050" [level=2] [ref=e396]
            - paragraph [ref=e397]: Sleeveless Unicorn Patch Gown - Pink
            - generic [ref=e398] [cursor=pointer]:
              - generic [ref=e399]: 
              - text: Add to cart
        - list [ref=e401]:
          - listitem [ref=e402]:
            - link " View Product" [ref=e403] [cursor=pointer]:
              - /url: /product_details/19
              - generic [ref=e404]: 
              - text: View Product
      - generic [ref=e406]:
        - generic [ref=e407]:
          - generic [ref=e408]:
            - img "ecommerce website products"
            - heading "Rs. 1190" [level=2] [ref=e409]
            - paragraph [ref=e410]: Cotton Mull Embroidered Dress
            - generic [ref=e411] [cursor=pointer]:
              - generic [ref=e412]: 
              - text: Add to cart
          - generic [ref=e413]:
            - heading "Rs. 1190" [level=2] [ref=e414]
            - paragraph [ref=e415]: Cotton Mull Embroidered Dress
            - generic [ref=e416] [cursor=pointer]:
              - generic [ref=e417]: 
              - text: Add to cart
        - list [ref=e419]:
          - listitem [ref=e420]:
            - link " View Product" [ref=e421] [cursor=pointer]:
              - /url: /product_details/20
              - generic [ref=e422]: 
              - text: View Product
      - generic [ref=e424]:
        - generic [ref=e425]:
          - generic [ref=e426]:
            - img "ecommerce website products"
            - heading "Rs. 1530" [level=2] [ref=e427]
            - paragraph [ref=e428]: Blue Cotton Indie Mickey Dress
            - generic [ref=e429] [cursor=pointer]:
              - generic [ref=e430]: 
              - text: Add to cart
          - generic [ref=e431]:
            - heading "Rs. 1530" [level=2] [ref=e432]
            - paragraph [ref=e433]: Blue Cotton Indie Mickey Dress
            - generic [ref=e434] [cursor=pointer]:
              - generic [ref=e435]: 
              - text: Add to cart
        - list [ref=e437]:
          - listitem [ref=e438]:
            - link " View Product" [ref=e439] [cursor=pointer]:
              - /url: /product_details/21
              - generic [ref=e440]: 
              - text: View Product
      - generic [ref=e442]:
        - generic [ref=e443]:
          - generic [ref=e444]:
            - img "ecommerce website products"
            - heading "Rs. 1600" [level=2] [ref=e445]
            - paragraph [ref=e446]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
            - generic [ref=e447] [cursor=pointer]:
              - generic [ref=e448]: 
              - text: Add to cart
          - generic [ref=e449]:
            - heading "Rs. 1600" [level=2] [ref=e450]
            - paragraph [ref=e451]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
            - generic [ref=e452] [cursor=pointer]:
              - generic [ref=e453]: 
              - text: Add to cart
        - list [ref=e455]:
          - listitem [ref=e456]:
            - link " View Product" [ref=e457] [cursor=pointer]:
              - /url: /product_details/22
              - generic [ref=e458]: 
              - text: View Product
      - generic [ref=e460]:
        - generic [ref=e461]:
          - generic [ref=e462]:
            - img "ecommerce website products"
            - heading "Rs. 1100" [level=2] [ref=e463]
            - paragraph [ref=e464]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
            - generic [ref=e465] [cursor=pointer]:
              - generic [ref=e466]: 
              - text: Add to cart
          - generic [ref=e467]:
            - heading "Rs. 1100" [level=2] [ref=e468]
            - paragraph [ref=e469]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
            - generic [ref=e470] [cursor=pointer]:
              - generic [ref=e471]: 
              - text: Add to cart
        - list [ref=e473]:
          - listitem [ref=e474]:
            - link " View Product" [ref=e475] [cursor=pointer]:
              - /url: /product_details/23
              - generic [ref=e476]: 
              - text: View Product
      - generic [ref=e478]:
        - generic [ref=e479]:
          - generic [ref=e480]:
            - img "ecommerce website products"
            - heading "Rs. 849" [level=2] [ref=e481]
            - paragraph [ref=e482]: Colour Blocked Shirt – Sky Blue
            - generic [ref=e483] [cursor=pointer]:
              - generic [ref=e484]: 
              - text: Add to cart
          - generic [ref=e485]:
            - heading "Rs. 849" [level=2] [ref=e486]
            - paragraph [ref=e487]: Colour Blocked Shirt – Sky Blue
            - generic [ref=e488] [cursor=pointer]:
              - generic [ref=e489]: 
              - text: Add to cart
        - list [ref=e491]:
          - listitem [ref=e492]:
            - link " View Product" [ref=e493] [cursor=pointer]:
              - /url: /product_details/24
              - generic [ref=e494]: 
              - text: View Product
      - generic [ref=e496]:
        - generic [ref=e497]:
          - generic [ref=e498]:
            - img "ecommerce website products"
            - heading "Rs. 1299" [level=2] [ref=e499]
            - paragraph [ref=e500]: Pure Cotton V-Neck T-Shirt
            - generic [ref=e501] [cursor=pointer]:
              - generic [ref=e502]: 
              - text: Add to cart
          - generic [ref=e503]:
            - heading "Rs. 1299" [level=2] [ref=e504]
            - paragraph [ref=e505]: Pure Cotton V-Neck T-Shirt
            - generic [ref=e506] [cursor=pointer]:
              - generic [ref=e507]: 
              - text: Add to cart
        - list [ref=e509]:
          - listitem [ref=e510]:
            - link " View Product" [ref=e511] [cursor=pointer]:
              - /url: /product_details/28
              - generic [ref=e512]: 
              - text: View Product
      - generic [ref=e514]:
        - generic [ref=e515]:
          - generic [ref=e516]:
            - img "ecommerce website products"
            - heading "Rs. 1000" [level=2] [ref=e517]
            - paragraph [ref=e518]: Green Side Placket Detail T-Shirt
            - generic [ref=e519] [cursor=pointer]:
              - generic [ref=e520]: 
              - text: Add to cart
          - generic [ref=e521]:
            - heading "Rs. 1000" [level=2] [ref=e522]
            - paragraph [ref=e523]: Green Side Placket Detail T-Shirt
            - generic [ref=e524] [cursor=pointer]:
              - generic [ref=e525]: 
              - text: Add to cart
        - list [ref=e527]:
          - listitem [ref=e528]:
            - link " View Product" [ref=e529] [cursor=pointer]:
              - /url: /product_details/29
              - generic [ref=e530]: 
              - text: View Product
      - generic [ref=e532]:
        - generic [ref=e533]:
          - generic [ref=e534]:
            - img "ecommerce website products"
            - heading "Rs. 1500" [level=2] [ref=e535]
            - paragraph [ref=e536]: Premium Polo T-Shirts
            - generic [ref=e537] [cursor=pointer]:
              - generic [ref=e538]: 
              - text: Add to cart
          - generic [ref=e539]:
            - heading "Rs. 1500" [level=2] [ref=e540]
            - paragraph [ref=e541]: Premium Polo T-Shirts
            - generic [ref=e542] [cursor=pointer]:
              - generic [ref=e543]: 
              - text: Add to cart
        - list [ref=e545]:
          - listitem [ref=e546]:
            - link " View Product" [ref=e547] [cursor=pointer]:
              - /url: /product_details/30
              - generic [ref=e548]: 
              - text: View Product
      - generic [ref=e550]:
        - generic [ref=e551]:
          - generic [ref=e552]:
            - img "ecommerce website products"
            - heading "Rs. 850" [level=2] [ref=e553]
            - paragraph [ref=e554]: Pure Cotton Neon Green Tshirt
            - generic [ref=e555] [cursor=pointer]:
              - generic [ref=e556]: 
              - text: Add to cart
          - generic [ref=e557]:
            - heading "Rs. 850" [level=2] [ref=e558]
            - paragraph [ref=e559]: Pure Cotton Neon Green Tshirt
            - generic [ref=e560] [cursor=pointer]:
              - generic [ref=e561]: 
              - text: Add to cart
        - list [ref=e563]:
          - listitem [ref=e564]:
            - link " View Product" [ref=e565] [cursor=pointer]:
              - /url: /product_details/31
              - generic [ref=e566]: 
              - text: View Product
      - generic [ref=e568]:
        - generic [ref=e569]:
          - generic [ref=e570]:
            - img "ecommerce website products"
            - heading "Rs. 799" [level=2] [ref=e571]
            - paragraph [ref=e572]: Soft Stretch Jeans
            - generic [ref=e573] [cursor=pointer]:
              - generic [ref=e574]: 
              - text: Add to cart
          - generic [ref=e575]:
            - heading "Rs. 799" [level=2] [ref=e576]
            - paragraph [ref=e577]: Soft Stretch Jeans
            - generic [ref=e578] [cursor=pointer]:
              - generic [ref=e579]: 
              - text: Add to cart
        - list [ref=e581]:
          - listitem [ref=e582]:
            - link " View Product" [ref=e583] [cursor=pointer]:
              - /url: /product_details/33
              - generic [ref=e584]: 
              - text: View Product
      - generic [ref=e586]:
        - generic [ref=e587]:
          - generic [ref=e588]:
            - img "ecommerce website products"
            - heading "Rs. 1200" [level=2] [ref=e589]
            - paragraph [ref=e590]: Regular Fit Straight Jeans
            - generic [ref=e591] [cursor=pointer]:
              - generic [ref=e592]: 
              - text: Add to cart
          - generic [ref=e593]:
            - heading "Rs. 1200" [level=2] [ref=e594]
            - paragraph [ref=e595]: Regular Fit Straight Jeans
            - generic [ref=e596] [cursor=pointer]:
              - generic [ref=e597]: 
              - text: Add to cart
        - list [ref=e599]:
          - listitem [ref=e600]:
            - link " View Product" [ref=e601] [cursor=pointer]:
              - /url: /product_details/35
              - generic [ref=e602]: 
              - text: View Product
      - generic [ref=e604]:
        - generic [ref=e605]:
          - generic [ref=e606]:
            - img "ecommerce website products"
            - heading "Rs. 1400" [level=2] [ref=e607]
            - paragraph [ref=e608]: Grunt Blue Slim Fit Jeans
            - generic [ref=e609] [cursor=pointer]:
              - generic [ref=e610]: 
              - text: Add to cart
          - generic [ref=e611]:
            - heading "Rs. 1400" [level=2] [ref=e612]
            - paragraph [ref=e613]: Grunt Blue Slim Fit Jeans
            - generic [ref=e614] [cursor=pointer]:
              - generic [ref=e615]: 
              - text: Add to cart
        - list [ref=e617]:
          - listitem [ref=e618]:
            - link " View Product" [ref=e619] [cursor=pointer]:
              - /url: /product_details/37
              - generic [ref=e620]: 
              - text: View Product
      - generic [ref=e622]:
        - generic [ref=e623]:
          - generic [ref=e624]:
            - img "ecommerce website products"
            - heading "Rs. 2300" [level=2] [ref=e625]
            - paragraph [ref=e626]: Rose Pink Embroidered Maxi Dress
            - generic [ref=e627] [cursor=pointer]:
              - generic [ref=e628]: 
              - text: Add to cart
          - generic [ref=e629]:
            - heading "Rs. 2300" [level=2] [ref=e630]
            - paragraph [ref=e631]: Rose Pink Embroidered Maxi Dress
            - generic [ref=e632] [cursor=pointer]:
              - generic [ref=e633]: 
              - text: Add to cart
        - list [ref=e635]:
          - listitem [ref=e636]:
            - link " View Product" [ref=e637] [cursor=pointer]:
              - /url: /product_details/38
              - generic [ref=e638]: 
              - text: View Product
      - generic [ref=e640]:
        - generic [ref=e641]:
          - generic [ref=e642]:
            - img "ecommerce website products"
            - heading "Rs. 3000" [level=2] [ref=e643]
            - paragraph [ref=e644]: Cotton Silk Hand Block Print Saree
            - generic [ref=e645] [cursor=pointer]:
              - generic [ref=e646]: 
              - text: Add to cart
          - generic [ref=e647]:
            - heading "Rs. 3000" [level=2] [ref=e648]
            - paragraph [ref=e649]: Cotton Silk Hand Block Print Saree
            - generic [ref=e650] [cursor=pointer]:
              - generic [ref=e651]: 
              - text: Add to cart
        - list [ref=e653]:
          - listitem [ref=e654]:
            - link " View Product" [ref=e655] [cursor=pointer]:
              - /url: /product_details/39
              - generic [ref=e656]: 
              - text: View Product
      - generic [ref=e658]:
        - generic [ref=e659]:
          - generic [ref=e660]:
            - img "ecommerce website products"
            - heading "Rs. 3500" [level=2] [ref=e661]
            - paragraph [ref=e662]: Rust Red Linen Saree
            - generic [ref=e663] [cursor=pointer]:
              - generic [ref=e664]: 
              - text: Add to cart
          - generic [ref=e665]:
            - heading "Rs. 3500" [level=2] [ref=e666]
            - paragraph [ref=e667]: Rust Red Linen Saree
            - generic [ref=e668] [cursor=pointer]:
              - generic [ref=e669]: 
              - text: Add to cart
        - list [ref=e671]:
          - listitem [ref=e672]:
            - link " View Product" [ref=e673] [cursor=pointer]:
              - /url: /product_details/40
              - generic [ref=e674]: 
              - text: View Product
      - generic [ref=e676]:
        - generic [ref=e677]:
          - generic [ref=e678]:
            - img "ecommerce website products"
            - heading "Rs. 5000" [level=2] [ref=e679]
            - paragraph [ref=e680]: Beautiful Peacock Blue Cotton Linen Saree
            - generic [ref=e681] [cursor=pointer]:
              - generic [ref=e682]: 
              - text: Add to cart
          - generic [ref=e683]:
            - heading "Rs. 5000" [level=2] [ref=e684]
            - paragraph [ref=e685]: Beautiful Peacock Blue Cotton Linen Saree
            - generic [ref=e686] [cursor=pointer]:
              - generic [ref=e687]: 
              - text: Add to cart
        - list [ref=e689]:
          - listitem [ref=e690]:
            - link " View Product" [ref=e691] [cursor=pointer]:
              - /url: /product_details/41
              - generic [ref=e692]: 
              - text: View Product
      - generic [ref=e694]:
        - generic [ref=e695]:
          - generic [ref=e696]:
            - img "ecommerce website products"
            - heading "Rs. 1400" [level=2] [ref=e697]
            - paragraph [ref=e698]: Lace Top For Women
            - generic [ref=e699] [cursor=pointer]:
              - generic [ref=e700]: 
              - text: Add to cart
          - generic [ref=e701]:
            - heading "Rs. 1400" [level=2] [ref=e702]
            - paragraph [ref=e703]: Lace Top For Women
            - generic [ref=e704] [cursor=pointer]:
              - generic [ref=e705]: 
              - text: Add to cart
        - list [ref=e707]:
          - listitem [ref=e708]:
            - link " View Product" [ref=e709] [cursor=pointer]:
              - /url: /product_details/42
              - generic [ref=e710]: 
              - text: View Product
      - generic [ref=e712]:
        - generic [ref=e713]:
          - generic [ref=e714]:
            - img "ecommerce website products"
            - heading "Rs. 1389" [level=2] [ref=e715]
            - paragraph [ref=e716]: GRAPHIC DESIGN MEN T SHIRT - BLUE
            - generic [ref=e717] [cursor=pointer]:
              - generic [ref=e718]: 
              - text: Add to cart
          - generic [ref=e719]:
            - heading "Rs. 1389" [level=2] [ref=e720]
            - paragraph [ref=e721]: GRAPHIC DESIGN MEN T SHIRT - BLUE
            - generic [ref=e722] [cursor=pointer]:
              - generic [ref=e723]: 
              - text: Add to cart
        - list [ref=e725]:
          - listitem [ref=e726]:
            - link " View Product" [ref=e727] [cursor=pointer]:
              - /url: /product_details/43
              - generic [ref=e728]: 
              - text: View Product
  - contentinfo [ref=e729]:
    - generic [ref=e734]:
      - heading "Subscription" [level=2] [ref=e735]
      - generic [ref=e736]:
        - textbox "Your email address" [ref=e737]
        - button "" [ref=e738] [cursor=pointer]:
          - generic [ref=e739]: 
        - paragraph [ref=e740]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e744]: Copyright © 2021 All rights reserved
  - text: 
```

# Test source

```ts
  1   | import {test,expect} from '@playwright/test';
  2   | import {logincloth} from './pages/logincloth';
  3   | 
  4   | test.skip('verify product details', async ({page})=>{
  5   | 
  6   |     const loginPage = new logincloth(page);
  7   |     await loginPage.gotologinpage();
  8   |     await loginPage.login('babu098@gmail.com', 'babu@123');
  9   |     //click on product
  10  |     await page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[2]/a').click();
  11  |     //serach is visible
  12  |     await expect(page.locator('//*[@id="search_product"]')).toBeVisible();
  13  |     //click on view prod for 1st 
  14  |     await page.locator("a[href='/product_details/1']").click();
  15  |     //prod name
  16  |     await expect(page.locator("//h2[normalize-space()='Blue Top']")).toHaveText('Blue Top');
  17  |     //add 2 
  18  |     await page.locator('//*[@id="quantity"]').fill('2');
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
> 61  |   await page.getByText('Add to cart').nth(3).click();
      |                                              ^ Error: locator.click: Test timeout of 30000ms exceeded.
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
```