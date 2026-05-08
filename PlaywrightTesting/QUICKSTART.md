# 🚀 Quick Start Guide - Playwright BDD Testing Framework

This guide will help you get the framework up and running in minutes.

## Step 1: Install Node.js

If you don't have Node.js installed:

1. Download from [nodejs.org](https://nodejs.org/)
2. Install Node.js (v16 or higher)
3. Verify installation:
   ```bash
   node --version
   npm --version
   ```

## Step 2: Install Dependencies

Navigate to the project folder and install all required packages:

```bash
npm install
```

Then install Playwright browsers:

```bash
npx playwright install
```

## Step 3: Configure Environment

### Create .env File

```bash
# Copy the example
cp .env.example .env

# OR on Windows
copy .env.example .env
```

### Set Base URL

Edit `.env` file and ensure:

```
BASE_URL=http://localhost:3000
ENVIRONMENT=local
```

### Setup Encrypted Credentials

1. **Run the encryption script:**

   ```bash
   node scripts/encrypt-credentials.js
   ```

2. **Enter credentials when prompted:**
   - User Email: `user@example.com`
   - User Password: `TestPassword@123`
   - Admin Email: `admin@example.com`
   - Admin Password: `AdminPassword@123`

3. **Copy the output to .env file** in the Encrypted Credentials section

## Step 4: Verify Setup

Run a quick test to verify everything is working:

```bash
npm test
```

You should see tests running!

## Step 5: Explore Available Tests

### Feature Files

- **Login Tests**: `tests/features/login.feature`
- **Booking Tests**: `tests/features/booking.feature`

### Run Specific Tests

```bash
# Run with UI
npm run test:ui

# Run in headed mode (see browser)
npm run test:headed

# Run in debug mode
npm run test:debug

# Run on specific browser
npm run test:chrome
npm run test:firefox
npm run test:webkit
```

## Project Structure

```
📦 PlaywrightTesting
├── 📂 src/                 # Source code
│   ├── 📂 pages/          # Page Objects
│   │   ├── login.page.ts
│   │   └── booking.page.ts
│   └── 📂 utils/          # Utilities
│       ├── config.ts
│       ├── encryption.ts
│       ├── logger.ts
│       ├── screenshot.ts
│       └── test-helper.ts
├── 📂 tests/              # Tests
│   ├── 📂 features/      # BDD Feature files
│   │   ├── login.feature
│   │   └── booking.feature
│   └── 📂 steps/         # Step Implementations
│       ├── login.steps.ts
│       └── booking.steps.ts
├── 📂 scripts/           # Helper scripts
│   └── encrypt-credentials.js
├── 📂 screenshots/       # Auto-generated on failures
├── 📂 videos/           # Auto-generated on failures
├── 📂 logs/             # Auto-generated logs
├── 📄 .env              # Environment variables (DO NOT COMMIT)
├── 📄 .env.example      # Template
├── 📄 playwright.config.ts
├── 📄 tsconfig.json
└── 📄 package.json
```

## 🔐 URLs & Credentials Quick Reference

### Base URL

```
http://localhost:3000
```

### API Endpoints

| Purpose  | URL                                    |
| -------- | -------------------------------------- |
| Login    | `http://localhost:3000/api/auth/login` |
| Booking  | `http://localhost:3000/api/booking`    |
| Tokens   | `http://localhost:3000/api/tokens`     |
| Users    | `http://localhost:3000/api/users`      |
| Settings | `http://localhost:3000/api/settings`   |

### UI Routes

| Page      | Route        |
| --------- | ------------ |
| Login     | `/login`     |
| Booking   | `/booking`   |
| Tokens    | `/tokens`    |
| Dashboard | `/dashboard` |
| Profile   | `/profile`   |
| Settings  | `/settings`  |

### Test Credentials

| Role  | Email             | Password          |
| ----- | ----------------- | ----------------- |
| User  | user@example.com  | TestPassword@123  |
| Admin | admin@example.com | AdminPassword@123 |

## 📸 Test Reports

After running tests, view the report:

```bash
npm run test:report
```

Reports include:

- ✅ Passed/Failed tests
- 📷 Screenshots from failures
- 🎥 Video recordings
- ⏱️ Execution times
- 📊 Statistics

## 🐛 Common Issues

### Issue: "Cannot find module"

**Solution:**

```bash
npm install
```

### Issue: "Playwright browsers not installed"

**Solution:**

```bash
npx playwright install
```

### Issue: "Connection refused" error

**Solution:**

- Ensure your application is running on `http://localhost:3000`
- Check if the port is correct in `.env` file

### Issue: "Decryption failed"

**Solution:**

- Run encryption script again: `node scripts/encrypt-credentials.js`
- Verify `ENCRYPTION_KEY` in `.env` is not empty

## 💡 Tips

1. **Use UI Mode for Development**

   ```bash
   npm run test:ui
   ```

   Great for writing and debugging tests interactively.

2. **Debug Specific Test**

   ```bash
   npm run test:debug
   ```

   Opens debugger for step-by-step execution.

3. **Watch Screenshots**

   ```bash
   # After test run
   start screenshots/
   ```

   View automatically captured failure screenshots.

4. **Check Logs**
   ```bash
   cat logs/test_YYYY-MM-DD.log
   ```
   View detailed test execution logs.

## 🎯 Next Steps

1. **Run Sample Tests**

   ```bash
   npm test
   ```

2. **Create New Test**
   - Add feature file in `tests/features/`
   - Implement steps in `tests/steps/`

3. **View Reports**

   ```bash
   npm run test:report
   ```

4. **Integrate with CI/CD**
   - Use provided GitHub Actions example in README.md

## 📖 Learn More

- [Playwright Documentation](https://playwright.dev/)
- [BDD with Cucumber](https://cucumber.io/)
- [Testing Best Practices](https://playwright.dev/docs/best-practices)

## ❓ Need Help?

- Check the main [README.md](./README.md)
- Review [playwright.config.ts](./playwright.config.ts)
- Check logs in `logs/` directory
- Review screenshots in `screenshots/` directory

---

**You're all set! 🎉 Happy testing!**
