import { test, expect } from '@playwright/test';
test("Navigate the link", async({page})=>{
    await page.goto('https://www.jquery-az.com/');

await page.locator('.nav-link ').nth(1).click();

const count_Progra = await page.locator('xpath= //*[@class="dropdown-menu m-0 bg-secondary rounded-0 show"]//a');
const count = await count_Progra.all();
let expect1 = "Java";

for(let i=0; i<count.length; i++){
   const a =await  count_Progra.nth(i).textContent()
//    console.log(a)
   if(a===expect1){
    await count_Progra.nth(i).click();
    break;
   }
}
await expect(page).toHaveTitle('Java Tutorials');
// console.log("Total number of programing : ", count_Progra);
await page.waitForTimeout(5000);



})