import { test, expect } from '@playwright/test';
test("Navigate the link", async({page})=>{
    await page.goto('https://www.saucedemo.com/');
    console.log("navigate to sauce demo");
    //fill username by #id
    await page.locator('#user-name').fill('standard_user');
    //fill the passwor using css by class name
    await page.locator('#password').fill('secret_sauce');
    // click login button using class name
    await page.locator('.submit-button').click();
    //verify the title of the page 
   const b =  await page.title();
   console.log(b);


// const produ = await page.locator('.inventory_item_name ').allTextContents();
//    console.log('products available',produ);
// const produ = await page.locator('.inventory_item_name ').all();
// console.log('available products are ')
// for (const x of produ) {
//   const productName = await x.textContent();
//   console.log(productName.trim());
// }

  await page.locator('.btn_inventory').nth(0).click();
    await page.locator('.btn_inventory').nth(1).click();
 await page.locator('.shopping_cart_link').click();
 await page.waitForTimeout(5000);
//  const  a = await page.locator('.inventory_item_name').allTextContents();
//  console.log(a);
//  let count = await page.locator('.cart_item').count();
//  console.log("product count: ", count);
//  const c = await page.locator('xpath=//*[@data-test="title"]').textContent();
//  console.log("heading of the card:" ,c);
 await page.locator('xpath=//*[@data-test="checkout"]').click();
  
 await page.locator('xpath=//*[@id = "first-name"]').fill('Tikendra');
 await page.locator('xpath=//*[@placeholder = "Last Name"]').fill('Rajput');
 await page.waitForTimeout(5000);
 await page.locator('xpath=//*[contains(@id, "postal-code")]').fill('1235545');
  await page.waitForTimeout(5000);
});
