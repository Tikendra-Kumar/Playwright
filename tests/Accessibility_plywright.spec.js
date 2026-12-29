// import { test, expect } from '@playwright/test';
// import AxeBuilder from '@axe-core/playwright';
// import fs from 'fs';

// test('Check Accessibility of SauceDemo Login Page', async ({ page }) => {

//     // Step 1: Open SauceDemo application
//     await page.goto('https://saucedemo.com');

//     // Step 2: Scan the page for accessibility issues
//     const accessibilityResults = await new AxeBuilder({ page }).analyze();

//     // Step 3: Get all accessibility violations
//     const violations = accessibilityResults.violations;

//     // Step 4: Save violations in a JSON file
//     fs.writeFileSync(
//         'accessibility-report.json',
//         JSON.stringify(violations, null, 2)
//     );

//     // Step 5: Print total violations
//     console.log('Total Accessibility Issues:', violations.length);

//     // Step 6: Display violation details
//     for (const issue of violations) {
//         console.log('Rule:', issue.id);
//         console.log('Impact:', issue.impact);
//         console.log('Description:', issue.description);
//         console.log('---------------------------');
//     }

  
// });
import { test, expect } from '@playwright/test';

test('Verify keyboard navigation', async ({ page }) => {

    // Step 1: Open SauceDemo application
    await page.goto('https://www.saucedemo.com/');

    // Step 2: Press Tab to focus on Username field
    await page.keyboard.press('Tab');

    await expect(
        page.locator('#user-name')
    ).toBeFocused();

    // Step 3: Press Tab to focus on Password field
    await page.keyboard.press('Tab');

    await expect(
        page.locator('#password')
    ).toBeFocused();

    // Step 4: Press Tab to focus on Login button
    await page.keyboard.press('Tab');

    await expect(
        page.locator('#login-button')
    ).toBeFocused();

    // Step 5: Print success message
    console.log('Keyboard navigation is working successfully!');

});