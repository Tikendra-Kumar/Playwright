import { test, expect } from '@playwright/test';

test('Single File Upload', async ({ page }) => {
    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php');

    // Use forward slashes (/) or double backslashes (\\) for Windows paths
    await page.locator('#filesToUpload').setInputFiles('C:/Users/AILAB/Desktop/tikku.ods');

    // Assert the file name appears in the list
    await expect(page.locator('#fileList')).toContainText('tikku.ods');
});

test('Multiple Files Upload', async ({ page }) => {
    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php');

    // Upload multiple files using forward slashes
    await page.locator('#filesToUpload').setInputFiles([
        'C:/Users/AILAB/Downloads/Daily_Standup_Generator.pptx',
        'C:/Users/AILAB/Desktop/tikku.ods'
    ]);

    // Auto-retrying assertion is safer than .count() right after upload
    await expect(page.locator('#fileList li')).toHaveCount(2);
    console.log('Total No of files: 2');
    
});
