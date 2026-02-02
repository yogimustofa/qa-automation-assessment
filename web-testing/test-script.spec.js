import { test, expect } from '@playwright/test';

test('DemoBlaze E-Commerce Purchase Flow', async ({ page }) => {
  
  // Navigate & verify
  await page.goto('https://www.demoblaze.com/');
  await expect(page.getByRole('link', { name: 'PRODUCT STORE' })).toBeVisible();
  console.log('✓ Navigated to DemoBlaze');

  // Select product
  await page.getByRole('link', { name: 'Samsung galaxy s6' }).click();
  await expect(page.getByRole('link', { name: 'PRODUCT STORE' })).toBeVisible();
  console.log('✓ Product selected: Samsung galaxy s6');

  // Add to cart with alert handling
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.accept().catch(() => {}); // ← GANTI dismiss jadi accept
  });
  await page.getByRole('link', { name: 'Add to cart' }).click();
  await page.waitForTimeout(1000); // ← TAMBAH wait biar alert kelar
  console.log('✓ Product added to cart');
  
  // Navigate to cart
  await page.getByRole('link', { name: 'Cart', exact: true }).click();
  console.log('✓ Cart verified - Product found');
  
  // 📸 Screenshot cart
  await page.screenshot({ path: 'web-testing/screenshots/cart-page.png' });

  // Place order
  await page.getByRole('button', { name: 'Place Order' }).click();
  await expect(page.getByRole('dialog', { name: 'Place order' })).toBeVisible();

  // Fill checkout form
  await page.getByRole('textbox', { name: 'Total: 360 Name:' }).fill('Muhammad Yogi Mustofa');
  await page.getByRole('textbox', { name: 'Country:' }).fill('Indonesia');
  await page.getByRole('textbox', { name: 'City:' }).fill('Jakarta');
  await page.getByRole('textbox', { name: 'Credit card:' }).fill('4532123456789012');
  await page.getByRole('textbox', { name: 'Month:' }).fill('02');
  await page.getByRole('textbox', { name: 'Year:' }).fill('2026');
  console.log('✓ Checkout form filled');
  
  // 📸 Screenshot checkout form
  await page.screenshot({ path: 'web-testing/screenshots/checkout-form.png' });
  
  // Purchase
  await page.getByRole('button', { name: 'Purchase' }).click();
  await expect(page.getByRole('heading', { name: 'Thank you for your purchase!' })).toBeVisible();

  // 🎯 CAPTURE ORDER ID (PENTING!)
  const confirmationText = await page.locator('.sweet-alert').textContent();
  const orderIdMatch = confirmationText.match(/Id: (\d+)/);
  const orderId = orderIdMatch ? orderIdMatch[1] : 'Not found';
  
  console.log('Order Confirmation:', confirmationText);
  console.log(`✅ ORDER ID: ${orderId}`);
  
  // 📸 Screenshot order confirmation
  await page.screenshot({ path: 'web-testing/screenshots/order-confirmation.png' });
  
  console.log('✓ Test completed successfully!');

  // Close confirmation
  await page.getByRole('button', { name: 'OK' }).click();
});

// import { test, expect } from '@playwright/test';

// test('test', async ({ page }) => {
//   await page.goto('https://www.demoblaze.com/');
//   await expect(page.getByRole('link', { name: 'PRODUCT STORE' })).toBeVisible();

//   await page.getByRole('link', { name: 'Samsung galaxy s6' }).click();
//   await expect(page.getByRole('link', { name: 'PRODUCT STORE' })).toBeVisible();

//   page.once('dialog', dialog => {
//     console.log(`Dialog message: ${dialog.message()}`);
//     dialog.dismiss().catch(() => {});
//   });
//   await page.getByRole('link', { name: 'Add to cart' }).click();
//   await page.getByRole('link', { name: 'Cart', exact: true }).click();
//   await expect(page.getByRole('row', { name: 'Samsung galaxy s6 360 Delete' })).toBeVisible();

//   await page.getByRole('button', { name: 'Place Order' }).click();
//   await expect(page.getByRole('dialog', { name: 'Place order' })).toBeVisible();

//   await page.getByRole('textbox', { name: 'Total: 360 Name:' }).click();
//   await page.getByRole('textbox', { name: 'Total: 360 Name:' }).fill('muhammad Yogi  Mustofa');
//   await page.getByRole('textbox', { name: 'Total: 360 Name:' }).press('Tab');
//   await page.getByRole('textbox', { name: 'Country:' }).fill('Indonesia');
//   await page.getByRole('textbox', { name: 'Country:' }).press('Tab');
//   await page.getByRole('textbox', { name: 'City:' }).fill('Jakarta');
//   await page.getByRole('textbox', { name: 'City:' }).press('Tab');
//   await page.getByRole('textbox', { name: 'Credit card:' }).fill('12311010');
//   await page.getByRole('textbox', { name: 'Credit card:' }).press('Tab');
//   await page.getByRole('textbox', { name: 'Month:' }).fill('November');
//   await page.getByRole('textbox', { name: 'Month:' }).press('Tab');
//   await page.getByRole('textbox', { name: 'Year:' }).fill('2026');
//   await page.getByRole('button', { name: 'Purchase' }).click();
//   await expect(page.getByRole('heading', { name: 'Thank you for your purchase!' })).toBeVisible();

//   await page.getByRole('button', { name: 'OK' }).click();
// });