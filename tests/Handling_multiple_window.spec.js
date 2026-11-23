import { test,expect, webkit } from "@playwright/test";

test.skip("Handle pages1", async({browser})=>{
    //Create new browser
    // const browser = await webkit.launch();
    //create new context
    const context = await browser.newContext();
    // page
    const page1= await context.newPage();
    const page2= await context.newPage();
    //gives all the pages opend in the browser in the form of array
    const Total_Pages = context.pages();
    // total pages opened in the browser
    console.log(Total_Pages.length);
    await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await expect(page1).toHaveTitle("OrangeHRM")

    await page2.goto("https://orangehrm.com/")
    await expect(page2).toHaveTitle("OrangeHRM: All in One HR Software for Businesses | OrangeHRM")


})

test("Handle", async()=>{
    //Create new browser
    const browser = await webkit.launch();
    //create new context
    const context = await browser.newContext();
    // page
    const page1= await context.newPage();
    await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await expect(page1).toHaveTitle("OrangeHRM")
    await page1.locator('xpath=//*[@target="_blank"]').nth(0).click();
    await page1.waitForTimeout(10000);
})