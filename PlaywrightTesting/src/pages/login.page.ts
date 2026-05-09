import { Page } from "@playwright/test";
import { Logger } from "../utils/logger";
import { Config } from "../utils/config";

export class LoginPage {
  private page: Page;
  private logger: Logger;

  // Locators
  private emailInput = 'input[placeholder="you@example.com"]';
  private passwordInput = 'input[placeholder="Enter your password"]';
  private loginButton = 'button:has-text("Sign In")';
  private errorMessage =
    '[role="alert"], .error-message, .alert-danger, .text-red, .error, [aria-label*="error"]';
  private successMessage = ".success-message";

  constructor(page: Page) {
    this.page = page;
    this.logger = new Logger("LoginPage");
  }

  /**
   * Navigate to login page
   */
  async navigateToLogin(): Promise<void> {
    const url = `${Config.BASE_URL}${Config.LOGIN_PAGE}`;
    this.logger.info(`Navigating to login page: ${url}`);
    await this.page.goto(url);
    await this.page.waitForLoadState("networkidle");
  }

  /**
   * Enter email
   */
  async enterEmail(email: string): Promise<void> {
    this.logger.info(`Entering email: ${email}`);
    await this.page.fill(this.emailInput, email);
  }

  /**
   * Enter password
   */
  async enterPassword(password: string): Promise<void> {
    this.logger.info("Entering password");
    await this.page.fill(this.passwordInput, password);
  }

  /**
   * Click login button
   */
  async clickLoginButton(): Promise<void> {
    this.logger.info("Clicking login button");
    await this.page.click(this.loginButton);
    await this.page.waitForLoadState("networkidle");
  }

  /**
   * Login with credentials
   */
  async login(email: string, password: string): Promise<void> {
    await this.navigateToLogin();
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  /**
   * Get error message
   */
  async getErrorMessage(): Promise<string> {
    try {
      // Try multiple selectors to find error message
      const selectors = [
        '[role="alert"]', // ARIA alert
        ".error-message", // CSS class
        ".alert", // Bootstrap style
        ".alert-danger", // Bootstrap danger
        ".text-red", // Red text
        'div:has-text("Invalid")', // Text-based selector
        'p:has-text("Invalid")', // Paragraph with error
      ];

      for (const selector of selectors) {
        try {
          const element = this.page.locator(selector).first();
          const text = await element.textContent({ timeout: 2000 });
          if (text && text.trim()) {
            this.logger.info(`Error message found via "${selector}": ${text}`);
            return text.trim();
          }
        } catch {
          // Try next selector
          continue;
        }
      }

      // If nothing found, check page content
      const pageContent = await this.page.content();
      if (pageContent.includes("Invalid")) {
        this.logger.warn("Error message appears in page but couldn't extract");
        return "Invalid email or password";
      }

      this.logger.error("Error message not found on page");
      return "";
    } catch (error) {
      this.logger.error(`Failed to get error message: ${error}`);
      return "";
    }
  }

  /**
   * Check if login successful
   */
  async isLoginSuccessful(): Promise<boolean> {
    try {
      await this.page.waitForURL(/.*dashboard.*/, { timeout: 5000 });
      this.logger.info("Login successful - redirected to dashboard");
      return true;
    } catch {
      this.logger.warn("Login may have failed - dashboard not found");
      return false;
    }
  }
}

export default LoginPage;
