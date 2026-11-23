import { test, expect } from '@playwright/test'

test("simple table", async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    const table = page.locator("#productTable");

    // 1) Count total rows and columns

    const columns = table.locator('thead tr th');

    const rows = table.locator('tbody tr');

    console.log('Number of columns:', await columns.count());

    console.log('Number of rows:', await rows.count());

    // Validation
    // expect(await columns.count()).toBe(4);

    // expect(await rows.count()).toBe(5);

    //Selective click check box

// const count = await rows.count();

// let expected = ['Laptop', 'Smartwatch', 'Wireless Earbuds'];

 

    const data = await rows.nth(0).allTextContents();
    const data1 = await rows.nth(1).allTextContents();
    await expect(data).not.toEqual(data1);

    // console.log("Print all Text of the table :", data);

          

//     }
//  await page.waitForTimeout(5000);

// Single click check box


// await page.locator('//*[@id="productTable"]//tbody//tr').nth(3).locator("//input[@type='checkbox']").check()

// await page.waitForTimeout(5000);
// const count_page= await page.locator('xpath=//*[@id="pagination"]/li').count();
// console.log(count_page);

// let option=await page.locator('xpath=//*[@id="pagination"]/li/a').nth(1);
// option.click();
// await page.waitForTimeout(2000);
// await expect(option).toHaveClass("active")
// await page.waitForTimeout(5000)

    // const expectedIDs = ['1', '2', '3', '4', '5'];

  
    // const actualIDs = [];

    // for (let i = 0; i < await rows.count(); i++) {

    //     const id = await rows.nth(i).locator('td').nth(0).textContent();

    //     actualIDs.push(id.trim());
    // }

    // console.log("Actual IDs:", actualIDs);
    // console.log("Expected IDs:", expectedIDs);

   
    // expect(actualIDs).toEqual(expectedIDs);

    // console.log("All IDs are matching!");

    
   

await page.locator('xpath=//*[@id="pagination"]/li').nth(1).click();
 await page.waitForTimeout(5000)
 await page.locator('xpath=//*[@id="pagination"]/li').nth(0).click();

await expect(table).toContainText("Smartphone")
 await page.waitForTimeout(5000)




})