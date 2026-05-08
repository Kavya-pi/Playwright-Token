import { Page, BrowserContext } from '@playwright/test';
import path from 'path';
import fs from 'fs';
import { Logger } from './logger';

export class ScreenshotUtil {
  private static screenshotDir = process.env.SCREENSHOT_PATH || './screenshots';
  private static logger = new Logger('ScreenshotUtil');

  /**
   * Initialize screenshot directory
   */
  static initializeScreenshotDir(): void {
    if (!fs.existsSync(this.screenshotDir)) {
      fs.mkdirSync(this.screenshotDir, { recursive: true });
      this.logger.info(`Screenshot directory created at: ${this.screenshotDir}`);
    }
  }

  /**
   * Take screenshot on test failure
   * @param page - Playwright page object
   * @param testName - Name of the test
   * @param scenario - Scenario name for additional context
   */
  static async takeScreenshotOnFailure(
    page: Page,
    testName: string,
    scenario?: string
  ): Promise<string> {
    try {
      this.initializeScreenshotDir();

      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const screenshotName = scenario 
        ? `${scenario}_${testName}_${timestamp}.png`
        : `${testName}_${timestamp}.png`;

      const screenshotPath = path.join(this.screenshotDir, screenshotName);

      await page.screenshot({ path: screenshotPath, fullPage: true });
      this.logger.info(`Screenshot saved: ${screenshotPath}`);

      return screenshotPath;
    } catch (error) {
      this.logger.error(`Failed to take screenshot: ${error}`);
      throw error;
    }
  }

  /**
   * Take screenshot with custom name
   * @param page - Playwright page object
   * @param customName - Custom name for the screenshot
   */
  static async takeCustomScreenshot(page: Page, customName: string): Promise<string> {
    try {
      this.initializeScreenshotDir();

      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const screenshotName = `${customName}_${timestamp}.png`;
      const screenshotPath = path.join(this.screenshotDir, screenshotName);

      await page.screenshot({ path: screenshotPath, fullPage: true });
      this.logger.info(`Custom screenshot saved: ${screenshotPath}`);

      return screenshotPath;
    } catch (error) {
      this.logger.error(`Failed to take custom screenshot: ${error}`);
      throw error;
    }
  }

  /**
   * Take screenshot of specific element
   * @param page - Playwright page object
   * @param selector - CSS selector of element
   * @param elementName - Name of the element for screenshot naming
   */
  static async takeElementScreenshot(
    page: Page,
    selector: string,
    elementName: string
  ): Promise<string> {
    try {
      this.initializeScreenshotDir();

      const element = await page.$(selector);
      if (!element) {
        throw new Error(`Element not found: ${selector}`);
      }

      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const screenshotName = `element_${elementName}_${timestamp}.png`;
      const screenshotPath = path.join(this.screenshotDir, screenshotName);

      await element.screenshot({ path: screenshotPath });
      this.logger.info(`Element screenshot saved: ${screenshotPath}`);

      return screenshotPath;
    } catch (error) {
      this.logger.error(`Failed to take element screenshot: ${error}`);
      throw error;
    }
  }

  /**
   * Get all screenshots from directory
   */
  static getAllScreenshots(): string[] {
    try {
      if (!fs.existsSync(this.screenshotDir)) {
        return [];
      }
      return fs.readdirSync(this.screenshotDir);
    } catch (error) {
      this.logger.error(`Failed to retrieve screenshots: ${error}`);
      return [];
    }
  }

  /**
   * Clear all screenshots
   */
  static clearScreenshots(): void {
    try {
      if (fs.existsSync(this.screenshotDir)) {
        fs.rmSync(this.screenshotDir, { recursive: true });
        this.logger.info('Screenshots cleared');
      }
    } catch (error) {
      this.logger.error(`Failed to clear screenshots: ${error}`);
    }
  }
}

export default ScreenshotUtil;
