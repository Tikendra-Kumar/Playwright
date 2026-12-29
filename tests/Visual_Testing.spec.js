import { test, expect } from '@playwright/test';

// test('SauceDemo Visual Testing', async ({ page }) => {
//   // Step 1: Open SauceDemo
//   await page.goto('https://www.saucedemo.com/');

//   // Step 2: Compare webpage with the baseline screenshot
//   await expect(page).toHaveScreenshot('saucedemo-login.png', {
//     fullPage: true,
//   });
// });





// test('SauceDemo Visual Testing1', async ({ page }) => {
//   // Step 1: Open tutorialsninja
//   await page.goto('https://demo.applitools.com/');

//   // Step 2: Compare webpage with the baseline screenshot
//   await expect(page).toHaveScreenshot('tutorialsninja-homepage.png', {
//     fullPage: true,
//   });
// });
test('SauceDemo Visual Testing2', async ({ page }) => {
  // Step 1: Open tutorialsninja
//   await page.goto('https://demo.applitools.com/');
    await page.goto('https://demo.applitools.com/index_v2.html');


  // Step 2: Compare webpage with the baseline screenshot
  await expect(page).toHaveScreenshot('applitools-demo.png', {
    fullPage: true,
  });
});