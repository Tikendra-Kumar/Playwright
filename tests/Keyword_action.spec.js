import { test, expect } from '@playwright/test';


test('Enter user name', async({page})=>{
  
    await page.goto("https://gotranscript.com/text-compare");
    await page.locator("//textarea[@placeholder='Paste one version of the text here.']").fill('Welcome to automation')

    //Ctrl+A -select
    await page.keyboard.press('Control+A'); //on window and linux

// Control+C // Copy
    await page.keyboard.press('Control+C')
// key down - press tab key
await page.keyboard.press('Tab')

await page.waitForTimeout(5000)

//control+V - Paste
await page.keyboard.press('Control+V')
await page.waitForTimeout(5000)

const text2 = await page.locator("[name='text2']");
await expect(text2).toHaveValue('Welcome to automation');
const simple = await page.locator('#simple');
await simple.check()
await expect(simple).toBeChecked();
await page.waitForTimeout(10000)
})