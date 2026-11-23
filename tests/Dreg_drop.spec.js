import { test, expect } from '@playwright/test';


test('Enter user name', async({page})=>{
  
    await page.goto("https://www.qa-practice.com/elements/dragndrop/boxes");

//      const source_elemet = page.locator('xpath=//*[@id="rect-droppable"]');
//      const dest_element= page.locator('xpath=//*[@id="rect-draggable"]');
   
   
//     // method 1
//     await source_elemet.hover();
//     await page.waitForTimeout(5000);
//     await page.mouse.down();
//  await page.waitForTimeout(5000);

//     await dest_element.hover()
//     await page.mouse.up()
    // await page.waitForTimeout(4000);

    // source_element.dragTo(dest_element)
    // await page.waitForTimeout(8000);

let img =page.locator('//*[text()="Images"]')
    await img.click()

    const source_elemet= page.locator('//*[@id="rect-droppable1"]/img');
    const dest_element= page.locator('//*[@id="rect-droppable2"]');

    // await source_elemet.dragTo(dest_element)
    //   await source_elemet.hover();

// await page.mouse.down();
//  await dest_element.hover()
// await page.mouse.up()
await page.waitForTimeout(5000);
await source_elemet.dragTo(dest_element)
await page.waitForTimeout(5000);
let text=await page.locator("#rect-droppable2 p").textContent();
await expect(text).toEqual("Dropped!")
await page.waitForTimeout(5000);
    




})