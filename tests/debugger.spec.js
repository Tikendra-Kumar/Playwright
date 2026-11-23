import { test, expect } from '@playwright/test';

test('Enter user name', async({page})=>{
    await page.goto('https://www.saucedemo.com/');
    await page.pause();
})