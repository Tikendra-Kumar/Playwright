import {test,expect} from '@playwright/test';

test("static dropdown", async({page})=>{
    
    // await page.goto("https://tutorialsninja.com/demo/");
    // await page.goto("http://swisnl.github.io/jQuery-contextMenu/demo.html");
    await page.goto("https://www.w3schools.com/tags/tryit.asp?filename=tryhtml5_ev_ondblclick3");

    // const notbook_window = await page.locator('xpath= //a[text()="Laptops & Notebooks"]')
    // const window = await page.locator('xpath=//a[text()="Windows (0)"]')
    // await notbook_window.hover();
    
    // await window.click();
    // await page.waitForTimeout(5000)
    // await expect(page).toHaveTitle("Windows")
//     const Right_click = await page.locator('xpath=//span[text()="right click me"]')
//     await Right_click.click({button:'right'})

//     // await page.locator('xpath=//span[text()="Edit"]').click();
//        await page.on('dialog', dialog => dialog.accept());
// await page.locator('xpath=//span[text()="Edit"]').click();
// await page.waitForTimeout(5000)
const frame = await page.frameLocator('#iframeResult');
const field1= await frame.locator('#field1')
const field2= await frame.locator('#field2')
await field1.clear()


await field1.fill("Hello Raja i am very happy")

const dbl_click = await frame.locator('xpath=//button[text()="Copy Text"]')
await dbl_click.dblclick()
await page.waitForTimeout(5000);
const value1= await field1.inputValue()
const value2= await field2.inputValue()
// const value1 = await field1.getAttribute("value")
// const value2 = await field2.getAttribute("value")
// console.log(value1)
// console.log(value2)

await expect(value2).toEqual(value1)


await page.waitForTimeout(5000);





})