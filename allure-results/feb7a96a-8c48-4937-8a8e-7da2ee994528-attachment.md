# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: apitesting.spec.js >> delete
- Location: tests\apitesting.spec.js:43:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 204
Received: 200
```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test';
  2  | var usid;
  3  | test('get request',async ({request})=>{
  4  | 
  5  |     const req=await request.get('http://localhost:3000/students')
  6  |     console.log(await req.json())
  7  |     expect(await req.status()).toBe(200)
  8  | });
  9  | test("post", async({request})=>{
  10 |       
  11 |    const rep = await request.post('http://localhost:3000/students',{
  12 |         data:{
  13 |                 "name": "abcccc",
  14 |                 "phone": "999967343",
  15 |                 "location": "Bangalore",
  16 |                  "courses": ["Java","Selenium"]
  17 |             },
  18 |         headers:{ accept: 'application/json'}
  19 |         
  20 |     })
  21 |     console.log(await rep.json())
  22 |     expect(await rep.status()).toBe(201)
  23 |     const repid=(await rep.json())
  24 |     usid=repid.id
  25 | 
  26 | });
  27 | test("put", async({request})=>{
  28 |       
  29 |    const rep = await request.put('http://localhost:3000/students/'+usid,{
  30 |         data:{
  31 |                 "name": "xyzzzz",
  32 |                 "phone": "999967343",
  33 |                 "location": "Bangalore",
  34 |                  "courses": ["Java","Selenium"]
  35 |             },
  36 |         headers:{ accept: 'application/json'}
  37 |         
  38 |     })
  39 |     console.log(await rep.json())
  40 |     expect(await rep.status()).toBe(200)
  41 | 
  42 | });
  43 | test("delete", async({request})=>{
  44 | 
  45 |     const rep = await request.delete('http://localhost:3000/students/'+usid)
> 46 |     expect(await rep.status()).toBe(204)
     |                                ^ Error: expect(received).toBe(expected) // Object.is equality
  47 | })
```