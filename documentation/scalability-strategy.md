a. If you had to scale this to 100+ test cases, how would you approach it?
"Saya akan organize tests berdasarkan feature/module:
- tests/login/
- tests/checkout/
- tests/product/
dll....

Menggunakan Page Object Model untuk reusable code.
Jalankan parallel testing (10 workers) untuk speed.
Pisahkan test data ke file JSON terpisah."

atau 
### Organization Structure
Saya akan organize tests berdasarkan feature module...

### Parallel Execution
Untuk speed, saya akan configure Playwright dengan 10 workers...

### Test Data Management
Test data akan dipisah ke JSON files...


b. Framework suggestions
"Saya recommend tetap pakai Playwright karena:
- Support parallel execution
- Fast dan stable
- Built-in API testing
- Cross-browser support

Tambahan tools:
- k6 untuk load testing
- Appium untuk mobile testing
- OWASP ZAP untuk security testing"


c. CI/CD integration ideas
"CI/CD Strategy:
1. GitHub Actions pipeline
2. Run smoke tests setiap push ke main branch (5 menit)
3. Run full regression setiap pull request (30 menit)
4. Run nightly tests jam 2 pagi (semua tests)
5. Send Slack notification kalau failed
6. Auto-generate test report dan upload ke artifact"


d. Long-term maintenance strategy
"Maintenance Strategy:
1. Page Object Model - update locators di 1 tempat aja
2. Code review mandatory untuk test baru
3. Monthly cleanup - hapus deprecated tests
4. Documentation lengkap di README
5. Test ownership - setiap feature ada owner
6. Quarterly training untuk QA team
7. Monitor flaky tests, fix immediately"
