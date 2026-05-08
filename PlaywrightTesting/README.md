# Playwright BDD Token Booking Test Automation Framework

A comprehensive test automation framework built with Playwright and BDD (Behavior-Driven Development) for testing a token booking system.

## 📋 Features

- **BDD Framework**: Cucumber-style feature files with step definitions
- **Page Object Model (POM)**: Maintainable and reusable page objects
- **Encrypted Credentials**: Secure credential management using crypto-js
- **Screenshot on Failure**: Automatic screenshots captured when tests fail
- **Environment Management**: Centralized configuration and URL management
- **Comprehensive Logging**: Detailed test execution logs
- **Multi-browser Support**: Run tests on Chrome, Firefox, and Safari
- **Video Recording**: Automatic video capture on test failures
- **HTML Reports**: Beautiful HTML test reports

## 📁 Project Structure

```
PlaywrightTesting/
├── src/
│   ├── pages/                  # Page Object Models
│   │   ├── login.page.ts       # Login page interactions
│   │   └── booking.page.ts     # Booking page interactions
│   └── utils/                  # Utility functions
│       ├── encryption.ts       # Credential encryption/decryption
│       ├── logger.ts          # Logging utility
│       ├── config.ts          # Configuration management
│       ├── screenshot.ts      # Screenshot utility
│       └── test-helper.ts     # Common test helper functions
├── tests/
│   ├── features/              # Gherkin feature files
│   │   ├── login.feature      # Login scenarios
│   │   └── booking.feature    # Booking scenarios
│   └── steps/                 # Step definitions
│       ├── login.steps.ts     # Login test steps
│       └── booking.steps.ts   # Booking test steps
├── playwright.config.ts        # Playwright configuration
├── .env                       # Environment variables (encrypted)
├── .env.example              # Environment template
├── package.json              # Dependencies
└── README.md                 # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or navigate to the project**
```bash
cd PlaywrightTesting
```

2. **Install dependencies**
```bash
npm install
```

3. **Install Playwright browsers**
```bash
npx playwright install
```

## ⚙️ Configuration

### Environment Setup

1. **Copy .env.example to .env**
```bash
cp .env.example .env
```

2. **Edit .env file with your settings**
```
BASE_URL=http://localhost:3000
API_LOGIN_URL=http://localhost:3000/api/auth/login
API_BOOKING_URL=http://localhost:3000/api/booking
```

### Credential Encryption

1. **Generate encrypted credentials**:

Create a file `encrypt-credentials.js`:
```javascript
const CryptoJS = require('crypto-js');

const ENCRYPTION_KEY = 'PlaywrightBDDTestingFramework2024SecureKey123';

function encrypt(text) {
  const encrypted = CryptoJS.AES.encrypt(text, ENCRYPTION_KEY).toString();
  console.log(`Encrypted: ${encrypted}`);
}

// Encrypt your credentials
encrypt('user@example.com');           // USER_EMAIL_ENCRYPTED
encrypt('TestPassword@123');           // USER_PASSWORD_ENCRYPTED
encrypt('admin@example.com');          // ADMIN_EMAIL_ENCRYPTED
encrypt('AdminPassword@123');          // ADMIN_PASSWORD_ENCRYPTED
```

2. **Run the encryption script**:
```bash
node encrypt-credentials.js
```

3. **Copy encrypted values to .env file**

## 🧪 Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode (see browser)
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run tests in UI mode (interactive)
```bash
npm run test:ui
```

### Run tests on specific browser
```bash
npm run test:chrome
npm run test:firefox
npm run test:webkit
```

### View test report
```bash
npm run test:report
```

## 📚 Available URLs & Endpoints

### Base URL
```
http://localhost:3000
```

### API Endpoints
```
Login:    http://localhost:3000/api/auth/login
Booking:  http://localhost:3000/api/booking
Tokens:   http://localhost:3000/api/tokens
Users:    http://localhost:3000/api/users
Settings: http://localhost:3000/api/settings
```

### UI Routes
```
Login:     /login
Booking:   /booking
Tokens:    /tokens
Dashboard: /dashboard
Profile:   /profile
Settings:  /settings
```

## 🔐 Test Credentials

The framework uses encrypted credentials. Default test data:

**Regular User:**
- Email: `user@example.com`
- Password: `TestPassword@123`

**Admin User:**
- Email: `admin@example.com`
- Password: `AdminPassword@123`

Access credentials via:
```typescript
import { Config } from './src/utils/config';

const userEmail = Config.getUserEmail();
const userPassword = Config.getUserPassword();
const adminEmail = Config.getAdminEmail();
const adminPassword = Config.getAdminPassword();
```

## 📸 Screenshots and Logs

### Screenshots
- **Location**: `./screenshots/`
- **Trigger**: Automatically captured on test failure
- **Format**: `<scenario>_<test-name>_<timestamp>.png`

### Logs
- **Location**: `./logs/`
- **Format**: `test_YYYY-MM-DD.log`
- **Levels**: INFO, WARN, ERROR, DEBUG

### Videos
- **Location**: `./videos/`
- **Trigger**: Captured on test failure
- **Format**: `<test-name>.webm`

## 📖 Writing New Tests

### Create a Feature File

1. Create `tests/features/yourfeature.feature`:
```gherkin
Feature: Your Feature Name
  As a user
  I want to do something
  So that I can achieve a goal

  Scenario: Your scenario
    Given I have setup something
    When I perform an action
    Then I should see a result
```

### Create Step Definitions

2. Create `tests/steps/yourfeature.steps.ts`:
```typescript
import { test, expect, Page } from '@playwright/test';
import { Logger } from '../utils/logger';
import { ScreenshotUtil } from '../utils/screenshot';

const logger = new Logger('YourFeatureSteps');

test.describe('Your Feature Tests', () => {
  test('Your scenario name', async ({ page }) => {
    try {
      // Test implementation
      expect(true).toBeTruthy();
    } catch (error) {
      logger.error(`Test failed: ${error}`);
      await ScreenshotUtil.takeScreenshotOnFailure(page, 'your_test_name');
      throw error;
    }
  });
});
```

## 🛠️ Utility Usage Examples

### Using Config
```typescript
import { Config } from './src/utils/config';

const baseUrl = Config.BASE_URL;
const loginEndpoint = Config.API_LOGIN_URL;
const email = Config.getUserEmail();
```

### Using Logger
```typescript
import { Logger } from './src/utils/logger';

const logger = new Logger('MyTest');
logger.info('Information message');
logger.warn('Warning message');
logger.error('Error message');
logger.debug('Debug message');
```

### Using Screenshots
```typescript
import { ScreenshotUtil } from './src/utils/screenshot';

// On failure
await ScreenshotUtil.takeScreenshotOnFailure(page, 'test_name', 'scenario_name');

// Custom screenshot
await ScreenshotUtil.takeCustomScreenshot(page, 'my_screenshot');

// Element screenshot
await ScreenshotUtil.takeElementScreenshot(page, '.selector', 'element_name');
```

### Using TestHelper
```typescript
import TestHelper from './src/utils/test-helper';

const helper = new TestHelper();

await helper.waitForElementVisible(page, '.selector');
const text = await helper.getElementText(page, '.selector');
const exists = await helper.isElementPresent(page, '.selector');
await helper.delay(1000);
```

## 🔒 Security Best Practices

1. **Never commit .env file** to version control
2. **Use strong encryption keys** in production
3. **Rotate credentials** regularly
4. **Don't log sensitive information**
5. **Use environment-specific configs** for different environments

## 📊 CI/CD Integration

### GitHub Actions Example

```yaml
name: Playwright Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm install
      - run: npx playwright install --with-deps
      - run: npm test
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
```

## 🐛 Troubleshooting

### Tests not running
- Ensure Node.js is installed: `node --version`
- Install dependencies: `npm install`
- Install Playwright browsers: `npx playwright install`

### Decryption errors
- Verify encryption key matches in .env
- Check encrypted credentials are valid
- Re-encrypt credentials if needed

### Screenshot not taken
- Verify `./screenshots/` directory exists
- Check file permissions
- Ensure page is valid

### Connection timeouts
- Verify application is running on BASE_URL
- Check network connectivity
- Increase timeout values in .env

## 📝 Test Report Example

After running tests, view the HTML report:
```bash
npm run test:report
```

The report includes:
- Test summary (passed/failed)
- Execution time
- Screenshots from failed tests
- Video recordings
- Detailed error messages

## 🤝 Contributing

When adding new features:
1. Create feature file in `tests/features/`
2. Create step definitions in `tests/steps/`
3. Update page objects in `src/pages/`
4. Add utilities if needed in `src/utils/`
5. Update this README

## 📄 License

ISC

## 📧 Support

For issues and questions, please create an issue in the project repository.

---

**Happy Testing! 🎭🚀**
