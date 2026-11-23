import { test, expect } from '@playwright/test';
import { count } from 'node:console';

test('Enter user name', async({page})=>{
  
    await page.goto("https://www.automationexercise.com/");
    //count number of slide images

   const counttext= await page.locator('.navbar-nav li')
    const count = await counttext.count();
//    console.log("Total Number of images in slide bar :", counttext);
//    const text = await page.locator('.navbar-nav li').allTextContents()
console.log("total count :", count);
for(let i=0; i<count; i++){
    const text = await counttext.nth(i).textContent();
    console.log(text);

}
await counttext.nth(1).click();
const total_items= await page.locator('.features_items').locator('.productinfo p');
console.log("total product : ",await total_items.count());
// const text =  await a.first().textContent();
// console.log(text);
let first_item=await total_items.first().textContent();
console.log(first_item.trim());
let last_item =await total_items.last().textContent();
console.log(last_item.trim());


});