import {test,expect} from '@playwright/test';
var usid;
test('get request',async ({request})=>{

    const req=await request.get('http://localhost:3000/students')
    console.log(await req.json())
    expect(await req.status()).toBe(200)
});
test("post", async({request})=>{
      
   const rep = await request.post('http://localhost:3000/students',{
        data:{
                "name": "dcff",
                "phone": "999967343",
                "location": "Bangalore",
                 "courses": ["Java","Selenium"]
            },
        headers:{ accept: 'application/json'}
        
    })
    console.log(await rep.json())
    expect(await rep.status()).toBe(201)
    const repid=(await rep.json())
    usid=repid.id

});
test("put", async({request})=>{
      
   const rep = await request.put('http://localhost:3000/students/'+usid,{
        data:{
                "name": "bgvv",
                "phone": "999967343",
                "location": "Bangalore",
                 "courses": ["Java","Selenium"]
            },
        headers:{ accept: 'application/json'}
        
    })
    console.log(await rep.json())
    expect(await rep.status()).toBe(200)

});
test("delete", async({request})=>{

    const rep = await request.delete('http://localhost:3000/students/'+usid)
    expect(await rep.status()).toBe(200)
})