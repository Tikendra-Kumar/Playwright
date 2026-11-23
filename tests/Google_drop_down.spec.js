import { test, expect } from '@playwright/test';
test("Navigate the link", async({page})=>{
    await page.goto('https://www.google.com/');
    await expect(page).toHaveTitle('Google');
    await page.locator('xpath=//*[@aria-label="Search"]').fill("playwright");
    await page.waitForTimeout(3000);
  let Count_ele=  await page.locator('//*[@class="wM6W7d"]//span')
  let count = await Count_ele.all();
await page.waitForTimeout(3000);
console.log(count.length);
let expect1 = "playwright automation";

for(let i=0; i<count.length; i++){
    await page.waitForTimeout(3000);
   const a =await  Count_ele.nth(i).textContent()
  
//    console.log(a)
   if(a===expect1){
    await Count_ele.nth(i).click();
    break;
   }
}
await page.waitForTimeout(3000);
})