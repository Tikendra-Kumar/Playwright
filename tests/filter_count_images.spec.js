import { firefox } from "@playwright/test";
(async()=>{
    //launc browser
    const browser = await firefox.launch({headless:false});
    //create multiple context or tab
    const context = await browser.newContext();
    //create the multiple new pages
    const page = await context.newPage();

    await page.goto("https://www.automationexercise.com/");
    //count number of slide images
   const counttext= await page.locator('.navbar-nav').filter({has:page.locator('li')}).count();

   console.log("Total Number of images in slide bar :", counttext);
   
})()