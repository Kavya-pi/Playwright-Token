import { APIRequestContext } from "@playwright/test";
import { Logger } from "./logger";
import { Config } from "./config";

export class APIHelper {
  private logger: Logger;
  private request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.logger = new Logger("APIHelper");
    this.request = request;
  }

  /**
   * Login via API
   */
  async loginViaAPI(email: string, password: string): Promise<any> {
    try {
      this.logger.info(`Attempting API login for: ${email}`);

      const response = await this.request.post(Config.API_LOGIN_URL, {
        data: {
          email,
          password,
        },
      });

      const status = response.status();
      const data = await response.json();

      this.logger.info(`Login API response status: ${status}`);

      if (status === 200 || status === 201) {
        this.logger.info("Login successful via API");
        return {
          success: true,
          status,
          data,
          token: data.token || data.accessToken,
        };
      } else {
        this.logger.warn(`Login failed with status: ${status}`);
        return {
          success: false,
          status,
          data,
        };
      }
    } catch (error) {
      this.logger.error(`API login failed: ${error}`);
      throw error;
    }
  }

  /**
   * Create booking via API
   */
  async createBooking(token: string, bookingData: any): Promise<any> {
    try {
      this.logger.info("Creating booking via API");

      const response = await this.request.post(Config.API_BOOKING_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        data: bookingData,
      });

      const status = response.status();
      const data = await response.json();

      this.logger.info(`Booking creation response status: ${status}`);

      return {
        success: status === 200 || status === 201,
        status,
        data,
      };
    } catch (error) {
      this.logger.error(`Booking creation failed: ${error}`);
      throw error;
    }
  }

  /**
   * Get bookings via API
   */
  async getBookings(token: string): Promise<any> {
    try {
      this.logger.info("Fetching bookings via API");

      const response = await this.request.get(Config.API_BOOKING_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const status = response.status();
      const data = await response.json();

      this.logger.info(`Get bookings response status: ${status}`);

      return {
        success: status === 200,
        status,
        data,
      };
    } catch (error) {
      this.logger.error(`Get bookings failed: ${error}`);
      throw error;
    }
  }

  /**
   * Get tokens via API
   */
  async getTokens(token: string): Promise<any> {
    try {
      this.logger.info("Fetching tokens via API");

      const response = await this.request.get(Config.API_TOKENS_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const status = response.status();
      const data = await response.json();

      this.logger.info(`Get tokens response status: ${status}`);

      return {
        success: status === 200,
        status,
        data,
      };
    } catch (error) {
      this.logger.error(`Get tokens failed: ${error}`);
      throw error;
    }
  }

  /**
   * Get user profile via API
   */
  async getUserProfile(token: string): Promise<any> {
    try {
      this.logger.info("Fetching user profile via API");

      const response = await this.request.get(
        `${Config.API_USERS_URL}/profile`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const status = response.status();
      const data = await response.json();

      this.logger.info(`Get profile response status: ${status}`);

      return {
        success: status === 200,
        status,
        data,
      };
    } catch (error) {
      this.logger.error(`Get profile failed: ${error}`);
      throw error;
    }
  }

  /**
   * Update settings via API
   */
  async updateSettings(token: string, settings: any): Promise<any> {
    try {
      this.logger.info("Updating settings via API");

      const response = await this.request.put(Config.API_SETTINGS_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        data: settings,
      });

      const status = response.status();
      const data = await response.json();

      this.logger.info(`Update settings response status: ${status}`);

      return {
        success: status === 200,
        status,
        data,
      };
    } catch (error) {
      this.logger.error(`Update settings failed: ${error}`);
      throw error;
    }
  }

  /**
   * Delete booking via API
   */
  async deleteBooking(token: string, bookingId: string): Promise<any> {
    try {
      this.logger.info(`Deleting booking: ${bookingId}`);

      const response = await this.request.delete(
        `${Config.API_BOOKING_URL}/${bookingId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const status = response.status();
      const data = await response.json().catch(() => ({}));

      this.logger.info(`Delete booking response status: ${status}`);

      return {
        success: status === 200 || status === 204,
        status,
        data,
      };
    } catch (error) {
      this.logger.error(`Delete booking failed: ${error}`);
      throw error;
    }
  }

  /**
   * Make generic API request
   */
  async makeRequest(
    method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH",
    endpoint: string,
    token?: string,
    data?: any,
  ): Promise<any> {
    try {
      const url = `${Config.BASE_URL}${endpoint}`;
      const headers: any = {};

      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      if (data) {
        headers["Content-Type"] = "application/json";
      }

      this.logger.info(`Making ${method} request to: ${url}`);

      let response;

      switch (method) {
        case "GET":
          response = await this.request.get(url, { headers });
          break;
        case "POST":
          response = await this.request.post(url, { headers, data });
          break;
        case "PUT":
          response = await this.request.put(url, { headers, data });
          break;
        case "DELETE":
          response = await this.request.delete(url, { headers });
          break;
        case "PATCH":
          response = await this.request.patch(url, { headers, data });
          break;
      }

      const status = response.status();
      const responseData = await response.json().catch(() => ({}));

      this.logger.info(`Response status: ${status}`);

      return {
        success: status >= 200 && status < 300,
        status,
        data: responseData,
      };
    } catch (error) {
      this.logger.error(`API request failed: ${error}`);
      throw error;
    }
  }
}

export default APIHelper;
