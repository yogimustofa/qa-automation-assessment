SUMMARY EDGE CASES DOCUMENT:
Document ini cover 3 platform testing:

Web Testing (3 Edge Cases)
1. Empty Shopping Cart During Checkout - Web app scenario
2. API Returns 500 Server Error - Backend/Web integration
3. Special Characters & Security Attacks - Web forms (SQL injection, XSS)

API Testing (1 Edge Case)
1. API Returns 500 Server Error - API endpoint testing
2. Special Characters - API input validation (SQL injection di backend)

Mobile Testing (1 Edge Case)
1. Mobile App Loses Network During Login - Mobile-specific scenario

Mixed/General (2 Edge Cases)
1. Concurrent Users Buying Last Item - Web + API + Database
2. Session Timeout During Checkout - Web session management
3. Invalid Payment Card Data - Web + Payment gateway


berikut detailnya
# Edge Cases & Quality Insights

**Author:** Muhammad Yogi Mustofa  
**Date:** February 2, 2026  
**Purpose:** Identify critical edge cases and propose testing strategies

---

## What Are Edge Cases?

Edge cases are unusual or extreme scenarios that occur at the boundaries of normal operation. These situations can reveal hidden bugs, security vulnerabilities, or system limitations that may not be apparent during typical usage.

---

## Critical Edge Cases Identified

### 1. Empty Shopping Cart During Checkout

**Scenario:**  
User attempts to proceed to checkout but their shopping cart is empty. This could happen if the user navigates directly to the checkout URL, if items were removed by another session, or if the cart expires while browsing.

**Why This Matters:**
- Application may crash or display broken UI
- Payment processing could attempt to charge $0
- Database integrity issues with empty order records
- Poor user experience leading to frustration
- Potential revenue loss from abandoned sessions

**How to Test This:**

**Manual Testing Approach:**
- Navigate directly to checkout URL without adding products
- Add items to cart, remove all items, then attempt checkout
- Let cart session expire, then try to checkout
- Open checkout in multiple browser tabs simultaneously
- Test with different user roles (guest vs logged-in)

**Expected Behavior:**
- System should detect empty cart before checkout
- Display clear error message: "Your cart is empty"
- Redirect user back to product catalog
- Log the event for analytics
- Prevent any payment processing attempts

**Automation Strategy:**
- Create test that navigates directly to checkout endpoint
- Assert that error message appears
- Verify no payment gateway calls are made
- Check database for no empty order records
- Test API endpoints return appropriate status codes (400 Bad Request)

**Risk Level:** HIGH - Can cause application errors and poor user experience

---

### 2. API Returns 500 Internal Server Error

**Scenario:**  
The backend API service crashes, database connection fails, or an unexpected server error occurs during a critical operation like fetching product data, processing payment, or user authentication.

**Why This Matters:**
- Application becomes completely unusable
- User data or transactions may be lost
- No clear feedback to end user
- Customer trust is damaged
- Business operations are disrupted
- No way to recover without manual intervention

**How to Test This:**

**Manual Testing Approach:**
- Temporarily stop backend service while using the app
- Simulate database connection timeout
- Send malformed requests to trigger server errors
- Test during high load conditions
- Verify error handling in different app sections

**Expected Behavior:**
- Application should catch the error gracefully
- Display user-friendly message: "Something went wrong. Please try again."
- Implement retry mechanism (attempt 2-3 times)
- Log error details for debugging
- Preserve user data in form fields
- Provide option to retry or contact support

**Automation Strategy:**
- Mock API responses to return 500 status codes
- Test that UI displays appropriate error messages
- Verify retry logic attempts requests 3 times
- Ensure errors are logged to monitoring system
- Test timeout scenarios (requests taking >30 seconds)
- Verify application doesn't crash or hang

**Additional Considerations:**
- Implement circuit breaker pattern to prevent cascading failures
- Set reasonable timeout values (5-10 seconds)
- Monitor error rates in production
- Alert development team when error threshold is exceeded
- Implement health check endpoints

**Risk Level:** CRITICAL - Complete application failure

---

### 3. Mobile App Loses Network Connection During Login

**Scenario:**  
User is in the middle of the login process when network connectivity is lost. This could be due to WiFi disconnection, entering airplane mode, moving into an area with poor signal, or mobile data depletion.

**Why This Matters:**
- Login attempt fails without clear explanation
- User credentials may be lost
- Session state becomes unclear
- User doesn't know if they should retry
- Frustrating experience on mobile devices
- May appear as app bug rather than network issue

**How to Test This:**

**Manual Testing Approach:**
- Enter credentials and enable airplane mode before submitting
- Disconnect WiFi during login API call
- Switch between WiFi and mobile data during authentication
- Test in areas with weak signal
- Throttle network to 2G speeds
- Test with VPN connection that drops

**Expected Behavior:**
- App should detect network loss immediately
- Display clear message: "No internet connection. Please check your network."
- Preserve entered username and password
- Show retry button when connection is restored
- Auto-detect network restoration and retry
- Cache credentials securely (encrypted)
- Implement offline capability where possible

**Automation Strategy:**
- Use mobile testing framework to simulate network conditions
- Set network connection to airplane mode programmatically
- Test with different network speeds (2G, 3G, 4G, 5G)
- Verify error messages appear correctly
- Test auto-retry functionality
- Ensure sensitive data isn't exposed in logs
- Verify timeout handling after 15-20 seconds

**Additional Considerations:**
- Implement network status monitoring
- Show network indicator in app UI
- Queue requests when offline, sync when online
- Set appropriate timeouts for mobile (longer than web)
- Test background/foreground transitions during network loss

**Risk Level:** MEDIUM - Common mobile scenario affecting user experience

---

### 4. Special Characters and Security Attacks in Form Input

**Scenario:**  
User (or attacker) enters special characters, SQL injection payloads, cross-site scripting (XSS) code, Unicode characters, emojis, or extremely long strings in form input fields.

**Why This Matters:**
- SQL Injection can expose or delete entire database
- XSS attacks can steal user sessions and data
- Unicode issues can cause data corruption
- Application crashes from unhandled characters
- Security breach affecting all users
- Legal and compliance issues (GDPR, etc.)
- Company reputation damage

**How to Test This:**

**SQL Injection Testing:**
Test these inputs in username, password, search fields:
- ' OR '1'='1
- '; DROP TABLE users; --
- admin' --
- 1' UNION SELECT * FROM users--

**Expected Behavior:**
- Input should be sanitized or rejected
- No SQL queries should be constructed from raw input
- Use parameterized queries exclusively
- Display error: "Invalid characters detected"
- Log potential attack attempts
- Block IP after repeated attempts

**XSS Attack Testing:**
Test these inputs in comment, name, description fields:
- `<script>alert('XSS')</script>`
- `<img src=x onerror=alert('XSS')>`
- `<iframe src="javascript:alert('XSS')"></iframe>`
- `javascript:alert('XSS')`

**Expected Behavior:**
- All HTML should be escaped before display
- Scripts should never execute
- Content should display as plain text
- Implement Content Security Policy (CSP)
- Use HTML sanitization libraries
- Validate input on both client and server

**Unicode and Special Characters Testing:**
- Chinese characters: 测试数据
- Japanese characters: テストデータ
- Arabic text: بيانات الاختبار
- Emojis: 🎉🎊✨💻🚀
- Special symbols: Ñoño™®©
- Very long input: 10,000+ characters

**Expected Behavior:**
- Support international characters correctly
- Set maximum input length (e.g., 255 characters for names)
- Truncate with ellipsis if too long
- Store as UTF-8 in database
- Display correctly in all browsers

**Automation Strategy:**
- Create test suite with known attack payloads
- Run OWASP ZAP or similar security scanner
- Integrate security tests into CI/CD pipeline
- Test with fuzzing tools
- Verify input validation on both frontend and backend
- Check database for malicious queries in logs

**Risk Level:** CRITICAL - Security vulnerability affecting all users

---

### 5. Concurrent Users Purchasing Last Item in Stock

**Scenario:**  
An item has only 1 unit remaining in inventory. Multiple users (5-10 people) attempt to purchase this item at exactly the same time by clicking "Buy Now" simultaneously.

**Why This Matters:**
- Overselling inventory (selling more than available)
- Cannot fulfill all orders
- Angry customers receiving cancellations
- Revenue loss from refunds
- Inventory management problems
- Data inconsistency in database
- Customer trust issues

**How to Test This:**

**Manual Testing Approach:**
- Set product inventory to 1 unit
- Have multiple testers ready
- Everyone clicks "Buy" at the same time
- Check how many orders are created
- Verify final inventory count

**Expected Behavior:**
- Only ONE user should successfully purchase
- All other users should see "Out of Stock"
- Inventory should be exactly 0 (not negative)
- Only one order record should exist
- Failed users should see clear error message
- Consider implementing queue system for high-demand items

**Automation Strategy:**
- Create 10 concurrent test sessions
- All sessions attempt to purchase simultaneously
- Use Promise.all() to simulate concurrent requests
- Verify only 1 order succeeds
- Check database for inventory accuracy
- Measure response time under load
- Test database locking mechanisms

**Technical Solutions to Test:**
- Pessimistic locking: Lock inventory row during transaction
- Optimistic locking: Use version numbers to detect conflicts
- Cart reservation: Reserve items for 10 minutes when added to cart
- Queue system: Process orders sequentially for high-demand items
- Real-time stock updates: WebSocket to show live availability

**Risk Level:** MEDIUM - Business impact and customer satisfaction issue

---

### 6. Session Timeout During Checkout Process

**Scenario:**  
User adds items to cart and begins filling out checkout form. The process takes 20 minutes due to distractions. User's session expires before completing the purchase.

**Why This Matters:**
- User loses all entered shipping information
- Payment details may be lost (security concern if cached)
- Cart contents may be cleared
- User has to start entire process over
- High cart abandonment rate
- Lost revenue
- User frustration and negative reviews

**How to Test This:**

**Manual Testing Approach:**
- Start checkout process and fill form partially
- Wait for session timeout (usually 15-30 minutes)
- Attempt to submit the form
- Clear browser cookies to simulate session expiry
- Test with different user idle times

**Expected Behavior:**
- Warn user before session expires (countdown timer)
- Save form data to browser local storage temporarily
- Extend session automatically on user activity
- On session expiry, show clear message: "Your session has expired"
- Redirect to login page
- After re-login, restore cart and form data
- Security: Never cache credit card details

**Automation Strategy:**
- Fill form fields with test data
- Clear session cookies programmatically
- Attempt form submission
- Verify appropriate error message
- Test data recovery after re-login
- Verify session extension on activity
- Test "Remember me" functionality

**Additional Considerations:**
- Implement session heartbeat mechanism
- Show visual countdown (e.g., "Session expires in 5 minutes")
- Provide "Extend session" button
- Use secure, HTTPOnly cookies
- Implement CSRF token validation

**Risk Level:** MEDIUM - Affects conversion rate and user experience

---

### 7. Invalid or Fraudulent Payment Card Information

**Scenario:**  
User enters invalid credit card number, expired card, card with insufficient funds, stolen card information, or intentionally malformed payment data.

**Why This Matters:**
- Payment processing fails
- User confusion about why payment failed
- Potential fraud attempts
- Chargeback issues if fraud succeeds
- PCI compliance violations if not handled properly
- Lost sales from legitimate users with errors

**How to Test This:**

**Invalid Card Format Testing:**
- Card with wrong number of digits: 12345
- All zeros: 0000 0000 0000 0000
- All same digit: 1111 1111 1111 1111
- Letters instead of numbers: abcd efgh ijkl mnop
- Special characters: 1234-5678-9012-3456
- Expired card: valid number but past date

**Expected Behavior:**
- Validate card format client-side (Luhn algorithm)
- Check expiry date is in the future
- Verify CVV is 3-4 digits
- Server-side validation as well
- Clear error messages for each issue
- Never store raw card data (PCI compliance)
- Use tokenization through payment gateway

**Automation Strategy:**
- Test with known invalid card numbers
- Test with expired dates
- Test with various payment gateways
- Verify error messages are user-friendly
- Check that payment is not processed
- Verify logging (excluding sensitive data)
- Test different card types (Visa, Mastercard, Amex)

**Risk Level:** MEDIUM - Affects conversion and security compliance

---

## Additional Edge Cases to Consider

### 8. Browser Back Button After Successful Purchase
**Issue:** User completes order then clicks back button  
**Expected:** Should not create duplicate order, show order confirmation instead

### 9. Multiple Browser Tabs with Same Session
**Issue:** User opens checkout in 2 tabs, cart changes don't sync  
**Expected:** Real-time cart synchronization across tabs using WebSocket or localStorage events

### 10. File Upload with Excessive Size
**Issue:** User uploads 500MB profile picture  
**Expected:** Reject with clear size limit message, prevent server overload

### 11. Timezone Differences for International Users
**Issue:** Users in different timezones see incorrect order times  
**Expected:** Store in UTC, display in user's local timezone

### 12. Mobile Device Screen Rotation During Form Fill
**Issue:** User rotates device, form data is lost  
**Expected:** Preserve form state through orientation changes

### 13. Copy-Paste from External Sources
**Issue:** Pasting content with hidden HTML or malicious code  
**Expected:** Strip all formatting and HTML, keep plain text only

### 14. Third-Party Service Downtime
**Issue:** Payment gateway, email service, or shipping API is down  
**Expected:** Graceful degradation, queue operations, notify user

---

## Testing Priority Matrix

### Priority 0 - Critical (Test Immediately)
- Empty cart checkout
- API 500 errors
- SQL injection vulnerabilities
- Payment card validation
- Concurrent inventory purchases

### Priority 1 - High (Test Soon)
- Network connection loss
- Session timeout handling
- XSS attack prevention
- Race condition testing

### Priority 2 - Medium (Test When Possible)
- Unicode character support
- Browser compatibility
- File upload limits
- Timezone handling

### Priority 3 - Low (Nice to Have)
- Performance edge cases
- Rare user workflows
- Legacy browser support

---

## Recommended Testing Tools

### Security Testing
- OWASP ZAP - Automated security scanner
- Burp Suite - Manual penetration testing
- SQLMap - SQL injection testing

### Load Testing
- k6 - Modern load testing tool
- JMeter - Traditional load testing
- Locust - Python-based load testing

### API Testing
- Postman - Manual API testing
- Newman - Automated Postman tests
- Rest-Assured - API test automation

### Mobile Testing
- Appium - Mobile automation framework
- Network Link Conditioner - Simulate poor networks
- Charles Proxy - Network traffic analysis

---

## Summary and Recommendations

Edge case testing is essential for production-ready applications. The identified scenarios represent real-world problems that significantly impact user experience, security, and business operations.

### Key Takeaways

**Security First:**
- Always test for SQL injection and XSS
- Validate all input on both client and server
- Use parameterized queries and sanitization
- Regular security audits and penetration testing

**User Experience:**
- Provide clear error messages
- Never lose user data
- Handle network issues gracefully
- Support international users (Unicode, timezones)

**Data Integrity:**
- Prevent race conditions with proper locking
- Handle concurrent users correctly
- Validate inventory before purchase
- Use database transactions

**Monitoring and Alerting:**
- Log all edge case occurrences
- Set up alerts for error thresholds
- Monitor API response times
- Track cart abandonment rates

### Implementation Strategy

1. Start with Priority 0 edge cases
2. Integrate security testing into CI/CD
3. Perform regular load testing
4. Monitor production for patterns
5. Update tests based on real incidents
6. Document all edge cases for team reference

---

**End of Document**

Muhammad Yogi Mustofa  
QA Engineer  
February 2, 2026
