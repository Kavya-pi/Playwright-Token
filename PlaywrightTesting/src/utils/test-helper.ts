import { Page, APIRequestContext } from '@playwright/test';
import { Logger } from './logger';
import { Config } from './config';

export class TestHelper {
  private logger = new Logger('TestHelper');

  /**
   * Wait for element to be visible
   */
  async waitForElementVisible(page: Page, selector: string, timeout = 5000): Promise<boolean> {
    try {
      await page.waitForSelector(selector, { timeout });
      this.logger.info(`Element visible: ${selector}`);
      return true;
    } catch (error) {
      this.logger.warn(`Element not visible within ${timeout}ms: ${selector}`);
      return false;
    }
  }

  /**
   * Wait for element to be hidden
   */
  async waitForElementHidden(page: Page, selector: string, timeout = 5000): Promise<boolean> {
    try {
      await page.locator(selector).isHidden({ timeout });
      this.logger.info(`Element hidden: ${selector}`);
      return true;
    } catch (error) {
      this.logger.warn(`Element not hidden within ${timeout}ms: ${selector}`);
      return false;
    }
  }

  /**
   * Get element text
   */
  async getElementText(page: Page, selector: string): Promise<string> {
    try {
      const text = await page.textContent(selector);
      this.logger.info(`Element text: ${text}`);
      return text || '';
    } catch (error) {
      this.logger.error(`Failed to get element text: ${error}`);
      return '';
    }
  }

  /**
   * Check if element exists
   */
  async isElementPresent(page: Page, selector: string): Promise<boolean> {
    try {
      const element = await page.$(selector);
      const exists = element !== null;
      this.logger.info(`Element present: ${selector} - ${exists}`);
      return exists;
    } catch (error) {
      this.logger.error(`Failed to check element presence: ${error}`);
      return false;
    }
  }

  /**
   * Get element attribute
   */
  async getElementAttribute(page: Page, selector: string, attribute: string): Promise<string> {
    try {
      const value = await page.getAttribute(selector, attribute);
      this.logger.info(`Element attribute ${attribute}: ${value}`);
      return value || '';
    } catch (error) {
      this.logger.error(`Failed to get element attribute: ${error}`);
      return '';
    }
  }

  /**
   * Execute JavaScript
   */
  async executeJavaScript(page: Page, script: string): Promise<any> {
    try {
      const result = await page.evaluate(script);
      this.logger.info('JavaScript executed successfully');
      return result;
    } catch (error) {
      this.logger.error(`Failed to execute JavaScript: ${error}`);
      throw error;
    }
  }

  /**
   * Make API request
   */
  async makeAPIRequest(
    request: APIRequestContext,
    method: 'GET' | 'POST' | 'PUT' | 'DELETE',
    endpoint: string,
    data?: any
  ): Promise<any> {
    try {
      const url = `${Config.BASE_URL}${endpoint}`;
      this.logger.info(`Making ${method} request to: ${url}`);

      let response;
      switch (method) {
        case 'GET':
          response = await request.get(url);
          break;
        case 'POST':
          response = await request.post(url, { data });
          break;
        case 'PUT':
          response = await request.put(url, { data });
          break;
        case 'DELETE':
          response = await request.delete(url);
          break;
      }

      const responseData = await response.json().catch(() => ({}));
      this.logger.info(`API Response Status: ${response.status()}`);

      return {
        status: response.status(),
        data: responseData,
      };
    } catch (error) {
      this.logger.error(`API request failed: ${error}`);
      throw error;
    }
  }

  /**
   * Wait for navigation
   */
  async waitForNavigation(page: Page, urlPattern?: RegExp): Promise<void> {
    try {
      if (urlPattern) {
        await page.waitForURL(urlPattern, { timeout: 10000 });
      } else {
        await page.waitForLoadState('networkidle');
      }
      this.logger.info('Navigation completed');
    } catch (error) {
      this.logger.error(`Navigation wait failed: ${error}`);
      throw error;
    }
  }

  /**
   * Get page title
   */
  async getPageTitle(page: Page): Promise<string> {
    const title = await page.title();
    this.logger.info(`Page title: ${title}`);
    return title;
  }

  /**
   * Get current URL
   */
  async getCurrentURL(page: Page): Promise<string> {
    const url = page.url();
    this.logger.info(`Current URL: ${url}`);
    return url;
  }

  /**
   * Delay execution
   */
  async delay(ms: number): Promise<void> {
    this.logger.info(`Waiting for ${ms}ms`);
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export default TestHelper;
