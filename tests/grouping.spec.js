import {test, expect} from '@playwright/test';


test.describe('Grouping test1',()=>{

test('test1',async ({page})=>{

console.log('test1');

})
test('test2',async ({page})=>{

console.log('test2');

})
})

test.describe('Grouping test2',()=>{
test('test3',async ({page})=>{

console.log('test3');

})

test('test4',async ({page})=>{

console.log('test4');

})
})