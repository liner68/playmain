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
          - link "Colour Blocked Shirts" [ref=e103] [cursor=pointer]:
            - generic "Colour Blocked Shirts" [ref=e104]
            - img [ref=e106]
          - link "Saree" [ref=e108] [cursor=pointer]:
            - generic "Saree" [ref=e109]
            - img [ref=e111]
          - link "Rent Evening Dresses" [ref=e113] [cursor=pointer]:
            - generic "Rent Evening Dresses" [ref=e114]
            - img [ref=e116]
          - link "V-Neck T-Shirts" [ref=e118] [cursor=pointer]:
            - generic "V-Neck T-Shirts" [ref=e119]
            - img [ref=e121]
          - link "Compare Developer Tools" [ref=e123] [cursor=pointer]:
            - generic "Compare Developer Tools" [ref=e124]
            - img [ref=e126]
          - link "Order Fabric Swatches" [ref=e128] [cursor=pointer]:
            - generic "Order Fabric Swatches" [ref=e129]
            - img [ref=e131]
          - link "Tops & Shirts" [ref=e133] [cursor=pointer]:
            - generic "Tops & Shirts" [ref=e134]
            - img [ref=e136]
          - link "Sarees" [ref=e138] [cursor=pointer]:
            - generic "Sarees" [ref=e139]
            - img [ref=e141]
    - generic [ref=e144]:
      - heading "All Products" [level=2] [ref=e145]
      - generic [ref=e147]:
        - generic [ref=e148]:
          - generic [ref=e149]:
            - img "ecommerce website products" [ref=e150]
            - heading "Rs. 500" [level=2] [ref=e151]
            - paragraph [ref=e152]: Blue Top
            - generic [ref=e153] [cursor=pointer]:
              - generic [ref=e154]: 
              - text: Add to cart
          - generic [ref=e155]:
            - heading "Rs. 500" [level=2] [ref=e156]
            - paragraph [ref=e157]: Blue Top
            - generic [ref=e158] [cursor=pointer]:
              - generic [ref=e159]: 
              - text: Add to cart
        - list [ref=e161]:
          - listitem [ref=e162]:
            - link " View Product" [ref=e163] [cursor=pointer]:
              - /url: /product_details/1
              - generic [ref=e164]: 
              - text: View Product
      - generic [ref=e166]:
        - generic [ref=e167]:
          - generic [ref=e168]:
            - img "ecommerce website products" [ref=e169]
            - heading "Rs. 400" [level=2] [ref=e170]
            - paragraph [ref=e171]: Men Tshirt
            - generic [ref=e172] [cursor=pointer]:
              - generic [ref=e173]: 
              - text: Add to cart
          - generic [ref=e174]:
            - heading "Rs. 400" [level=2] [ref=e175]
            - paragraph [ref=e176]: Men Tshirt
            - generic [ref=e177] [cursor=pointer]:
              - generic [ref=e178]: 
              - text: Add to cart
        - list [ref=e180]:
          - listitem [ref=e181]:
            - link " View Product" [ref=e182] [cursor=pointer]:
              - /url: /product_details/2
              - generic [ref=e183]: 
              - text: View Product
      - generic [ref=e185]:
        - generic [ref=e186]:
          - generic [ref=e187]:
            - img "ecommerce website products" [ref=e188]
            - heading "Rs. 1000" [level=2] [ref=e189]
            - paragraph [ref=e190]:
              - text: Sleeveless
              - link "Dress" [ref=e191] [cursor=pointer]:
                - /url: "#"
                - img [ref=e192]
                - text: Dress
            - generic [ref=e194] [cursor=pointer]:
              - generic [ref=e195]: 
              - text: Add to cart
          - generic [ref=e197]:
            - heading "Rs. 1000" [level=2] [ref=e198]
            - paragraph [ref=e199]: Sleeveless Dress
            - generic [ref=e200] [cursor=pointer]:
              - generic [ref=e201]: 
              - text: Add to cart
        - list [ref=e203]:
          - listitem [ref=e204]:
            - link " View Product" [ref=e205] [cursor=pointer]:
              - /url: /product_details/3
              - generic [ref=e206]: 
              - text: View Product
      - generic [ref=e208]:
        - generic [ref=e209]:
          - generic [ref=e210]:
            - img "ecommerce website products" [ref=e211]
            - heading "Rs. 1500" [level=2] [ref=e212]
            - paragraph [ref=e213]: Stylish Dress
            - generic [ref=e214] [cursor=pointer]:
              - generic [ref=e215]: 
              - text: Add to cart
          - generic [ref=e216]:
            - heading "Rs. 1500" [level=2] [ref=e217]
            - paragraph [ref=e218]: Stylish Dress
            - generic [ref=e219] [cursor=pointer]:
              - generic [ref=e220]: 
              - text: Add to cart
        - list [ref=e222]:
          - listitem [ref=e223]:
            - link " View Product" [ref=e224] [cursor=pointer]:
              - /url: /product_details/4
              - generic [ref=e225]: 
              - text: View Product
      - generic [ref=e227]:
        - generic [ref=e228]:
          - generic [ref=e229]:
            - img "ecommerce website products" [ref=e230]
            - heading "Rs. 600" [level=2] [ref=e231]
            - paragraph [ref=e232]: Winter Top
            - generic [ref=e233] [cursor=pointer]:
              - generic [ref=e234]: 
              - text: Add to cart
          - generic [ref=e235]:
            - heading "Rs. 600" [level=2] [ref=e236]
            - paragraph [ref=e237]: Winter Top
            - generic [ref=e238] [cursor=pointer]:
              - generic [ref=e239]: 
              - text: Add to cart
        - list [ref=e241]:
          - listitem [ref=e242]:
            - link " View Product" [ref=e243] [cursor=pointer]:
              - /url: /product_details/5
              - generic [ref=e244]: 
              - text: View Product
      - generic [ref=e246]:
        - generic [ref=e247]:
          - generic [ref=e248]:
            - img "ecommerce website products" [ref=e249]
            - heading "Rs. 400" [level=2] [ref=e250]
            - paragraph [ref=e251]: Summer White Top
            - generic [ref=e252] [cursor=pointer]:
              - generic [ref=e253]: 
              - text: Add to cart
          - generic [ref=e254]:
            - heading "Rs. 400" [level=2] [ref=e255]
            - paragraph [ref=e256]: Summer White Top
            - generic [ref=e257] [cursor=pointer]:
              - generic [ref=e258]: 
              - text: Add to cart
        - list [ref=e260]:
          - listitem [ref=e261]:
            - link " View Product" [ref=e262] [cursor=pointer]:
              - /url: /product_details/6
              - generic [ref=e263]: 
              - text: View Product
      - generic [ref=e265]:
        - generic [ref=e266]:
          - generic [ref=e267]:
            - img "ecommerce website products" [ref=e268]
            - heading "Rs. 1000" [level=2] [ref=e269]
            - paragraph [ref=e270]: Madame Top For Women
            - generic [ref=e271] [cursor=pointer]:
              - generic [ref=e272]: 
              - text: Add to cart
          - generic [ref=e273]:
            - heading "Rs. 1000" [level=2] [ref=e274]
            - paragraph [ref=e275]: Madame Top For Women
            - generic [ref=e276] [cursor=pointer]:
              - generic [ref=e277]: 
              - text: Add to cart
        - list [ref=e279]:
          - listitem [ref=e280]:
            - link " View Product" [ref=e281] [cursor=pointer]:
              - /url: /product_details/7
              - generic [ref=e282]: 
              - text: View Product
      - generic [ref=e284]:
        - generic [ref=e285]:
          - generic [ref=e286]:
            - img "ecommerce website products" [ref=e287]
            - heading "Rs. 700" [level=2] [ref=e288]
            - paragraph [ref=e289]: Fancy Green Top
            - generic [ref=e290] [cursor=pointer]:
              - generic [ref=e291]: 
              - text: Add to cart
          - generic [ref=e292]:
            - heading "Rs. 700" [level=2] [ref=e293]
            - paragraph [ref=e294]: Fancy Green Top
            - generic [ref=e295] [cursor=pointer]:
              - generic [ref=e296]: 
              - text: Add to cart
        - list [ref=e298]:
          - listitem [ref=e299]:
            - link " View Product" [ref=e300] [cursor=pointer]:
              - /url: /product_details/8
              - generic [ref=e301]: 
              - text: View Product
      - generic [ref=e303]:
        - generic [ref=e304]:
          - generic [ref=e305]:
            - img "ecommerce website products" [ref=e306]
            - heading "Rs. 499" [level=2] [ref=e307]
            - paragraph [ref=e308]:
              - text: Sleeves Printed Top - White
              - link "Product Cart Management" [ref=e309] [cursor=pointer]:
                - img [ref=e311]
                - text: Product Cart Management
            - generic [ref=e313] [cursor=pointer]:
              - generic [ref=e314]: 
              - text: Add to cart
          - generic [ref=e315]:
            - heading "Rs. 499" [level=2] [ref=e316]
            - paragraph [ref=e317]: Sleeves Printed Top - White
            - generic [ref=e318] [cursor=pointer]:
              - generic [ref=e319]: 
              - text: Add to cart
        - list [ref=e321]:
          - listitem [ref=e322]:
            - link " View Product" [ref=e323] [cursor=pointer]:
              - /url: /product_details/11
              - generic [ref=e324]: 
              - text: View Product
      - generic [ref=e326]:
        - generic [ref=e327]:
          - generic [ref=e328]:
            - img "ecommerce website products" [ref=e329]
            - heading "Rs. 359" [level=2] [ref=e330]
            - paragraph [ref=e331]: Half Sleeves Top Schiffli Detailing - Pink
            - generic [ref=e332] [cursor=pointer]:
              - generic [ref=e333]: 
              - text: Add to cart
          - generic [ref=e334]:
            - heading "Rs. 359" [level=2] [ref=e335]
            - paragraph [ref=e336]: Half Sleeves Top Schiffli Detailing - Pink
            - generic [ref=e337] [cursor=pointer]:
              - generic [ref=e338]: 
              - text: Add to cart
        - list [ref=e340]:
          - listitem [ref=e341]:
            - link " View Product" [ref=e342] [cursor=pointer]:
              - /url: /product_details/12
              - generic [ref=e343]: 
              - text: View Product
      - generic [ref=e345]:
        - generic [ref=e346]:
          - generic [ref=e347]:
            - img "ecommerce website products" [ref=e348]
            - heading "Rs. 278" [level=2] [ref=e349]
            - paragraph [ref=e350]: Frozen Tops For Kids
            - generic [ref=e351] [cursor=pointer]:
              - generic [ref=e352]: 
              - text: Add to cart
          - generic [ref=e353]:
            - heading "Rs. 278" [level=2] [ref=e354]
            - paragraph [ref=e355]: Frozen Tops For Kids
            - generic [ref=e356] [cursor=pointer]:
              - generic [ref=e357]: 
              - text: Add to cart
        - list [ref=e359]:
          - listitem [ref=e360]:
            - link " View Product" [ref=e361] [cursor=pointer]:
              - /url: /product_details/13
              - generic [ref=e362]: 
              - text: View Product
      - generic [ref=e364]:
        - generic [ref=e365]:
          - generic [ref=e366]:
            - img "ecommerce website products" [ref=e367]
            - heading "Rs. 679" [level=2] [ref=e368]
            - paragraph [ref=e369]: Full Sleeves Top Cherry - Pink
            - generic [ref=e370] [cursor=pointer]:
              - generic [ref=e371]: 
              - text: Add to cart
          - generic [ref=e372]:
            - heading "Rs. 679" [level=2] [ref=e373]
            - paragraph [ref=e374]: Full Sleeves Top Cherry - Pink
            - generic [ref=e375] [cursor=pointer]:
              - generic [ref=e376]: 
              - text: Add to cart
        - list [ref=e378]:
          - listitem [ref=e379]:
            - link " View Product" [ref=e380] [cursor=pointer]:
              - /url: /product_details/14
              - generic [ref=e381]: 
              - text: View Product
      - generic [ref=e383]:
        - generic [ref=e384]:
          - generic [ref=e385]:
            - img "ecommerce website products" [ref=e386]
            - heading "Rs. 315" [level=2] [ref=e387]
            - paragraph [ref=e388]:
              - text: Printed Off Shoulder Top - White
              - link "Printed T-Shirts" [ref=e389] [cursor=pointer]:
                - img [ref=e391]
                - text: Printed T-Shirts
            - generic [ref=e393] [cursor=pointer]:
              - generic [ref=e394]: 
              - text: Add to cart
          - generic [ref=e395]:
            - heading "Rs. 315" [level=2] [ref=e396]
            - paragraph [ref=e397]: Printed Off Shoulder Top - White
            - generic [ref=e398] [cursor=pointer]:
              - generic [ref=e399]: 
              - text: Add to cart
        - list [ref=e401]:
          - listitem [ref=e402]:
            - link " View Product" [ref=e403] [cursor=pointer]:
              - /url: /product_details/15
              - generic [ref=e404]: 
              - text: View Product
      - generic [ref=e406]:
        - generic [ref=e407]:
          - generic [ref=e408]:
            - img "ecommerce website products" [ref=e409]
            - heading "Rs. 478" [level=2] [ref=e410]
            - paragraph [ref=e411]: Sleeves Top and Short - Blue & Pink
            - generic [ref=e412] [cursor=pointer]:
              - generic [ref=e413]: 
              - text: Add to cart
          - generic [ref=e414]:
            - heading "Rs. 478" [level=2] [ref=e415]
            - paragraph [ref=e416]: Sleeves Top and Short - Blue & Pink
            - generic [ref=e417] [cursor=pointer]:
              - generic [ref=e418]: 
              - text: Add to cart
        - list [ref=e420]:
          - listitem [ref=e421]:
            - link " View Product" [ref=e422] [cursor=pointer]:
              - /url: /product_details/16
              - generic [ref=e423]: 
              - text: View Product
      - generic [ref=e425]:
        - generic [ref=e426]:
          - generic [ref=e427]:
            - img "ecommerce website products" [ref=e428]
            - heading "Rs. 1200" [level=2] [ref=e429]
            - paragraph [ref=e430]: Little Girls Mr. Panda Shirt
            - generic [ref=e431] [cursor=pointer]:
              - generic [ref=e432]: 
              - text: Add to cart
          - generic [ref=e433]:
            - heading "Rs. 1200" [level=2] [ref=e434]
            - paragraph [ref=e435]: Little Girls Mr. Panda Shirt
            - generic [ref=e436] [cursor=pointer]:
              - generic [ref=e437]: 
              - text: Add to cart
        - list [ref=e439]:
          - listitem [ref=e440]:
            - link " View Product" [ref=e441] [cursor=pointer]:
              - /url: /product_details/18
              - generic [ref=e442]: 
              - text: View Product
      - generic [ref=e444]:
        - generic [ref=e445]:
          - generic [ref=e446]:
            - img "ecommerce website products" [ref=e447]
            - heading "Rs. 1050" [level=2] [ref=e448]
            - paragraph [ref=e449]:
              - text: Sleeveless Unicorn Patch Gown - Pink
              - link "Sleeveless Dress" [ref=e450] [cursor=pointer]:
                - img [ref=e452]
                - text: Sleeveless Dress
            - generic [ref=e454] [cursor=pointer]:
              - generic [ref=e455]: 
              - text: Add to cart
          - generic [ref=e456]:
            - heading "Rs. 1050" [level=2] [ref=e457]
            - paragraph [ref=e458]: Sleeveless Unicorn Patch Gown - Pink
            - generic [ref=e459] [cursor=pointer]:
              - generic [ref=e460]: 
              - text: Add to cart
        - list [ref=e462]:
          - listitem [ref=e463]:
            - link " View Product" [ref=e464] [cursor=pointer]:
              - /url: /product_details/19
              - generic [ref=e465]: 
              - text: View Product
      - generic [ref=e467]:
        - generic [ref=e468]:
          - generic [ref=e469]:
            - img "ecommerce website products" [ref=e470]
            - heading "Rs. 1190" [level=2] [ref=e471]
            - paragraph [ref=e472]: Cotton Mull Embroidered Dress
            - generic [ref=e473] [cursor=pointer]:
              - generic [ref=e474]: 
              - text: Add to cart
          - generic [ref=e475]:
            - heading "Rs. 1190" [level=2] [ref=e476]
            - paragraph [ref=e477]: Cotton Mull Embroidered Dress
            - generic [ref=e478] [cursor=pointer]:
              - generic [ref=e479]: 
              - text: Add to cart
        - list [ref=e481]:
          - listitem [ref=e482]:
            - link " View Product" [ref=e483] [cursor=pointer]:
              - /url: /product_details/20
              - generic [ref=e484]: 
              - text: View Product
      - generic [ref=e486]:
        - generic [ref=e487]:
          - generic [ref=e488]:
            - img "ecommerce website products" [ref=e489]
            - heading "Rs. 1530" [level=2] [ref=e490]
            - paragraph [ref=e491]: Blue Cotton Indie Mickey Dress
            - generic [ref=e492] [cursor=pointer]:
              - generic [ref=e493]: 
              - text: Add to cart
          - generic [ref=e494]:
            - heading "Rs. 1530" [level=2] [ref=e495]
            - paragraph [ref=e496]: Blue Cotton Indie Mickey Dress
            - generic [ref=e497] [cursor=pointer]:
              - generic [ref=e498]: 
              - text: Add to cart
        - list [ref=e500]:
          - listitem [ref=e501]:
            - link " View Product" [ref=e502] [cursor=pointer]:
              - /url: /product_details/21
              - generic [ref=e503]: 
              - text: View Product
      - generic [ref=e505]:
        - generic [ref=e506]:
          - generic [ref=e507]:
            - img "ecommerce website products" [ref=e508]
            - heading "Rs. 1600" [level=2] [ref=e509]
            - paragraph [ref=e510]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
            - generic [ref=e511] [cursor=pointer]:
              - generic [ref=e512]: 
              - text: Add to cart
          - generic [ref=e513]:
            - heading "Rs. 1600" [level=2] [ref=e514]
            - paragraph [ref=e515]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
            - generic [ref=e516] [cursor=pointer]:
              - generic [ref=e517]: 
              - text: Add to cart
        - list [ref=e519]:
          - listitem [ref=e520]:
            - link " View Product" [ref=e521] [cursor=pointer]:
              - /url: /product_details/22
              - generic [ref=e522]: 
              - text: View Product
      - generic [ref=e524]:
        - generic [ref=e525]:
          - generic [ref=e526]:
            - img "ecommerce website products" [ref=e527]
            - heading "Rs. 1100" [level=2] [ref=e528]
            - paragraph [ref=e529]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
            - generic [ref=e530] [cursor=pointer]:
              - generic [ref=e531]: 
              - text: Add to cart
          - generic [ref=e532]:
            - heading "Rs. 1100" [level=2] [ref=e533]
            - paragraph [ref=e534]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
            - generic [ref=e535] [cursor=pointer]:
              - generic [ref=e536]: 
              - text: Add to cart
        - list [ref=e538]:
          - listitem [ref=e539]:
            - link " View Product" [ref=e540] [cursor=pointer]:
              - /url: /product_details/23
              - generic [ref=e541]: 
              - text: View Product
      - generic [ref=e543]:
        - generic [ref=e544]:
          - generic [ref=e545]:
            - img "ecommerce website products" [ref=e546]
            - heading "Rs. 849" [level=2] [ref=e547]
            - paragraph [ref=e548]: Colour Blocked Shirt – Sky Blue
            - generic [ref=e549] [cursor=pointer]:
              - generic [ref=e550]: 
              - text: Add to cart
          - generic [ref=e551]:
            - heading "Rs. 849" [level=2] [ref=e552]
            - paragraph [ref=e553]: Colour Blocked Shirt – Sky Blue
            - generic [ref=e554] [cursor=pointer]:
              - generic [ref=e555]: 
              - text: Add to cart
        - list [ref=e557]:
          - listitem [ref=e558]:
            - link " View Product" [ref=e559] [cursor=pointer]:
              - /url: /product_details/24
              - generic [ref=e560]: 
              - text: View Product
      - generic [ref=e562]:
        - generic [ref=e563]:
          - generic [ref=e564]:
            - img "ecommerce website products" [ref=e565]
            - heading "Rs. 1299" [level=2] [ref=e566]
            - paragraph [ref=e567]:
              - text: Pure Cotton V-Neck
              - link "T-Shirt" [ref=e568] [cursor=pointer]:
                - /url: "#"
                - img [ref=e569]
                - text: T-Shirt
            - generic [ref=e571] [cursor=pointer]:
              - generic [ref=e572]: 
              - text: Add to cart
          - generic [ref=e573]:
            - heading "Rs. 1299" [level=2] [ref=e574]
            - paragraph [ref=e575]: Pure Cotton V-Neck T-Shirt
            - generic [ref=e576] [cursor=pointer]:
              - generic [ref=e577]: 
              - text: Add to cart
        - list [ref=e579]:
          - listitem [ref=e580]:
            - link " View Product" [ref=e581] [cursor=pointer]:
              - /url: /product_details/28
              - generic [ref=e582]: 
              - text: View Product
      - generic [ref=e584]:
        - generic [ref=e585]:
          - generic [ref=e586]:
            - img "ecommerce website products" [ref=e587]
            - heading "Rs. 1000" [level=2] [ref=e588]
            - paragraph [ref=e589]: Green Side Placket Detail T-Shirt
            - generic [ref=e590] [cursor=pointer]:
              - generic [ref=e591]: 
              - text: Add to cart
          - generic [ref=e592]:
            - heading "Rs. 1000" [level=2] [ref=e593]
            - paragraph [ref=e594]: Green Side Placket Detail T-Shirt
            - generic [ref=e595] [cursor=pointer]:
              - generic [ref=e596]: 
              - text: Add to cart
        - list [ref=e598]:
          - listitem [ref=e599]:
            - link " View Product" [ref=e600] [cursor=pointer]:
              - /url: /product_details/29
              - generic [ref=e601]: 
              - text: View Product
      - generic [ref=e603]:
        - generic [ref=e604]:
          - generic [ref=e605]:
            - img "ecommerce website products" [ref=e606]
            - heading "Rs. 1500" [level=2] [ref=e607]
            - paragraph [ref=e608]: Premium Polo T-Shirts
            - generic [ref=e609] [cursor=pointer]:
              - generic [ref=e610]: 
              - text: Add to cart
          - generic [ref=e611]:
            - heading "Rs. 1500" [level=2] [ref=e612]
            - paragraph [ref=e613]: Premium Polo T-Shirts
            - generic [ref=e614] [cursor=pointer]:
              - generic [ref=e615]: 
              - text: Add to cart
        - list [ref=e617]:
          - listitem [ref=e618]:
            - link " View Product" [ref=e619] [cursor=pointer]:
              - /url: /product_details/30
              - generic [ref=e620]: 
              - text: View Product
      - generic [ref=e622]:
        - generic [ref=e623]:
          - generic [ref=e624]:
            - img "ecommerce website products" [ref=e625]
            - heading "Rs. 850" [level=2] [ref=e626]
            - paragraph [ref=e627]: Pure Cotton Neon Green Tshirt
            - generic [ref=e628] [cursor=pointer]:
              - generic [ref=e629]: 
              - text: Add to cart
          - generic [ref=e630]:
            - heading "Rs. 850" [level=2] [ref=e631]
            - paragraph [ref=e632]: Pure Cotton Neon Green Tshirt
            - generic [ref=e633] [cursor=pointer]:
              - generic [ref=e634]: 
              - text: Add to cart
        - list [ref=e636]:
          - listitem [ref=e637]:
            - link " View Product" [ref=e638] [cursor=pointer]:
              - /url: /product_details/31
              - generic [ref=e639]: 
              - text: View Product
      - generic [ref=e641]:
        - generic [ref=e642]:
          - generic [ref=e643]:
            - img "ecommerce website products" [ref=e644]
            - heading "Rs. 799" [level=2] [ref=e645]
            - paragraph [ref=e646]: Soft Stretch Jeans
            - generic [ref=e647] [cursor=pointer]:
              - generic [ref=e648]: 
              - text: Add to cart
          - generic [ref=e649]:
            - heading "Rs. 799" [level=2] [ref=e650]
            - paragraph [ref=e651]: Soft Stretch Jeans
            - generic [ref=e652] [cursor=pointer]:
              - generic [ref=e653]: 
              - text: Add to cart
        - list [ref=e655]:
          - listitem [ref=e656]:
            - link " View Product" [ref=e657] [cursor=pointer]:
              - /url: /product_details/33
              - generic [ref=e658]: 
              - text: View Product
      - generic [ref=e660]:
        - generic [ref=e661]:
          - generic [ref=e662]:
            - img "ecommerce website products" [ref=e663]
            - heading "Rs. 1200" [level=2] [ref=e664]
            - paragraph [ref=e665]: Regular Fit Straight Jeans
            - generic [ref=e666] [cursor=pointer]:
              - generic [ref=e667]: 
              - text: Add to cart
          - generic [ref=e668]:
            - heading "Rs. 1200" [level=2] [ref=e669]
            - paragraph [ref=e670]: Regular Fit Straight Jeans
            - generic [ref=e671] [cursor=pointer]:
              - generic [ref=e672]: 
              - text: Add to cart
        - list [ref=e674]:
          - listitem [ref=e675]:
            - link " View Product" [ref=e676] [cursor=pointer]:
              - /url: /product_details/35
              - generic [ref=e677]: 
              - text: View Product
      - generic [ref=e679]:
        - generic [ref=e680]:
          - generic [ref=e681]:
            - img "ecommerce website products" [ref=e682]
            - heading "Rs. 1400" [level=2] [ref=e683]
            - paragraph [ref=e684]: Grunt Blue Slim Fit Jeans
            - generic [ref=e685] [cursor=pointer]:
              - generic [ref=e686]: 
              - text: Add to cart
          - generic [ref=e687]:
            - heading "Rs. 1400" [level=2] [ref=e688]
            - paragraph [ref=e689]: Grunt Blue Slim Fit Jeans
            - generic [ref=e690] [cursor=pointer]:
              - generic [ref=e691]: 
              - text: Add to cart
        - list [ref=e693]:
          - listitem [ref=e694]:
            - link " View Product" [ref=e695] [cursor=pointer]:
              - /url: /product_details/37
              - generic [ref=e696]: 
              - text: View Product
      - generic [ref=e698]:
        - generic [ref=e699]:
          - generic [ref=e700]:
            - img "ecommerce website products" [ref=e701]
            - heading "Rs. 2300" [level=2] [ref=e702]
            - paragraph [ref=e703]: Rose Pink Embroidered Maxi Dress
            - generic [ref=e704] [cursor=pointer]:
              - generic [ref=e705]: 
              - text: Add to cart
          - generic [ref=e706]:
            - heading "Rs. 2300" [level=2] [ref=e707]
            - paragraph [ref=e708]: Rose Pink Embroidered Maxi Dress
            - generic [ref=e709] [cursor=pointer]:
              - generic [ref=e710]: 
              - text: Add to cart
        - list [ref=e712]:
          - listitem [ref=e713]:
            - link " View Product" [ref=e714] [cursor=pointer]:
              - /url: /product_details/38
              - generic [ref=e715]: 
              - text: View Product
      - generic [ref=e717]:
        - generic [ref=e718]:
          - generic [ref=e719]:
            - img "ecommerce website products" [ref=e720]
            - heading "Rs. 3000" [level=2] [ref=e721]
            - paragraph [ref=e722]: Cotton Silk Hand Block Print Saree
            - generic [ref=e723] [cursor=pointer]:
              - generic [ref=e724]: 
              - text: Add to cart
          - generic [ref=e725]:
            - heading "Rs. 3000" [level=2] [ref=e726]
            - paragraph [ref=e727]: Cotton Silk Hand Block Print Saree
            - generic [ref=e728] [cursor=pointer]:
              - generic [ref=e729]: 
              - text: Add to cart
        - list [ref=e731]:
          - listitem [ref=e732]:
            - link " View Product" [ref=e733] [cursor=pointer]:
              - /url: /product_details/39
              - generic [ref=e734]: 
              - text: View Product
      - generic [ref=e736]:
        - generic [ref=e737]:
          - generic [ref=e738]:
            - img "ecommerce website products" [ref=e739]
            - heading "Rs. 3500" [level=2] [ref=e740]
            - paragraph [ref=e741]: Rust Red Linen Saree
            - generic [ref=e742] [cursor=pointer]:
              - generic [ref=e743]: 
              - text: Add to cart
          - generic [ref=e744]:
            - heading "Rs. 3500" [level=2] [ref=e745]
            - paragraph [ref=e746]: Rust Red Linen Saree
            - generic [ref=e747] [cursor=pointer]:
              - generic [ref=e748]: 
              - text: Add to cart
        - list [ref=e750]:
          - listitem [ref=e751]:
            - link " View Product" [ref=e752] [cursor=pointer]:
              - /url: /product_details/40
              - generic [ref=e753]: 
              - text: View Product
      - generic [ref=e755]:
        - generic [ref=e756]:
          - generic [ref=e757]:
            - img "ecommerce website products" [ref=e758]
            - heading "Rs. 5000" [level=2] [ref=e759]
            - paragraph [ref=e760]: Beautiful Peacock Blue Cotton Linen Saree
            - generic [ref=e761] [cursor=pointer]:
              - generic [ref=e762]: 
              - text: Add to cart
          - generic [ref=e763]:
            - heading "Rs. 5000" [level=2] [ref=e764]
            - paragraph [ref=e765]: Beautiful Peacock Blue Cotton Linen Saree
            - generic [ref=e766] [cursor=pointer]:
              - generic [ref=e767]: 
              - text: Add to cart
        - list [ref=e769]:
          - listitem [ref=e770]:
            - link " View Product" [ref=e771] [cursor=pointer]:
              - /url: /product_details/41
              - generic [ref=e772]: 
              - text: View Product
      - generic [ref=e774]:
        - generic [ref=e775]:
          - generic [ref=e776]:
            - img "ecommerce website products" [ref=e777]
            - heading "Rs. 1400" [level=2] [ref=e778]
            - paragraph [ref=e779]: Lace Top For Women
            - generic [ref=e780] [cursor=pointer]:
              - generic [ref=e781]: 
              - text: Add to cart
          - generic [ref=e782]:
            - heading "Rs. 1400" [level=2] [ref=e783]
            - paragraph [ref=e784]: Lace Top For Women
            - generic [ref=e785] [cursor=pointer]:
              - generic [ref=e786]: 
              - text: Add to cart
        - list [ref=e788]:
          - listitem [ref=e789]:
            - link " View Product" [ref=e790] [cursor=pointer]:
              - /url: /product_details/42
              - generic [ref=e791]: 
              - text: View Product
      - generic [ref=e793]:
        - generic [ref=e794]:
          - generic [ref=e795]:
            - img "ecommerce website products" [ref=e796]
            - heading "Rs. 1389" [level=2] [ref=e797]
            - paragraph [ref=e798]:
              - text: GRAPHIC DESIGN MEN T SHIRT - BLUE
              - link "Browse Designer Clothes" [ref=e799] [cursor=pointer]:
                - img [ref=e801]
                - text: Browse Designer Clothes
            - generic [ref=e803] [cursor=pointer]:
              - generic [ref=e804]: 
              - text: Add to cart
          - generic [ref=e805]:
            - heading "Rs. 1389" [level=2] [ref=e806]
            - paragraph [ref=e807]: GRAPHIC DESIGN MEN T SHIRT - BLUE
            - generic [ref=e808] [cursor=pointer]:
              - generic [ref=e809]: 
              - text: Add to cart
        - list [ref=e811]:
          - listitem [ref=e812]:
            - link " View Product" [ref=e813] [cursor=pointer]:
              - /url: /product_details/43
              - generic [ref=e814]: 
              - text: View Product
  - insertion [ref=e816]
  - contentinfo [ref=e818]:
    - generic [ref=e823]:
      - heading "Subscription" [level=2] [ref=e824]
      - generic [ref=e825]:
        - textbox "Your email address" [ref=e826]
        - button "" [ref=e827] [cursor=pointer]:
          - generic [ref=e828]: 
        - paragraph [ref=e829]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e833]: Copyright © 2021 All rights reserved
  - link "" [ref=e834] [cursor=pointer]:
    - /url: "#top"
    - generic [ref=e835]: 
```

# Test source

```ts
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
  258 |   await expect(page.locator("//button[normalize-space()='Continue Shopping']")).toBeVisible();
  259 |   await page.locator("//button[normalize-space()='Continue Shopping']").click();
  260 |   //img4
  261 |   const img4 = page.locator('xpath=/html/body/section[2]/div/div/div[2]/div/div[4]/div/div[1]/div[1]/img');
  262 |   await img4.hover();
  263 |   const addBtn4 = img4.locator('xpath=./ancestor::div[1]//a[contains(@class,"add-to-cart")]').first();
  264 |   await expect(addBtn4).toBeVisible({ timeout: 5000 });
  265 |   await addBtn4.click({ force: true });
  266 |   //continue button
> 267 |   await expect(page.locator("//button[normalize-space()='Continue Shopping']")).toBeVisible();
      |                                                                                 ^ Error: expect(locator).toBeVisible() failed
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