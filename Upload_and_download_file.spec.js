import { test, expect } from '@playwright/test';

test('File Download', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/download');
    console.log('Page opened successfully');

    // 1. Start waiting for the download BEFORE clicking (no 'await' here)
    const downloadPromise = page.waitForEvent('download');

    // 2. Trigger the download
    await page.locator('.example a').first().click();

    // 3. Now await the download promise to finish
    const download = await downloadPromise;

    const fileName = download.suggestedFilename();
    await download.saveAs('./' + fileName);

    console.log('File downloaded successfully');
    console.log('File Name: ' + fileName);
    console.log('Saved In: Current Project Folder');
});
