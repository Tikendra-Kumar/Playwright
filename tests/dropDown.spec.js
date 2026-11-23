import { test, expect } from '@playwright/test';
test("Navigate the link", async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    // await page.locator('#country').selectOption('India');
    // await page.locator('#country').selectOption({index:9});
//     await page.locator('#country').selectOption({value:'india'});
  

//     const Contry_count= await page.locator('#country option');
//     const count = await Contry_count.count();
//     await expect(Contry_count).toHaveCount(10);


//     console.log("Total Country Count :", count);

//     const country = await page.locator('#country').textContent();
//     await expect(country.includes('India')).toBeTruthy();

// await page.selectOption('#colors', ['Blue', 'Red', 'Yellow']);

// const Color_valid = await page.locator('#colors').textContent();
// await expect(Color_valid.includes('Red')).toBeTruthy();

// const Color_Count = await page.locator('#colors option');
// const count1 = await Color_Count.count();

// await expect(Color_Count).toHaveCount(7)



// console.log("Total number of Colors : ", count1);



// await page.waitForTimeout(5000);



     


    
});

