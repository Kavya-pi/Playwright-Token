# 📚 Token Booking System - Complete URL & Credentials Reference

## 🌐 Base Configuration

### Base URL

```
http://localhost:3000
```

### Environment

```
local (development)
```

---

## 🔗 API Endpoints

All API endpoints are available at the base URL with the following paths:

### Authentication

| Endpoint      | Method | Path                 | Full URL                                  |
| ------------- | ------ | -------------------- | ----------------------------------------- |
| Login         | POST   | `/api/auth/login`    | `http://localhost:3000/api/auth/login`    |
| Logout        | POST   | `/api/auth/logout`   | `http://localhost:3000/api/auth/logout`   |
| Refresh Token | POST   | `/api/auth/refresh`  | `http://localhost:3000/api/auth/refresh`  |
| Register      | POST   | `/api/auth/register` | `http://localhost:3000/api/auth/register` |

### Booking Management

| Endpoint       | Method | Path               | Full URL                                 |
| -------------- | ------ | ------------------ | ---------------------------------------- |
| Get Bookings   | GET    | `/api/booking`     | `http://localhost:3000/api/booking`      |
| Create Booking | POST   | `/api/booking`     | `http://localhost:3000/api/booking`      |
| Update Booking | PUT    | `/api/booking/:id` | `http://localhost:3000/api/booking/{id}` |
| Delete Booking | DELETE | `/api/booking/:id` | `http://localhost:3000/api/booking/{id}` |

### Token Management

| Endpoint          | Method | Path              | Full URL                                |
| ----------------- | ------ | ----------------- | --------------------------------------- |
| Get Tokens        | GET    | `/api/tokens`     | `http://localhost:3000/api/tokens`      |
| Get Token Details | GET    | `/api/tokens/:id` | `http://localhost:3000/api/tokens/{id}` |
| Create Token      | POST   | `/api/tokens`     | `http://localhost:3000/api/tokens`      |
| Update Token      | PUT    | `/api/tokens/:id` | `http://localhost:3000/api/tokens/{id}` |
| Delete Token      | DELETE | `/api/tokens/:id` | `http://localhost:3000/api/tokens/{id}` |

### User Management

| Endpoint       | Method | Path                 | Full URL                                  |
| -------------- | ------ | -------------------- | ----------------------------------------- |
| Get Profile    | GET    | `/api/users/profile` | `http://localhost:3000/api/users/profile` |
| Update Profile | PUT    | `/api/users/profile` | `http://localhost:3000/api/users/profile` |
| Get All Users  | GET    | `/api/users`         | `http://localhost:3000/api/users`         |
| Get User       | GET    | `/api/users/:id`     | `http://localhost:3000/api/users/{id}`    |
| Create User    | POST   | `/api/users`         | `http://localhost:3000/api/users`         |
| Update User    | PUT    | `/api/users/:id`     | `http://localhost:3000/api/users/{id}`    |
| Delete User    | DELETE | `/api/users/:id`     | `http://localhost:3000/api/users/{id}`    |

### Settings & Configuration

| Endpoint          | Method | Path            | Full URL                             |
| ----------------- | ------ | --------------- | ------------------------------------ |
| Get Settings      | GET    | `/api/settings` | `http://localhost:3000/api/settings` |
| Update Settings   | PUT    | `/api/settings` | `http://localhost:3000/api/settings` |
| Get System Config | GET    | `/api/config`   | `http://localhost:3000/api/config`   |

---

## 🖥️ UI Routes

All UI routes are served from the base URL:

| Page        | Path         | Full URL                          | Description           |
| ----------- | ------------ | --------------------------------- | --------------------- |
| Login       | `/login`     | `http://localhost:3000/login`     | User authentication   |
| Dashboard   | `/dashboard` | `http://localhost:3000/dashboard` | Main dashboard        |
| Booking     | `/booking`   | `http://localhost:3000/booking`   | Token booking page    |
| Tokens      | `/tokens`    | `http://localhost:3000/tokens`    | View available tokens |
| My Bookings | `/bookings`  | `http://localhost:3000/bookings`  | View user bookings    |
| Profile     | `/profile`   | `http://localhost:3000/profile`   | User profile page     |
| Settings    | `/settings`  | `http://localhost:3000/settings`  | Settings page         |
| Admin Panel | `/admin`     | `http://localhost:3000/admin`     | Admin dashboard       |

---

## 🔐 Test Credentials

### Regular User Account

```
Email:    user@example.com
Password: TestPassword@123
Role:     User
```

**Usage in Code:**

```typescript
import { Config } from "./src/utils/config";

const email = Config.getUserEmail(); // user@example.com
const password = Config.getUserPassword(); // TestPassword@123
```

### Admin Account

```
Email:    admin@example.com
Password: AdminPassword@123
Role:     Admin
```

**Usage in Code:**

```typescript
import { Config } from "./src/utils/config";

const email = Config.getAdminEmail(); // admin@example.com
const password = Config.getAdminPassword(); // AdminPassword@123
```

---

## 📝 Credential Encryption Details

Credentials are encrypted using AES encryption with the following key:

```
PlaywrightBDDTestingFramework2024SecureKey123
```

### Encrypted Values in .env

```env
USER_EMAIL_ENCRYPTED=U2FsdGVkX1+U8kV9xW0L0nM1oA2pB3qC4rD5sE6tF7=
USER_PASSWORD_ENCRYPTED=U2FsdGVkX1+V9lW0yX1M1oN2pB3qC4rD5sE6tF7uG8=
ADMIN_EMAIL_ENCRYPTED=U2FsdGVkX1+W0mX1zY2N2pO3qC4rD5sE6tF7uG8vH9=
ADMIN_PASSWORD_ENCRYPTED=U2FsdGVkX1+X1nY2aZ3O3pP4rD5sE6tF7uG8vH9wI0=
```

**To decrypt credentials:**

```typescript
import { EncryptionUtil } from "./src/utils/encryption";

const encrypted = process.env.USER_EMAIL_ENCRYPTED;
const decrypted = EncryptionUtil.decrypt(encrypted);
console.log(decrypted); // user@example.com
```

---

## ⏱️ Timeout Configuration

| Setting              | Value    | Description                        |
| -------------------- | -------- | ---------------------------------- |
| Page Load Timeout    | 30000 ms | Maximum time to wait for page load |
| Element Wait Timeout | 10000 ms | Maximum time to wait for element   |
| API Timeout          | 15000 ms | Maximum time for API responses     |

---

## 📸 File Paths

| Resource     | Location               | Purpose                 |
| ------------ | ---------------------- | ----------------------- |
| Screenshots  | `./screenshots/`       | Failed test screenshots |
| Videos       | `./videos/`            | Failed test recordings  |
| Logs         | `./logs/`              | Test execution logs     |
| Reports      | `./playwright-report/` | HTML test reports       |
| Test Results | `./test-results/`      | JSON test results       |

---

## 🔄 Example API Requests

### Login Request

```bash
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "TestPassword@123"
}
```

**Response:**

```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "123",
    "email": "user@example.com",
    "name": "Test User",
    "role": "user"
  }
}
```

### Create Booking Request

```bash
POST http://localhost:3000/api/booking
Authorization: Bearer <token>
Content-Type: application/json

{
  "tokenType": "standard",
  "date": "2024-05-15",
  "time": "10:00"
}
```

### Get User Profile Request

```bash
GET http://localhost:3000/api/users/profile
Authorization: Bearer <token>
```

---

## 🚀 Quick Access

### In Your Tests

#### Get All URLs

```typescript
import { Config } from "./src/utils/config";

const urls = Config.getAllUrls();
console.log(urls.baseURL); // http://localhost:3000
console.log(urls.apiEndpoints.login); // http://localhost:3000/api/auth/login
console.log(urls.uiRoutes.booking); // /booking
```

#### Get All Credentials

```typescript
import { Config } from "./src/utils/config";

const creds = Config.getAllCredentials();
console.log(creds.user.email); // user@example.com
console.log(creds.admin.password); // AdminPassword@123
```

---

## 🔒 Security Notes

1. **Environment Variables**: All sensitive data stored in `.env` (never commit)
2. **Encryption**: Credentials are AES encrypted at rest
3. **Tokens**: JWT tokens used for API authentication
4. **HTTPS**: Use HTTPS in production
5. **Key Rotation**: Rotate encryption key periodically

---

## 📞 Support

For issues or questions regarding URLs and credentials:

1. Check `.env` file configuration
2. Review `src/utils/config.ts` for URL definitions
3. Use `scripts/encrypt-credentials.js` for credential management
4. Check test logs in `logs/` directory

---

**Last Updated**: May 8, 2024
**Framework Version**: 1.0.0
