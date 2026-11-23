import { test, expect } from '@playwright/test';

// test('has title', async ({ page }) => {
//   await page.goto('https://www.demoblaze.com/');

// const title = await page.title();

//   await expect(page).toHaveTitle("STORE");
//   console.log(title);
// });

// test('has Link', async ({ page }) => {
//   await page.goto('https://www.demoblaze.com/');

// const urle = await page.url();

//   await expect(page).toHaveURL('https://www.demoblaze.com/');
//   console.log(urle);
// });

test('has title', async ({ page }) => {
  await page.goto('https://www.google.com/');

const tit = await page.title();

  await expect(page).toHaveTitle("Google");
  console.log(tit);
});

test('has Link', async ({ page }) => {
  await page.goto('https://www.google.com/');

const urle = await page.url();

  await expect(page).toHaveURL('https://www.google.com/');
  console.log(urle);
});