import { test, expect } from '@playwright/test';
test("Sauce demo", async({page})=>{
    await page.goto('https://www.saucedemo.com/');

    // Enabling dialog handler
    // dialog window handler 
    // page.on("dailog", async(dialog)=>{
    //     expect(dialog.type()).toContain("alert");
    //     expect(dialog.message()).toContain("I am a JS Alert");
    //     await dialog.accept();
    // });
    // await page.locator('xpath=//button[text() = "Click for JS Alert"]').click();
    // await expect(page.locator('#result')).toContainText("You successfully clicked an alert");
    // await page.waitForTimeout(5000);

// confirm popup handler 

//  page.once("dialog", async (dialog) => {
//     expect(dialog.type()).toBe("confirm");
//     expect(dialog.message()).toContain("I am a JS Confirm");
//     await dialog.accept(); // Use dialog.dismiss() if you want to click "Cancel"
//   });

//   await page.locator('xpath=//button[text() = "Click for JS Confirm"]').click();
//   await expect(page.locator('#result')).toHaveText("You clicked: Ok");
//   await page.waitForTimeout(5000)

// prompt Handler
// page.once("dialog", async (dialog) => {
//     expect(dialog.type()).toBe("prompt");
//     expect(dialog.message()).toContain("I am a JS prompt");
//     await dialog.accept("Hello Raja...."); // Use dialog.dismiss() if you want to click "Cancel"
//   });
//    await page.locator('xpath=//button[text() = "Click for JS Prompt"]').click();
//     await expect(page.locator('#result')).toHaveText("You entered: Hello Raja....");
//     await page.waitForTimeout(5000)

    // BeforeUnload hander
// 
await page.locator('#user-name').fill("standard_user");
// add a beforeunload listener to the page (simulate an unsaved from warning)
await page.evaluate(()=>{
    window.onbeforeunload=()=> 'You have unsaved changes!';

});

// tell playbwrigt how to handle the popup BEFORE relaoding
page.on("dialog", async(dialog)=>{
    console.log('popup type is :', dialog.type());  // output beforeunload
    await page.waitForTimeout(10000);
    await dialog.accept(); // click "Reload" / "Leave"
    });
    await page.waitForTimeout(3000);
    //Reload the webpage to trigger the popup
await page.reload();

await page.waitForTimeout(3000);
// verify the page reloaded and the input box is now empty
await expect(page.locator('#user-name')).toBeEmpty();

})