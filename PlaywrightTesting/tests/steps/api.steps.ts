import { test, expect } from "@playwright/test";
import { Logger } from "../../src/utils/logger";
import { ScreenshotUtil } from "../../src/utils/screenshot";
import { Config } from "../../src/utils/config";
import { APIHelper } from "../../src/utils/api-helper";

const logger = new Logger("APITests");

// SKIPPED: API tests are not applicable - TicketHub uses localStorage, not a backend API
test.describe.skip("API Tests", () => {
  let apiHelper: APIHelper;
  let authToken: string;

  test.beforeEach(async ({ request }) => {
    apiHelper = new APIHelper(request);
  });

  test("Login via API and get token", async () => {
    try {
      logger.info("Testing API login endpoint");

      const userEmail = Config.getUserEmail();
      const userPassword = Config.getUserPassword();

      const response = await apiHelper.loginViaAPI(userEmail, userPassword);

      expect(response.success).toBeTruthy();
      expect(response.status).toBe(200);
      expect(response.data).toBeDefined();
      expect(response.token).toBeDefined();

      authToken = response.token;
      logger.info("API login successful and token obtained");
    } catch (error) {
      logger.error(`Test failed: ${error}`);
      throw error;
    }
  });

  test("Get user profile via API", async ({ page }) => {
    try {
      logger.info("Testing get profile API");

      // First login
      const userEmail = Config.getUserEmail();
      const userPassword = Config.getUserPassword();
      const loginResponse = await apiHelper.loginViaAPI(
        userEmail,
        userPassword,
      );

      expect(loginResponse.success).toBeTruthy();
      authToken = loginResponse.token;

      // Get profile
      const profileResponse = await apiHelper.getUserProfile(authToken);

      expect(profileResponse.success).toBeTruthy();
      expect(profileResponse.status).toBe(200);
      expect(profileResponse.data).toBeDefined();

      logger.info("API profile retrieved successfully");
    } catch (error) {
      logger.error(`Test failed: ${error}`);
      throw error;
    }
  });

  test("Create booking via API", async () => {
    try {
      logger.info("Testing create booking API");

      // First login
      const userEmail = Config.getUserEmail();
      const userPassword = Config.getUserPassword();
      const loginResponse = await apiHelper.loginViaAPI(
        userEmail,
        userPassword,
      );

      expect(loginResponse.success).toBeTruthy();
      authToken = loginResponse.token;

      // Create booking
      const bookingData = {
        tokenType: "standard",
        date: new Date(Date.now() + 86400000).toISOString().split("T")[0],
        time: "10:00",
      };

      const bookingResponse = await apiHelper.createBooking(
        authToken,
        bookingData,
      );

      expect(bookingResponse.status).toBeLessThan(300);

      logger.info("API booking created successfully");
    } catch (error) {
      logger.error(`Test failed: ${error}`);
      throw error;
    }
  });

  test("Get bookings via API", async () => {
    try {
      logger.info("Testing get bookings API");

      // First login
      const userEmail = Config.getUserEmail();
      const userPassword = Config.getUserPassword();
      const loginResponse = await apiHelper.loginViaAPI(
        userEmail,
        userPassword,
      );

      expect(loginResponse.success).toBeTruthy();
      authToken = loginResponse.token;

      // Get bookings
      const bookingsResponse = await apiHelper.getBookings(authToken);

      expect(bookingsResponse.success).toBeTruthy();
      expect(bookingsResponse.status).toBe(200);
      expect(Array.isArray(bookingsResponse.data)).toBeTruthy();

      logger.info(`Retrieved ${bookingsResponse.data.length} bookings`);
    } catch (error) {
      logger.error(`Test failed: ${error}`);
      throw error;
    }
  });

  test("Get tokens via API", async () => {
    try {
      logger.info("Testing get tokens API");

      // First login
      const userEmail = Config.getUserEmail();
      const userPassword = Config.getUserPassword();
      const loginResponse = await apiHelper.loginViaAPI(
        userEmail,
        userPassword,
      );

      expect(loginResponse.success).toBeTruthy();
      authToken = loginResponse.token;

      // Get tokens
      const tokensResponse = await apiHelper.getTokens(authToken);

      expect(tokensResponse.success).toBeTruthy();
      expect(tokensResponse.status).toBe(200);
      expect(Array.isArray(tokensResponse.data)).toBeTruthy();

      logger.info(`Retrieved ${tokensResponse.data.length} tokens`);
    } catch (error) {
      logger.error(`Test failed: ${error}`);
      throw error;
    }
  });

  test("Update settings via API", async () => {
    try {
      logger.info("Testing update settings API");

      // First login
      const userEmail = Config.getUserEmail();
      const userPassword = Config.getUserPassword();
      const loginResponse = await apiHelper.loginViaAPI(
        userEmail,
        userPassword,
      );

      expect(loginResponse.success).toBeTruthy();
      authToken = loginResponse.token;

      // Update settings
      const settingsData = {
        theme: "dark",
        notifications: true,
        language: "en",
      };

      const settingsResponse = await apiHelper.updateSettings(
        authToken,
        settingsData,
      );

      expect(settingsResponse.success).toBeTruthy();

      logger.info("Settings updated successfully via API");
    } catch (error) {
      logger.error(`Test failed: ${error}`);
      throw error;
    }
  });
});
