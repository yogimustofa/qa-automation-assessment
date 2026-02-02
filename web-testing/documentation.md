# DemoBlaze Automation Testing Documentation

## Test Flow
1. Navigate to https://www.demoblaze.com
2. Select product "Samsung galaxy s6" from homepage
3. Add product to cart
4. Verify product in cart
5. Complete checkout with test data
6. Verify order confirmation
7. Capture Order ID

## AI Tools Used
- **Playwright**: Test automation framework
- **JavaScript**: Programming language
- **VS Code**: Code editor
- **Playwright Inspector**: For debugging and element inspection

## Challenges Encountered
1. **Alert Handling**: DemoBlaze uses JavaScript alerts after adding to cart
   - Solution: Used page.on('dialog') listener
2. **Dynamic Content**: Products load via AJAX
   - Solution: Added explicit waits with waitForSelector()
3. **Order ID Extraction**: Needed to parse confirmation text
   - Solution: Used regex matching
