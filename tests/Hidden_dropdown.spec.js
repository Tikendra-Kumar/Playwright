import { test, expect } from '@playwright/test';
test("Navigate the link", async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByPlaceholder('Username').fill("Admin");
    await page.getByPlaceholder('Password').fill("admin123");
    await page.locator('xpath=//*[@type="submit"]').click();
    await page.locator('xpath=//span[text()="PIM"]').click();
    await page.locator('.oxd-select-text-input').nth(0).click();
    await page.locator('.oxd-select-text-input').nth(2).click();
   const count_Drop= await page.locator('xpath=//*[@role ="listbox"]//div').count();
   console.log("Total number drop down :",count_Drop);

    await page.waitForTimeout(3000);


})