import dotenv from "dotenv";
import { EncryptionUtil } from "./encryption";

dotenv.config();

export class Config {
  // Base Configuration
  static readonly BASE_URL = process.env.BASE_URL || "http://localhost:3000";
  static readonly ENVIRONMENT = process.env.ENVIRONMENT || "local";
  static readonly BROWSER = process.env.BROWSER || "chromium";

  // API Endpoints
  static readonly API_LOGIN_URL =
    process.env.API_LOGIN_URL || `${this.BASE_URL}/api/auth/login`;
  static readonly API_BOOKING_URL =
    process.env.API_BOOKING_URL || `${this.BASE_URL}/api/booking`;
  static readonly API_TOKENS_URL =
    process.env.API_TOKENS_URL || `${this.BASE_URL}/api/tokens`;
  static readonly API_USERS_URL =
    process.env.API_USERS_URL || `${this.BASE_URL}/api/users`;
  static readonly API_SETTINGS_URL =
    process.env.API_SETTINGS_URL || `${this.BASE_URL}/api/settings`;

  // UI Routes
  static readonly LOGIN_PAGE = process.env.LOGIN_PAGE || "/login";
  static readonly BOOKING_PAGE = process.env.BOOKING_PAGE || "/booking";
  static readonly TOKENS_PAGE = process.env.TOKENS_PAGE || "/tokens";
  static readonly DASHBOARD_PAGE = process.env.DASHBOARD_PAGE || "/dashboard";
  static readonly PROFILE_PAGE = process.env.PROFILE_PAGE || "/profile";
  static readonly SETTINGS_PAGE = process.env.SETTINGS_PAGE || "/settings";

  // Timeouts
  static readonly PAGE_LOAD_TIMEOUT = parseInt(
    process.env.PAGE_LOAD_TIMEOUT || "30000",
  );
  static readonly ELEMENT_WAIT_TIMEOUT = parseInt(
    process.env.ELEMENT_WAIT_TIMEOUT || "10000",
  );
  static readonly API_TIMEOUT = parseInt(process.env.API_TIMEOUT || "15000");

  // Screenshot Settings
  static readonly SCREENSHOT_ON_FAILURE =
    process.env.SCREENSHOT_ON_FAILURE === "true";
  static readonly SCREENSHOT_PATH =
    process.env.SCREENSHOT_PATH || "./screenshots";
  static readonly VIDEO_ON_FAILURE = process.env.VIDEO_ON_FAILURE === "true";
  static readonly VIDEO_PATH = process.env.VIDEO_PATH || "./videos";

  /**
   * Get decrypted user email
   */
  static getUserEmail(): string {
    const encrypted = process.env.USER_EMAIL_ENCRYPTED || "";
    try {
      const decrypted = encrypted ? EncryptionUtil.decrypt(encrypted) : "";
      // If decrypted value looks like encrypted data (didn't decrypt properly), use default
      if (decrypted && !decrypted.includes("@")) {
        return "alice@example.com";
      }
      return decrypted || "alice@example.com";
    } catch {
      return "alice@example.com";
    }
  }

  /**
   * Get decrypted user password
   */
  static getUserPassword(): string {
    const encrypted = process.env.USER_PASSWORD_ENCRYPTED || "";
    try {
      const decrypted = encrypted ? EncryptionUtil.decrypt(encrypted) : "";
      // If decrypted value is invalid, use default
      if (decrypted && decrypted.length < 5) {
        return "password123";
      }
      return decrypted || "password123";
    } catch {
      return "password123";
    }
  }

  /**
   * Get decrypted admin email
   */
  static getAdminEmail(): string {
    const encrypted = process.env.ADMIN_EMAIL_ENCRYPTED || "";
    try {
      const decrypted = encrypted ? EncryptionUtil.decrypt(encrypted) : "";
      // If decrypted value looks like encrypted data (didn't decrypt properly), use default
      if (decrypted && !decrypted.includes("@")) {
        return "admin@tickethub.com";
      }
      return decrypted || "admin@tickethub.com";
    } catch {
      return "admin@tickethub.com";
    }
  }

  /**
   * Get decrypted admin password
   */
  static getAdminPassword(): string {
    const encrypted = process.env.ADMIN_PASSWORD_ENCRYPTED || "";
    try {
      const decrypted = encrypted ? EncryptionUtil.decrypt(encrypted) : "";
      // If decrypted value is invalid, use default
      if (decrypted && decrypted.length < 5) {
        return "admin123";
      }
      return decrypted || "admin123";
    } catch {
      return "admin123";
    }
  }

  /**
   * Get all URLs as object
   */
  static getAllUrls() {
    return {
      baseURL: this.BASE_URL,
      apiEndpoints: {
        login: this.API_LOGIN_URL,
        booking: this.API_BOOKING_URL,
        tokens: this.API_TOKENS_URL,
        users: this.API_USERS_URL,
        settings: this.API_SETTINGS_URL,
      },
      uiRoutes: {
        login: this.LOGIN_PAGE,
        booking: this.BOOKING_PAGE,
        tokens: this.TOKENS_PAGE,
        dashboard: this.DASHBOARD_PAGE,
        profile: this.PROFILE_PAGE,
        settings: this.SETTINGS_PAGE,
      },
    };
  }

  /**
   * Get all credentials
   */
  static getAllCredentials() {
    return {
      user: {
        email: this.getUserEmail(),
        password: this.getUserPassword(),
      },
      admin: {
        email: this.getAdminEmail(),
        password: this.getAdminPassword(),
      },
    };
  }
}

export default Config;
