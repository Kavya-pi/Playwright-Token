import { Page } from "@playwright/test";
import { Logger } from "../utils/logger";
import { Config } from "../utils/config";

export class BookingPage {
  private page: Page;
  private logger: Logger;

  // Locators
  private bookingTitle = 'h1:has-text("Book Token")';
  private tokenTypeSelect = 'select[name="tokenType"]';
  private dateInput = 'input[name="date"]';
  private timeInput = 'input[name="time"]';
  private bookButton = 'button:has-text("Book Now")';
  private successMessage = ".booking-success";
  private bookingsList = ".bookings-list";
  private bookingCard = ".booking-card";

  constructor(page: Page) {
    this.page = page;
    this.logger = new Logger("BookingPage");
  }

  /**
   * Navigate to booking page
   */
  async navigateToBooking(): Promise<void> {
    const url = `${Config.BASE_URL}${Config.BOOKING_PAGE}`;
    this.logger.info(`Navigating to booking page: ${url}`);
    await this.page.goto(url);
    await this.page.waitForLoadState("networkidle");
  }

  /**
   * Check if booking page is displayed
   */
  async isBookingPageDisplayed(): Promise<boolean> {
    const displayed = await this.page.isVisible(this.bookingTitle);
    this.logger.info(`Booking page displayed: ${displayed}`);
    return displayed;
  }

  /**
   * Select token type
   */
  async selectTokenType(tokenType: string): Promise<void> {
    this.logger.info(`Selecting token type: ${tokenType}`);
    await this.page.selectOption(this.tokenTypeSelect, tokenType);
  }

  /**
   * Enter booking date
   */
  async enterBookingDate(date: string): Promise<void> {
    this.logger.info(`Entering booking date: ${date}`);
    await this.page.fill(this.dateInput, date);
  }

  /**
   * Enter booking time
   */
  async enterBookingTime(time: string): Promise<void> {
    this.logger.info(`Entering booking time: ${time}`);
    await this.page.fill(this.timeInput, time);
  }

  /**
   * Click book button
   */
  async clickBookButton(): Promise<void> {
    this.logger.info("Clicking book button");
    await this.page.click(this.bookButton);
    await this.page.waitForLoadState("networkidle");
  }

  /**
   * Book token with details
   */
  async bookToken(
    tokenType: string,
    date: string,
    time: string,
  ): Promise<void> {
    await this.navigateToBooking();
    await this.selectTokenType(tokenType);
    await this.enterBookingDate(date);
    await this.enterBookingTime(time);
    await this.clickBookButton();
  }

  /**
   * Check if booking successful
   */
  async isBookingSuccessful(): Promise<boolean> {
    try {
      await this.page.waitForSelector(this.successMessage, { timeout: 5000 });
      this.logger.info("Booking successful");
      return true;
    } catch {
      this.logger.warn("Booking may have failed");
      return false;
    }
  }

  /**
   * Get bookings count
   */
  async getBookingsCount(): Promise<number> {
    const bookings = await this.page.locator(this.bookingCard).count();
    this.logger.info(`Total bookings: ${bookings}`);
    return bookings;
  }
}

export default BookingPage;
