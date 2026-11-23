import { test, expect } from '@playwright/test';
import { count } from 'node:console';

test('Select Male radio button on DemoQA', async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');

  const maleRadio = page.getByRole('radio', { name: 'Male', exact: true });
  const femaleRadio = page.getByRole('radio', { name: 'Female', exact: true });

  // Select Male (force: true is needed on DemoQA because the custom label covers the input)
  await maleRadio.check({ force: true });

  // Assertions
  await expect(maleRadio).toBeChecked();
  await expect(femaleRadio).not.toBeChecked();

 let Count_radio= await page.locator('xpath=//*[@name= "gender"]').count();
 console.log(Count_radio);


//  await page.locator('xpath= //*[@id= "hobbies-checkbox-1"]').check();
//  await expect (page.locator('xpath= //*[@id= "hobbies-checkbox-1"]')).toBeChecked();
//  await expect(page.locator(('xpath= //*[@id= "hobbies-checkbox-1"]')).isChecked()).toBeTruthy();

 // multiple checkbox click 

//  let count_check_box = await page.locator('xpath= //*[@type= "checkbox"]');
//  const count = await count_check_box.count();

// for(let i=0 ; i<count; i++){
//     await count_check_box.nth(i).check();
// }


// selective ckeck box

const arry = [
    '//*[@id = "hobbies-checkbox-1"]',
    '//*[@id = "hobbies-checkbox-2"]'

]

for (let i=0; i<arry.length; i++){
    await page.locator(arry[i]).check();
}

 await page.waitForTimeout(5000);
});