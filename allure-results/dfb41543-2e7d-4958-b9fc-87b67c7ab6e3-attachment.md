# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Productpage.spec.js >> verify product quantity in cart
- Location: tests\Productpage.spec.js:88:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: expect.toHaveText: Target page, context or browser has been closed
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
            - img "ecommerce website products"
            - heading "Rs. 500" [level=2] [ref=e109]
            - paragraph [ref=e110]: Blue Top
            - generic [ref=e111] [cursor=pointer]:
              - generic [ref=e112]: 
              - text: Add to cart
          - generic [ref=e113]:
            - heading "Rs. 500" [level=2] [ref=e114]
            - paragraph [ref=e115]: Blue Top
            - generic [ref=e116] [cursor=pointer]:
              - generic [ref=e117]: 
              - text: Add to cart
        - list [ref=e119]:
          - listitem [ref=e120]:
            - link " View Product" [ref=e121] [cursor=pointer]:
              - /url: /product_details/1
              - generic [ref=e122]: 
              - text: View Product
      - generic [ref=e124]:
        - generic [ref=e125]:
          - generic [ref=e126]:
            - img "ecommerce website products"
            - heading "Rs. 400" [level=2] [ref=e127]
            - paragraph [ref=e128]: Men Tshirt
            - generic [ref=e129] [cursor=pointer]:
              - generic [ref=e130]: 
              - text: Add to cart
          - generic [ref=e131]:
            - heading "Rs. 400" [level=2] [ref=e132]
            - paragraph [ref=e133]: Men Tshirt
            - generic [ref=e134] [cursor=pointer]:
              - generic [ref=e135]: 
              - text: Add to cart
        - list [ref=e137]:
          - listitem [ref=e138]:
            - link " View Product" [ref=e139] [cursor=pointer]:
              - /url: /product_details/2
              - generic [ref=e140]: 
              - text: View Product
      - generic [ref=e142]:
        - generic [ref=e143]:
          - generic [ref=e144]:
            - img "ecommerce website products"
            - heading "Rs. 1000" [level=2] [ref=e145]
            - paragraph [ref=e146]: Sleeveless Dress
            - generic [ref=e147] [cursor=pointer]:
              - generic [ref=e148]: 
              - text: Add to cart
          - generic [ref=e149]:
            - heading "Rs. 1000" [level=2] [ref=e150]
            - paragraph [ref=e151]: Sleeveless Dress
            - generic [ref=e152] [cursor=pointer]:
              - generic [ref=e153]: 
              - text: Add to cart
        - list [ref=e155]:
          - listitem [ref=e156]:
            - link " View Product" [ref=e157] [cursor=pointer]:
              - /url: /product_details/3
              - generic [ref=e158]: 
              - text: View Product
      - generic [ref=e160]:
        - generic [ref=e161]:
          - generic [ref=e162]:
            - img "ecommerce website products"
            - heading "Rs. 1500" [level=2] [ref=e163]
            - paragraph [ref=e164]: Stylish Dress
            - generic [ref=e165] [cursor=pointer]:
              - generic [ref=e166]: 
              - text: Add to cart
          - generic [ref=e167]:
            - heading "Rs. 1500" [level=2] [ref=e168]
            - paragraph [ref=e169]: Stylish Dress
            - generic [ref=e170] [cursor=pointer]:
              - generic [ref=e171]: 
              - text: Add to cart
        - list [ref=e173]:
          - listitem [ref=e174]:
            - link " View Product" [ref=e175] [cursor=pointer]:
              - /url: /product_details/4
              - generic [ref=e176]: 
              - text: View Product
      - generic [ref=e178]:
        - generic [ref=e179]:
          - generic [ref=e180]:
            - img "ecommerce website products"
            - heading "Rs. 600" [level=2] [ref=e181]
            - paragraph [ref=e182]: Winter Top
            - generic [ref=e183] [cursor=pointer]:
              - generic [ref=e184]: 
              - text: Add to cart
          - generic [ref=e185]:
            - heading "Rs. 600" [level=2] [ref=e186]
            - paragraph [ref=e187]: Winter Top
            - generic [ref=e188] [cursor=pointer]:
              - generic [ref=e189]: 
              - text: Add to cart
        - list [ref=e191]:
          - listitem [ref=e192]:
            - link " View Product" [ref=e193] [cursor=pointer]:
              - /url: /product_details/5
              - generic [ref=e194]: 
              - text: View Product
      - generic [ref=e196]:
        - generic [ref=e197]:
          - generic [ref=e198]:
            - img "ecommerce website products"
            - heading "Rs. 400" [level=2] [ref=e199]
            - paragraph [ref=e200]: Summer White Top
            - generic [ref=e201] [cursor=pointer]:
              - generic [ref=e202]: 
              - text: Add to cart
          - generic [ref=e203]:
            - heading "Rs. 400" [level=2] [ref=e204]
            - paragraph [ref=e205]: Summer White Top
            - generic [ref=e206] [cursor=pointer]:
              - generic [ref=e207]: 
              - text: Add to cart
        - list [ref=e209]:
          - listitem [ref=e210]:
            - link " View Product" [ref=e211] [cursor=pointer]:
              - /url: /product_details/6
              - generic [ref=e212]: 
              - text: View Product
      - generic [ref=e214]:
        - generic [ref=e215]:
          - generic [ref=e216]:
            - img "ecommerce website products"
            - heading "Rs. 1000" [level=2] [ref=e217]
            - paragraph [ref=e218]: Madame Top For Women
            - generic [ref=e219] [cursor=pointer]:
              - generic [ref=e220]: 
              - text: Add to cart
          - generic [ref=e221]:
            - heading "Rs. 1000" [level=2] [ref=e222]
            - paragraph [ref=e223]: Madame Top For Women
            - generic [ref=e224] [cursor=pointer]:
              - generic [ref=e225]: 
              - text: Add to cart
        - list [ref=e227]:
          - listitem [ref=e228]:
            - link " View Product" [ref=e229] [cursor=pointer]:
              - /url: /product_details/7
              - generic [ref=e230]: 
              - text: View Product
      - generic [ref=e232]:
        - generic [ref=e233]:
          - generic [ref=e234]:
            - img "ecommerce website products"
            - heading "Rs. 700" [level=2] [ref=e235]
            - paragraph [ref=e236]: Fancy Green Top
            - generic [ref=e237] [cursor=pointer]:
              - generic [ref=e238]: 
              - text: Add to cart
          - generic [ref=e239]:
            - heading "Rs. 700" [level=2] [ref=e240]
            - paragraph [ref=e241]: Fancy Green Top
            - generic [ref=e242] [cursor=pointer]:
              - generic [ref=e243]: 
              - text: Add to cart
        - list [ref=e245]:
          - listitem [ref=e246]:
            - link " View Product" [ref=e247] [cursor=pointer]:
              - /url: /product_details/8
              - generic [ref=e248]: 
              - text: View Product
      - generic [ref=e250]:
        - generic [ref=e251]:
          - generic [ref=e252]:
            - img "ecommerce website products"
            - heading "Rs. 499" [level=2] [ref=e253]
            - paragraph [ref=e254]: Sleeves Printed Top - White
            - generic [ref=e255] [cursor=pointer]:
              - generic [ref=e256]: 
              - text: Add to cart
          - generic [ref=e257]:
            - heading "Rs. 499" [level=2] [ref=e258]
            - paragraph [ref=e259]: Sleeves Printed Top - White
            - generic [ref=e260] [cursor=pointer]:
              - generic [ref=e261]: 
              - text: Add to cart
        - list [ref=e263]:
          - listitem [ref=e264]:
            - link " View Product" [ref=e265] [cursor=pointer]:
              - /url: /product_details/11
              - generic [ref=e266]: 
              - text: View Product
      - generic [ref=e268]:
        - generic [ref=e269]:
          - generic [ref=e270]:
            - img "ecommerce website products"
            - heading "Rs. 359" [level=2] [ref=e271]
            - paragraph [ref=e272]: Half Sleeves Top Schiffli Detailing - Pink
            - generic [ref=e273] [cursor=pointer]:
              - generic [ref=e274]: 
              - text: Add to cart
          - generic [ref=e275]:
            - heading "Rs. 359" [level=2] [ref=e276]
            - paragraph [ref=e277]: Half Sleeves Top Schiffli Detailing - Pink
            - generic [ref=e278] [cursor=pointer]:
              - generic [ref=e279]: 
              - text: Add to cart
        - list [ref=e281]:
          - listitem [ref=e282]:
            - link " View Product" [ref=e283] [cursor=pointer]:
              - /url: /product_details/12
              - generic [ref=e284]: 
              - text: View Product
      - generic [ref=e286]:
        - generic [ref=e287]:
          - generic [ref=e288]:
            - img "ecommerce website products"
            - heading "Rs. 278" [level=2] [ref=e289]
            - paragraph [ref=e290]: Frozen Tops For Kids
            - generic [ref=e291] [cursor=pointer]:
              - generic [ref=e292]: 
              - text: Add to cart
          - generic [ref=e293]:
            - heading "Rs. 278" [level=2] [ref=e294]
            - paragraph [ref=e295]: Frozen Tops For Kids
            - generic [ref=e296] [cursor=pointer]:
              - generic [ref=e297]: 
              - text: Add to cart
        - list [ref=e299]:
          - listitem [ref=e300]:
            - link " View Product" [ref=e301] [cursor=pointer]:
              - /url: /product_details/13
              - generic [ref=e302]: 
              - text: View Product
      - generic [ref=e304]:
        - generic [ref=e305]:
          - generic [ref=e306]:
            - img "ecommerce website products"
            - heading "Rs. 679" [level=2] [ref=e307]
            - paragraph [ref=e308]: Full Sleeves Top Cherry - Pink
            - generic [ref=e309] [cursor=pointer]:
              - generic [ref=e310]: 
              - text: Add to cart
          - generic [ref=e311]:
            - heading "Rs. 679" [level=2] [ref=e312]
            - paragraph [ref=e313]: Full Sleeves Top Cherry - Pink
            - generic [ref=e314] [cursor=pointer]:
              - generic [ref=e315]: 
              - text: Add to cart
        - list [ref=e317]:
          - listitem [ref=e318]:
            - link " View Product" [ref=e319] [cursor=pointer]:
              - /url: /product_details/14
              - generic [ref=e320]: 
              - text: View Product
      - generic [ref=e322]:
        - generic [ref=e323]:
          - generic [ref=e324]:
            - img "ecommerce website products"
            - heading "Rs. 315" [level=2] [ref=e325]
            - paragraph [ref=e326]: Printed Off Shoulder Top - White
            - generic [ref=e327] [cursor=pointer]:
              - generic [ref=e328]: 
              - text: Add to cart
          - generic [ref=e329]:
            - heading "Rs. 315" [level=2] [ref=e330]
            - paragraph [ref=e331]: Printed Off Shoulder Top - White
            - generic [ref=e332] [cursor=pointer]:
              - generic [ref=e333]: 
              - text: Add to cart
        - list [ref=e335]:
          - listitem [ref=e336]:
            - link " View Product" [ref=e337] [cursor=pointer]:
              - /url: /product_details/15
              - generic [ref=e338]: 
              - text: View Product
      - generic [ref=e340]:
        - generic [ref=e341]:
          - generic [ref=e342]:
            - img "ecommerce website products"
            - heading "Rs. 478" [level=2] [ref=e343]
            - paragraph [ref=e344]: Sleeves Top and Short - Blue & Pink
            - generic [ref=e345] [cursor=pointer]:
              - generic [ref=e346]: 
              - text: Add to cart
          - generic [ref=e347]:
            - heading "Rs. 478" [level=2] [ref=e348]
            - paragraph [ref=e349]: Sleeves Top and Short - Blue & Pink
            - generic [ref=e350] [cursor=pointer]:
              - generic [ref=e351]: 
              - text: Add to cart
        - list [ref=e353]:
          - listitem [ref=e354]:
            - link " View Product" [ref=e355] [cursor=pointer]:
              - /url: /product_details/16
              - generic [ref=e356]: 
              - text: View Product
      - generic [ref=e358]:
        - generic [ref=e359]:
          - generic [ref=e360]:
            - img "ecommerce website products"
            - heading "Rs. 1200" [level=2] [ref=e361]
            - paragraph [ref=e362]: Little Girls Mr. Panda Shirt
            - generic [ref=e363] [cursor=pointer]:
              - generic [ref=e364]: 
              - text: Add to cart
          - generic [ref=e365]:
            - heading "Rs. 1200" [level=2] [ref=e366]
            - paragraph [ref=e367]: Little Girls Mr. Panda Shirt
            - generic [ref=e368] [cursor=pointer]:
              - generic [ref=e369]: 
              - text: Add to cart
        - list [ref=e371]:
          - listitem [ref=e372]:
            - link " View Product" [ref=e373] [cursor=pointer]:
              - /url: /product_details/18
              - generic [ref=e374]: 
              - text: View Product
      - generic [ref=e376]:
        - generic [ref=e377]:
          - generic [ref=e378]:
            - img "ecommerce website products"
            - heading "Rs. 1050" [level=2] [ref=e379]
            - paragraph [ref=e380]: Sleeveless Unicorn Patch Gown - Pink
            - generic [ref=e381] [cursor=pointer]:
              - generic [ref=e382]: 
              - text: Add to cart
          - generic [ref=e383]:
            - heading "Rs. 1050" [level=2] [ref=e384]
            - paragraph [ref=e385]: Sleeveless Unicorn Patch Gown - Pink
            - generic [ref=e386] [cursor=pointer]:
              - generic [ref=e387]: 
              - text: Add to cart
        - list [ref=e389]:
          - listitem [ref=e390]:
            - link " View Product" [ref=e391] [cursor=pointer]:
              - /url: /product_details/19
              - generic [ref=e392]: 
              - text: View Product
      - generic [ref=e394]:
        - generic [ref=e395]:
          - generic [ref=e396]:
            - img "ecommerce website products"
            - heading "Rs. 1190" [level=2] [ref=e397]
            - paragraph [ref=e398]: Cotton Mull Embroidered Dress
            - generic [ref=e399] [cursor=pointer]:
              - generic [ref=e400]: 
              - text: Add to cart
          - generic [ref=e401]:
            - heading "Rs. 1190" [level=2] [ref=e402]
            - paragraph [ref=e403]: Cotton Mull Embroidered Dress
            - generic [ref=e404] [cursor=pointer]:
              - generic [ref=e405]: 
              - text: Add to cart
        - list [ref=e407]:
          - listitem [ref=e408]:
            - link " View Product" [ref=e409] [cursor=pointer]:
              - /url: /product_details/20
              - generic [ref=e410]: 
              - text: View Product
      - generic [ref=e412]:
        - generic [ref=e413]:
          - generic [ref=e414]:
            - img "ecommerce website products"
            - heading "Rs. 1530" [level=2] [ref=e415]
            - paragraph [ref=e416]: Blue Cotton Indie Mickey Dress
            - generic [ref=e417] [cursor=pointer]:
              - generic [ref=e418]: 
              - text: Add to cart
          - generic [ref=e419]:
            - heading "Rs. 1530" [level=2] [ref=e420]
            - paragraph [ref=e421]: Blue Cotton Indie Mickey Dress
            - generic [ref=e422] [cursor=pointer]:
              - generic [ref=e423]: 
              - text: Add to cart
        - list [ref=e425]:
          - listitem [ref=e426]:
            - link " View Product" [ref=e427] [cursor=pointer]:
              - /url: /product_details/21
              - generic [ref=e428]: 
              - text: View Product
      - generic [ref=e430]:
        - generic [ref=e431]:
          - generic [ref=e432]:
            - img "ecommerce website products"
            - heading "Rs. 1600" [level=2] [ref=e433]
            - paragraph [ref=e434]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
            - generic [ref=e435] [cursor=pointer]:
              - generic [ref=e436]: 
              - text: Add to cart
          - generic [ref=e437]:
            - heading "Rs. 1600" [level=2] [ref=e438]
            - paragraph [ref=e439]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
            - generic [ref=e440] [cursor=pointer]:
              - generic [ref=e441]: 
              - text: Add to cart
        - list [ref=e443]:
          - listitem [ref=e444]:
            - link " View Product" [ref=e445] [cursor=pointer]:
              - /url: /product_details/22
              - generic [ref=e446]: 
              - text: View Product
      - generic [ref=e448]:
        - generic [ref=e449]:
          - generic [ref=e450]:
            - img "ecommerce website products"
            - heading "Rs. 1100" [level=2] [ref=e451]
            - paragraph [ref=e452]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
            - generic [ref=e453] [cursor=pointer]:
              - generic [ref=e454]: 
              - text: Add to cart
          - generic [ref=e455]:
            - heading "Rs. 1100" [level=2] [ref=e456]
            - paragraph [ref=e457]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
            - generic [ref=e458] [cursor=pointer]:
              - generic [ref=e459]: 
              - text: Add to cart
        - list [ref=e461]:
          - listitem [ref=e462]:
            - link " View Product" [ref=e463] [cursor=pointer]:
              - /url: /product_details/23
              - generic [ref=e464]: 
              - text: View Product
      - generic [ref=e466]:
        - generic [ref=e467]:
          - generic [ref=e468]:
            - img "ecommerce website products"
            - heading "Rs. 849" [level=2] [ref=e469]
            - paragraph [ref=e470]: Colour Blocked Shirt – Sky Blue
            - generic [ref=e471] [cursor=pointer]:
              - generic [ref=e472]: 
              - text: Add to cart
          - generic [ref=e473]:
            - heading "Rs. 849" [level=2] [ref=e474]
            - paragraph [ref=e475]: Colour Blocked Shirt – Sky Blue
            - generic [ref=e476] [cursor=pointer]:
              - generic [ref=e477]: 
              - text: Add to cart
        - list [ref=e479]:
          - listitem [ref=e480]:
            - link " View Product" [ref=e481] [cursor=pointer]:
              - /url: /product_details/24
              - generic [ref=e482]: 
              - text: View Product
      - generic [ref=e484]:
        - generic [ref=e485]:
          - generic [ref=e486]:
            - img "ecommerce website products"
            - heading "Rs. 1299" [level=2] [ref=e487]
            - paragraph [ref=e488]: Pure Cotton V-Neck T-Shirt
            - generic [ref=e489] [cursor=pointer]:
              - generic [ref=e490]: 
              - text: Add to cart
          - generic [ref=e491]:
            - heading "Rs. 1299" [level=2] [ref=e492]
            - paragraph [ref=e493]: Pure Cotton V-Neck T-Shirt
            - generic [ref=e494] [cursor=pointer]:
              - generic [ref=e495]: 
              - text: Add to cart
        - list [ref=e497]:
          - listitem [ref=e498]:
            - link " View Product" [ref=e499] [cursor=pointer]:
              - /url: /product_details/28
              - generic [ref=e500]: 
              - text: View Product
      - generic [ref=e502]:
        - generic [ref=e503]:
          - generic [ref=e504]:
            - img "ecommerce website products"
            - heading "Rs. 1000" [level=2] [ref=e505]
            - paragraph [ref=e506]: Green Side Placket Detail T-Shirt
            - generic [ref=e507] [cursor=pointer]:
              - generic [ref=e508]: 
              - text: Add to cart
          - generic [ref=e509]:
            - heading "Rs. 1000" [level=2] [ref=e510]
            - paragraph [ref=e511]: Green Side Placket Detail T-Shirt
            - generic [ref=e512] [cursor=pointer]:
              - generic [ref=e513]: 
              - text: Add to cart
        - list [ref=e515]:
          - listitem [ref=e516]:
            - link " View Product" [ref=e517] [cursor=pointer]:
              - /url: /product_details/29
              - generic [ref=e518]: 
              - text: View Product
      - generic [ref=e520]:
        - generic [ref=e521]:
          - generic [ref=e522]:
            - img "ecommerce website products"
            - heading "Rs. 1500" [level=2] [ref=e523]
            - paragraph [ref=e524]: Premium Polo T-Shirts
            - generic [ref=e525] [cursor=pointer]:
              - generic [ref=e526]: 
              - text: Add to cart
          - generic [ref=e527]:
            - heading "Rs. 1500" [level=2] [ref=e528]
            - paragraph [ref=e529]: Premium Polo T-Shirts
            - generic [ref=e530] [cursor=pointer]:
              - generic [ref=e531]: 
              - text: Add to cart
        - list [ref=e533]:
          - listitem [ref=e534]:
            - link " View Product" [ref=e535] [cursor=pointer]:
              - /url: /product_details/30
              - generic [ref=e536]: 
              - text: View Product
      - generic [ref=e538]:
        - generic [ref=e539]:
          - generic [ref=e540]:
            - img "ecommerce website products"
            - heading "Rs. 850" [level=2] [ref=e541]
            - paragraph [ref=e542]: Pure Cotton Neon Green Tshirt
            - generic [ref=e543] [cursor=pointer]:
              - generic [ref=e544]: 
              - text: Add to cart
          - generic [ref=e545]:
            - heading "Rs. 850" [level=2] [ref=e546]
            - paragraph [ref=e547]: Pure Cotton Neon Green Tshirt
            - generic [ref=e548] [cursor=pointer]:
              - generic [ref=e549]: 
              - text: Add to cart
        - list [ref=e551]:
          - listitem [ref=e552]:
            - link " View Product" [ref=e553] [cursor=pointer]:
              - /url: /product_details/31
              - generic [ref=e554]: 
              - text: View Product
      - generic [ref=e556]:
        - generic [ref=e557]:
          - generic [ref=e558]:
            - img "ecommerce website products"
            - heading "Rs. 799" [level=2] [ref=e559]
            - paragraph [ref=e560]: Soft Stretch Jeans
            - generic [ref=e561] [cursor=pointer]:
              - generic [ref=e562]: 
              - text: Add to cart
          - generic [ref=e563]:
            - heading "Rs. 799" [level=2] [ref=e564]
            - paragraph [ref=e565]: Soft Stretch Jeans
            - generic [ref=e566] [cursor=pointer]:
              - generic [ref=e567]: 
              - text: Add to cart
        - list [ref=e569]:
          - listitem [ref=e570]:
            - link " View Product" [ref=e571] [cursor=pointer]:
              - /url: /product_details/33
              - generic [ref=e572]: 
              - text: View Product
      - generic [ref=e574]:
        - generic [ref=e575]:
          - generic [ref=e576]:
            - img "ecommerce website products"
            - heading "Rs. 1200" [level=2] [ref=e577]
            - paragraph [ref=e578]: Regular Fit Straight Jeans
            - generic [ref=e579] [cursor=pointer]:
              - generic [ref=e580]: 
              - text: Add to cart
          - generic [ref=e581]:
            - heading "Rs. 1200" [level=2] [ref=e582]
            - paragraph [ref=e583]: Regular Fit Straight Jeans
            - generic [ref=e584] [cursor=pointer]:
              - generic [ref=e585]: 
              - text: Add to cart
        - list [ref=e587]:
          - listitem [ref=e588]:
            - link " View Product" [ref=e589] [cursor=pointer]:
              - /url: /product_details/35
              - generic [ref=e590]: 
              - text: View Product
      - generic [ref=e592]:
        - generic [ref=e593]:
          - generic [ref=e594]:
            - img "ecommerce website products"
            - heading "Rs. 1400" [level=2] [ref=e595]
            - paragraph [ref=e596]: Grunt Blue Slim Fit Jeans
            - generic [ref=e597] [cursor=pointer]:
              - generic [ref=e598]: 
              - text: Add to cart
          - generic [ref=e599]:
            - heading "Rs. 1400" [level=2] [ref=e600]
            - paragraph [ref=e601]: Grunt Blue Slim Fit Jeans
            - generic [ref=e602] [cursor=pointer]:
              - generic [ref=e603]: 
              - text: Add to cart
        - list [ref=e605]:
          - listitem [ref=e606]:
            - link " View Product" [ref=e607] [cursor=pointer]:
              - /url: /product_details/37
              - generic [ref=e608]: 
              - text: View Product
      - generic [ref=e610]:
        - generic [ref=e611]:
          - generic [ref=e612]:
            - img "ecommerce website products"
            - heading "Rs. 2300" [level=2] [ref=e613]
            - paragraph [ref=e614]: Rose Pink Embroidered Maxi Dress
            - generic [ref=e615] [cursor=pointer]:
              - generic [ref=e616]: 
              - text: Add to cart
          - generic [ref=e617]:
            - heading "Rs. 2300" [level=2] [ref=e618]
            - paragraph [ref=e619]: Rose Pink Embroidered Maxi Dress
            - generic [ref=e620] [cursor=pointer]:
              - generic [ref=e621]: 
              - text: Add to cart
        - list [ref=e623]:
          - listitem [ref=e624]:
            - link " View Product" [ref=e625] [cursor=pointer]:
              - /url: /product_details/38
              - generic [ref=e626]: 
              - text: View Product
      - generic [ref=e628]:
        - generic [ref=e629]:
          - generic [ref=e630]:
            - img "ecommerce website products"
            - heading "Rs. 3000" [level=2] [ref=e631]
            - paragraph [ref=e632]: Cotton Silk Hand Block Print Saree
            - generic [ref=e633] [cursor=pointer]:
              - generic [ref=e634]: 
              - text: Add to cart
          - generic [ref=e635]:
            - heading "Rs. 3000" [level=2] [ref=e636]
            - paragraph [ref=e637]: Cotton Silk Hand Block Print Saree
            - generic [ref=e638] [cursor=pointer]:
              - generic [ref=e639]: 
              - text: Add to cart
        - list [ref=e641]:
          - listitem [ref=e642]:
            - link " View Product" [ref=e643] [cursor=pointer]:
              - /url: /product_details/39
              - generic [ref=e644]: 
              - text: View Product
      - generic [ref=e646]:
        - generic [ref=e647]:
          - generic [ref=e648]:
            - img "ecommerce website products"
            - heading "Rs. 3500" [level=2] [ref=e649]
            - paragraph [ref=e650]: Rust Red Linen Saree
            - generic [ref=e651] [cursor=pointer]:
              - generic [ref=e652]: 
              - text: Add to cart
          - generic [ref=e653]:
            - heading "Rs. 3500" [level=2] [ref=e654]
            - paragraph [ref=e655]: Rust Red Linen Saree
            - generic [ref=e656] [cursor=pointer]:
              - generic [ref=e657]: 
              - text: Add to cart
        - list [ref=e659]:
          - listitem [ref=e660]:
            - link " View Product" [ref=e661] [cursor=pointer]:
              - /url: /product_details/40
              - generic [ref=e662]: 
              - text: View Product
      - generic [ref=e664]:
        - generic [ref=e665]:
          - generic [ref=e666]:
            - img "ecommerce website products"
            - heading "Rs. 5000" [level=2] [ref=e667]
            - paragraph [ref=e668]: Beautiful Peacock Blue Cotton Linen Saree
            - generic [ref=e669] [cursor=pointer]:
              - generic [ref=e670]: 
              - text: Add to cart
          - generic [ref=e671]:
            - heading "Rs. 5000" [level=2] [ref=e672]
            - paragraph [ref=e673]: Beautiful Peacock Blue Cotton Linen Saree
            - generic [ref=e674] [cursor=pointer]:
              - generic [ref=e675]: 
              - text: Add to cart
        - list [ref=e677]:
          - listitem [ref=e678]:
            - link " View Product" [ref=e679] [cursor=pointer]:
              - /url: /product_details/41
              - generic [ref=e680]: 
              - text: View Product
      - generic [ref=e682]:
        - generic [ref=e683]:
          - generic [ref=e684]:
            - img "ecommerce website products"
            - heading "Rs. 1400" [level=2] [ref=e685]
            - paragraph [ref=e686]: Lace Top For Women
            - generic [ref=e687] [cursor=pointer]:
              - generic [ref=e688]: 
              - text: Add to cart
          - generic [ref=e689]:
            - heading "Rs. 1400" [level=2] [ref=e690]
            - paragraph [ref=e691]: Lace Top For Women
            - generic [ref=e692] [cursor=pointer]:
              - generic [ref=e693]: 
              - text: Add to cart
        - list [ref=e695]:
          - listitem [ref=e696]:
            - link " View Product" [ref=e697] [cursor=pointer]:
              - /url: /product_details/42
              - generic [ref=e698]: 
              - text: View Product
      - generic [ref=e700]:
        - generic [ref=e701]:
          - generic [ref=e702]:
            - img "ecommerce website products"
            - heading "Rs. 1389" [level=2] [ref=e703]
            - paragraph [ref=e704]: GRAPHIC DESIGN MEN T SHIRT - BLUE
            - generic [ref=e705] [cursor=pointer]:
              - generic [ref=e706]: 
              - text: Add to cart
          - generic [ref=e707]:
            - heading "Rs. 1389" [level=2] [ref=e708]
            - paragraph [ref=e709]: GRAPHIC DESIGN MEN T SHIRT - BLUE
            - generic [ref=e710] [cursor=pointer]:
              - generic [ref=e711]: 
              - text: Add to cart
        - list [ref=e713]:
          - listitem [ref=e714]:
            - link " View Product" [ref=e715] [cursor=pointer]:
              - /url: /product_details/43
              - generic [ref=e716]: 
              - text: View Product
  - contentinfo [ref=e717]:
    - generic [ref=e722]:
      - heading "Subscription" [level=2] [ref=e723]
      - generic [ref=e724]:
        - textbox "Your email address" [ref=e725]
        - button "" [ref=e726] [cursor=pointer]:
          - generic [ref=e727]: 
        - paragraph [ref=e728]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e732]: Copyright © 2021 All rights reserved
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
> 99  |     await expect(page.locator("div[class='productinfo text-center'] p")).toHaveText('Frozen Tops For Kids');
      |                                                                          ^ Error: expect.toHaveText: Target page, context or browser has been closed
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
```