import { test, expect } from '@playwright/test';

test('SauceDemo add to cart flow', async ({ page }) => {
  // 1. Open SauceDemo
  await page.goto('https://saucedemo.com');

  // 2. Enter valid username and password
  const Enter_user_name = await page.locator('[data-test="username"]');
  await Enter_user_name.fill('standard_user')
  await Enter_user_name.waitFor({state:'visible'});

  const Enter_password = await page.locator('[data-test="password"]');
  await Enter_password.fill("secret_sauce")
    await Enter_password.waitFor({state:'visible'});

  // 3. Click Login (using explicit wait before clicking)
  const loginButton = page.locator('[data-test="login-button"]');
  await loginButton.waitFor({ state: 'visible' });
  await loginButton.click();

  // 4. Wait until the URL changes to the inventory page
  await page.waitForURL('**/inventory.html');

  // 5. Wait until the product list becomes visible
  const inventoryList = page.locator('.inventory_list');
  await inventoryList.waitFor({ state: 'visible' });

  // 6. Verify that the Products heading is displayed
  const heading = page.locator('.title');
  await expect(heading).toBeVisible();
  await expect(heading).toHaveText('Products');

  // 7. Verify that six products are available
  const products = page.locator('.inventory_item');
  console.log("Total Item : ", await products.count())
  await expect(products).toHaveCount(6);

  // Get the first product's name so we can verify it in the cart later
  const firstProductName = await products.first().locator('.inventory_item_name').innerText();
  console.log(firstProductName);

  // 8. Add the first product to the cart
  await products.first().locator('button:has-text("Add to cart")').click({timeout:5000});

  // 9. Verify that the cart count becomes 1
  const cartBadge = page.locator('.shopping_cart_badge');
  await expect(cartBadge).toHaveText('1');

  // 10. Open the cart
  await page.locator('.shopping_cart_link').click({timeout:5000});

  // 11. Wait until the cart page is loaded
//   await page.waitForURL('**/cart.html');
    await page.waitForLoadState('load')

  // 12. Verify that the selected product is displayed
  const cartItemName = page.locator('.cart_item .inventory_item_name');
  await expect(cartItemName).toBeVisible();
  await expect(cartItemName).toHaveText(firstProductName);
});
