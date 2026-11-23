import { test, expect } from '@playwright/test';
test("Date Picker", async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');

    // enter date picker using perdorm fill()
//    const frame_datePicker=  await page.frameLocator('xpath=//*[@class="demo-frame"]')
//     await frame_datePicker.locator('#datepicker').click();

   
//     await page.waitForTimeout(5000)

// const year = '2027';
// const month = 'October'
// const date = '26'
// while(true){
//     const current_year = await frame_datePicker.locator('.ui-datepicker-year').textContent()
//     const current_month = await frame_datePicker.locator('.ui-datepicker-month').textContent()
//     if( current_year==year && current_month==month){
//         break;
//     }
//    await frame_datePicker.locator('//*[@class="ui-icon ui-icon-circle-triangle-e"]').click()



// }


// const dates = await frame_datePicker.locator('//*[@class="ui-state-default"]').all();

// for (let i = 0; i < dates.length; i++) {
//   const text = (await dates[i].textContent());

//   if (text === dates) {
//     await date[i].click();
//     break;
//   }
// }
// await frame_datePicker.locator(`.ui-datepicker-calendar td a:text-is("${date}")`).click();

//   await expect(frame_datePicker.locator('#datepicker')).toHaveValue('10/26/2027');
// Using getByRole with exact: true
// await frame_datePicker.locator('.ui-datepicker-calendar').getByRole('link', { name: date, exact: true }).click();

// await page.waitForTimeout(5000)
  await page.locator('#txtDate').click();

     



        await page.locator('.ui-datepicker-year').selectOption('2025');
  await page.locator('.ui-datepicker-month').selectOption('11');

   const date = '12';

    const dates = page.locator(
        '.ui-datepicker-calendar td:not(.ui-datepicker-other-month) a'
    );

    const count = await dates.count();

    for (let i = 0; i < count; i++) {

        const dt = dates.nth(i);

        if (await dt.textContent() === date) {
            await dt.click();
            break;
        }
    }

    // Verify selected date
    await expect(page.locator('#txtDate'))
        .toHaveValue('12/12/2025');
await page.waitForTimeout(5000);

await page.locator('//*[@placeholder="Start Date"]').fill("2024-05-18");
    await page.locator('//*[@placeholder="End Date"]').fill("2026-11-15")
    await page.waitForTimeout(3000)
    
    await page.locator(".date-picker-box").locator(".submit-btn").click()
    expect(page.locator(".result")).toHaveText("You selected a range of 911 days.")


})