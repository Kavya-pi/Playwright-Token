import { Page } from "@playwright/test";
import { Logger } from "../utils/logger";
import { Config } from "../utils/config";

export class BookingPage {
  private page: Page;
  private logger: Logger;

  // Locators - Updated to match actual dashboard structure
  private newBookingTab =
    'button:has-text("New Booking"), [role="tab"]:has-text("New Booking"), .nav-item:has-text("New Booking")';
  private myBookingsTab =
    'button:has-text("My Bookings"), [role="tab"]:has-text("My Bookings")';
  private overviewTab =
    'button:has-text("Overview"), [role="tab"]:has-text("Overview")';

  // Form locators - More generic to handle various markup
  private tokenTypeSelect =
    'select, [role="combobox"][aria-label*="type"], [aria-label*="token"]';
  private destinationInput =
    'input[placeholder*="destination"], input[aria-label*="destination"], select[aria-label*="destination"]';
  private dateInput =
    'input[type="date"], input[placeholder*="date"], input[aria-label*="date"]';
  private quantityInput =
    'input[type="number"], input[placeholder*="quantity"], input[aria-label*="quantity"]';
  private bookButton =
    'button:has-text("Book"), button:has-text("Submit"), button[type="submit"]';

  // Success/Error messages
  private successMessage =
    '[role="alert"]:has-text("Success"), .success, .alert-success, .booking-success';
  private errorMessage =
    '[role="alert"]:has-text("Error"), .error, .alert-error, .alert-danger';
  private bookingsList = '[role="table"], .bookings-list, .booking-items';
  private bookingCard = '[role="row"], .booking-card, .booking-item';

  constructor(page: Page) {
    this.page = page;
    this.logger = new Logger("BookingPage");
  }

  /**
   * Navigate to dashboard (user home page)
   */
  async navigateToDashboard(): Promise<void> {
    const url = `${Config.BASE_URL}${Config.DASHBOARD_PAGE}`;
    this.logger.info(`Navigating to dashboard: ${url}`);
    await this.page.goto(url);
    await this.page.waitForLoadState("networkidle");
  }

  /**
   * Navigate to booking form (via dashboard)
   */
  async navigateToBooking(): Promise<void> {
    await this.navigateToDashboard();
    await this.clickNewBookingTab();
  }

  /**
   * Click New Booking tab
   */
  async clickNewBookingTab(): Promise<void> {
    this.logger.info("Clicking New Booking tab");
    const tab = this.page.locator(this.newBookingTab).first();
    await tab.click({ timeout: 10000 });
    await this.page.waitForLoadState("networkidle");
  }

  /**
   * Click My Bookings tab
   */
  async clickMyBookingsTab(): Promise<void> {
    this.logger.info("Clicking My Bookings tab");
    const tab = this.page.locator(this.myBookingsTab).first();
    await tab.click({ timeout: 10000 });
    await this.page.waitForLoadState("networkidle");
  }

  /**
   * Check if booking form is displayed
   */
  async isBookingFormDisplayed(): Promise<boolean> {
    try {
      // Check if book button is visible
      const bookButton = this.page.locator(this.bookButton).first();
      const displayed = await bookButton.isVisible({ timeout: 5000 });
      this.logger.info(`Booking form displayed: ${displayed}`);
      return displayed;
    } catch {
      this.logger.warn("Booking form not visible");
      return false;
    }
  }

  /**
   * Select token type
   */
  async selectTokenType(tokenType: string): Promise<void> {
    this.logger.info(`Selecting token type: ${tokenType}`);
    const select = this.page.locator(this.tokenTypeSelect).first();
    try {
      await select.selectOption(tokenType, { timeout: 10000 });
    } catch {
      // Try clicking if it's not a native select
      await select.click();
      await this.page.locator(`text="${tokenType}"`).first().click();
    }
  }

  /**
   * Select destination
   */
  async selectDestination(destination: string): Promise<void> {
    this.logger.info(`Selecting destination: ${destination}`);
    const input = this.page.locator(this.destinationInput).first();
    try {
      await input.selectOption(destination, { timeout: 10000 });
    } catch {
      // Try filling if it's an input
      await input.fill(destination);
    }
  }

  /**
   * Enter booking date
   */
  async enterBookingDate(date: string): Promise<void> {
    this.logger.info(`Entering booking date: ${date}`);
    const dateInput = this.page.locator(this.dateInput).first();
    await dateInput.fill(date, { timeout: 10000 });
  }

  /**
   * Enter quantity
   */
  async enterQuantity(quantity: number): Promise<void> {
    this.logger.info(`Entering quantity: ${quantity}`);
    const quantityInput = this.page.locator(this.quantityInput).first();
    await quantityInput.fill(String(quantity), { timeout: 10000 });
  }

  /**
   * Click book button
   */
  async clickBookButton(): Promise<void> {
    this.logger.info("Clicking book button");
    const button = this.page.locator(this.bookButton).first();
    await button.click({ timeout: 10000 });
    await this.page.waitForLoadState("networkidle");
  }

  /**
   * Book token with details
   */
  async bookToken(
    tokenType: string,
    destination: string,
    date: string,
    quantity: number = 1,
  ): Promise<void> {
    await this.navigateToBooking();
    await this.selectTokenType(tokenType);
    await this.selectDestination(destination);
    await this.enterBookingDate(date);
    await this.enterQuantity(quantity);
    await this.clickBookButton();
  }

  /**
   * Check if booking was successful
   */
  async isBookingSuccessful(): Promise<boolean> {
    try {
      await this.page.waitForSelector(this.successMessage, { timeout: 5000 });
      this.logger.info("Booking successful");
      return true;
    } catch {
      this.logger.warn("Booking success message not found");
      return false;
    }
  }

  /**
   * Get error message if booking failed
   */
  async getErrorMessage(): Promise<string> {
    try {
      const error = await this.page
        .locator(this.errorMessage)
        .first()
        .textContent({ timeout: 3000 });
      this.logger.info(`Error message: ${error}`);
      return error || "";
    } catch {
      return "";
    }
  }

  /**
   * Get bookings count from My Bookings tab
   */
  async getBookingsCount(): Promise<number> {
    await this.clickMyBookingsTab();
    const bookings = await this.page.locator(this.bookingCard).count();
    this.logger.info(`Total bookings: ${bookings}`);
    return bookings;
  }
}

export default BookingPage;
