import { test, expect, Page } from "@playwright/test";
import { Logger } from "../../src/utils/logger";
import { ScreenshotUtil } from "../../src/utils/screenshot";
import { Config } from "../../src/utils/config";
import LoginPage from "../../src/pages/login.page";

const logger = new Logger("LoginSteps");

// Step: Background - Application is running
test.beforeEach(async ({ page }) => {
  logger.info("Setup: Application is running");
  await page.goto(Config.BASE_URL);
});

test.describe("Login Scenarios", () => {
  let loginPage: LoginPage;
  let page: Page;

  test.beforeEach(({ page: testPage }) => {
    page = testPage;
    loginPage = new LoginPage(page);
  });

  test("Successful login with valid credentials", async () => {
    try {
      // Given: Navigate to login page
      await loginPage.navigateToLogin();
      expect(page.url()).toContain("/login");

      // When: Enter valid credentials
      const userEmail = Config.getUserEmail();
      const userPassword = Config.getUserPassword();

      await loginPage.enterEmail(userEmail);
      await loginPage.enterPassword(userPassword);

      // And: Click login button
      await loginPage.clickLoginButton();

      // Then: Should be logged in successfully
      const isLoggedIn = await loginPage.isLoginSuccessful();
      expect(isLoggedIn).toBeTruthy();

      logger.info("Test passed: Successful login with valid credentials");
    } catch (error) {
      logger.error(`Test failed: ${error}`);
      await ScreenshotUtil.takeScreenshotOnFailure(
        page,
        "successful_login_with_valid_credentials",
        "Login",
      );
      throw error;
    }
  });

  test("Failed login with invalid email", async () => {
    try {
      // Given: Navigate to login page
      await loginPage.navigateToLogin();

      // When: Enter invalid email
      await loginPage.enterEmail("invaliduser@example.com");
      await loginPage.enterPassword(Config.getUserPassword());

      // And: Click login button
      await loginPage.clickLoginButton();

      // Then: Should see error message
      const errorMessage = await loginPage.getErrorMessage();
      expect(errorMessage).toContain("Invalid credentials");

      logger.info("Test passed: Failed login with invalid email");
    } catch (error) {
      logger.error(`Test failed: ${error}`);
      await ScreenshotUtil.takeScreenshotOnFailure(
        page,
        "failed_login_invalid_email",
        "Login",
      );
      throw error;
    }
  });

  test("Failed login with invalid password", async () => {
    try {
      // Given: Navigate to login page
      await loginPage.navigateToLogin();

      // When: Enter invalid password
      await loginPage.enterEmail(Config.getUserEmail());
      await loginPage.enterPassword("WrongPassword123");

      // And: Click login button
      await loginPage.clickLoginButton();

      // Then: Should see error message
      const errorMessage = await loginPage.getErrorMessage();
      expect(errorMessage).toContain("Invalid credentials");

      logger.info("Test passed: Failed login with invalid password");
    } catch (error) {
      logger.error(`Test failed: ${error}`);
      await ScreenshotUtil.takeScreenshotOnFailure(
        page,
        "failed_login_invalid_password",
        "Login",
      );
      throw error;
    }
  });

  test("Failed login with empty fields", async () => {
    try {
      // Given: Navigate to login page
      await loginPage.navigateToLogin();

      // When: Click login without entering credentials
      await loginPage.clickLoginButton();

      // Then: Should see validation error
      const errorMessage = await page.textContent(".validation-error");
      expect(errorMessage).toContain("Email is required");

      logger.info("Test passed: Failed login with empty fields");
    } catch (error) {
      logger.error(`Test failed: ${error}`);
      await ScreenshotUtil.takeScreenshotOnFailure(
        page,
        "failed_login_empty_fields",
        "Login",
      );
      throw error;
    }
  });
});
