import { test, expect } from '@playwright/test';
import { count } from 'node:console';

test('Enter user name', async({page})=>{
  
    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/register");
//     const input_Username = await page.getByPlaceholder('Username');
//     input_Username.fill('standard_user');
//     await expect(input_Username).toHaveValue('standard_user');

//     let Input_Password = await page.getByPlaceholder('Password');
//     Input_Password.fill('secret_sauce')
//   await expect(Input_Password).toHaveValue('secret_sauce');

//    await expect(page.locator('#login-button')).toHaveAttribute('type', 'submit');

// //   let click_Login_button = await page.locator('#login-button')
//  await page.locator('#login-button').click();

//  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
//  await expect(page.getByText('Products')).toBeVisible();

//  let count_item = await page.locator('.inventory_item_description').count()
// //  console.log(await count_item.count());

//  await expect(count_item).toBe(6);

// const Enabled_cart= await page.locator('.btn_inventory').first();
// await expect(Enabled_cart).toBeEnabled();
// console.log("Cart button is Enabled");
await expect(page).toHaveURL('https://tutorialsninja.com/demo/index.php?route=account/register');
await expect(page.getByText('Register Account')).toBeVisible();
await expect(page).toHaveTitle('Register Account');
await expect(page.locator('.col-sm-4')).toBeVisible();

const search_Input_box = await page.locator('#search input');
await expect(search_Input_box).toBeEnabled();


await page.getByPlaceholder('First Name').fill("Raja Rajput");

const newLetter_Redio_button = await page.getByLabel('Yes');
await newLetter_Redio_button.click();
await expect(newLetter_Redio_button).toBeChecked();

await expect(page.locator('.btn-primary')).toHaveAttribute('type', 'submit');
// await page.pause();


})