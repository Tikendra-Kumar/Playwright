import { expect, firefox } from "@playwright/test";

(async () => {
    // Launch browser
    const browser = await firefox.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();
    
    await page.goto("https://practicetestautomation.com/practice-test-login/");
    
    // 1. Chaining process for login
    await page.locator('#form').locator('#username').fill("student");
    await page.locator('#form').locator('#password').fill("Password123");
    await page.locator('#form').locator('#submit').click();
    
    await expect(page.locator('.post-title')).toHaveText('Logged In Successfully');
    console.log("Login verified successfully!");

    // 2. Using filter method on child list items/links
    // Added 'li' or 'a' to target the specific clickable child element inside the menu container
    await page.locator('#menu-primary-items').filter({ hasText: 'Home' }).click();
    
    // Verify title (will throw an error if it fails, or continue silently if it passes)
    await expect(page).toHaveTitle('Practice Test Automation | Learn Selenium WebDriver');
    console.log("Title verified successfully!");

})();




