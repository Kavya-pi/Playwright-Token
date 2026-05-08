import { Page } from "@playwright/test";
import { Logger } from "../utils/logger";
import { Config } from "../utils/config";

export class LoginPage {
  private page: Page;
  private logger: Logger;

  // Locators
  private emailInput = 'input[name="email"]';
  private passwordInput = 'input[name="password"]';
  private loginButton = 'button:has-text("Login")';
  private errorMessage = ".error-message";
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
    const error = await this.page.textContent(this.errorMessage);
    this.logger.info(`Error message: ${error}`);
    return error || "";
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
