import { test, expect } from '@playwright/test';

test.describe('DemoBlaze Cart Validation Tests', () => {
  
  test('Negative Case - Different product should not match', async ({ page }) => {
    
    await page.goto('https://www.demoblaze.com/');
    console.log('✓ Navigated to DemoBlaze');
    
    const selectedProduct = 'Nokia lumia 1520';
    const unexpectedProduct = 'Samsung galaxy s6';
    
    // Select Nokia
    await page.getByRole('link', { name: selectedProduct }).click();
    console.log(`✓ Selected: ${selectedProduct}`);
    
    // Add to cart
    page.once('dialog', dialog => {
      console.log(`Dialog: ${dialog.message()}`);
      dialog.accept().catch(() => {});
    });
    await page.getByRole('link', { name: 'Add to cart' }).click();
    await page.waitForTimeout(1000);
    console.log('✓ Added to cart');
    
    // Go to cart
    await page.getByRole('link', { name: 'Cart', exact: true }).click();
    
    // Get cart product
    const cartProductName = await page.locator('.success td:nth-child(2)').textContent();
    console.log(`Cart contains: ${cartProductName}`);
    
    // 🔴 NEGATIVE TEST: Cart should NOT contain Samsung
    expect(cartProductName).not.toContain(unexpectedProduct);
    console.log(`✓ Verified: Cart does NOT contain ${unexpectedProduct}`);
    
    // 🔴 NEGATIVE TEST: Cart SHOULD contain Nokia
    expect(cartProductName).toContain(selectedProduct);
    console.log(`✓ Verified: Cart contains ${selectedProduct}`);
    
    // Screenshot
    await page.screenshot({ path: 'web-testing/screenshots/negative-test-cart.png' });
    
    console.log('✅ Negative test PASSED!');
  });
  
});
