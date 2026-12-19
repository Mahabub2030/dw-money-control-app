# Digital Wallet API

A modular, role-based digital wallet backend inspired by mobile financial services such as bKash and Nagad. Built with Node.js, Express.js, TypeScript, MongoDB and Redis.

## 🌐 Live API

- [Live API](https://dw-money-control-app.vercel.app)
- [GitHub Repository](https://github.com/Mahabub2030/dw-money-control-app)

## ✨ Key Features

### Authentication and authorization

- User registration and login
- JWT access and refresh tokens
- Role-based access control
- Google OAuth and OTP verification
- Email verification and verified-user login
- Password change and logout

### Wallet management

- Automatic wallet creation on registration
- Wallet balance retrieval
- Admin wallet management and blocking/unblocking

### Transactions

- Add money, withdraw and send money
- Agent cash-in and cash-out
- Transaction history, validation and status tracking
- Admin pagination, sorting and filtering

### Administration

- Manage users and agents
- Approve and suspend agents
- Block and unblock users and wallets
- Monitor all transactions

### Integrations

- Nodemailer email notifications
- Cloudinary image storage
- Redis integration
- Google authentication
- SSLCommerz payment gateway

## 🛠️ Technology Stack

| Technology          | Purpose                    |
| ------------------- | -------------------------- |
| Node.js             | Backend runtime            |
| Express.js          | REST API framework         |
| TypeScript          | Type-safe development      |
| MongoDB / Mongoose  | Database and modeling      |
| Redis               | Temporary data and caching |
| JWT                 | Authentication             |
| bcryptjs            | Password hashing           |
| Passport.js         | Authentication strategies  |
| Zod                 | Request validation         |
| Cloudinary / Multer | Image storage and uploads  |
| Nodemailer          | Email notifications        |
| SSLCommerz          | Payment gateway            |
| Vercel              | Deployment                 |

## 👥 User Roles

| Feature                 | Admin | Agent | User |
| ----------------------- | :---: | :---: | :--: |
| Login                   |  ✅   |  ✅   |  ✅  |
| Update profile          |  ✅   |  ✅   |  ✅  |
| View own wallet         |   —   |  ✅   |  ✅  |
| Add money               |   —   |   —   |  ✅  |
| Withdraw                |   —   |   —   |  ✅  |
| Send money              |   —   |   —   |  ✅  |
| Cash-in / cash-out      |   —   |  ✅   |  —   |
| Own transaction history |   —   |  ✅   |  ✅  |
| Manage users and agents |  ✅   |   —   |  —   |
| Manage wallets          |  ✅   |   —   |  —   |
| View all transactions   |  ✅   |   —   |  —   |

## 📂 Project Structure

```text
Digital_Wallet_API/
├── src/
│   ├── app/
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── user/
│   │   │   ├── wallet/
│   │   │   ├── transaction/
│   │   │   ├── otp/
│   │   │   └── payment/
│   │   ├── routes/routes.ts
│   │   ├── middlewares/
│   │   │   ├── checkAuth.ts
│   │   │   ├── globalErrorHandler.ts
│   │   │   └── notFound.ts
│   │   ├── utils/
│   │   │   ├── catchAsync.ts
│   │   │   ├── sendResponse.ts
│   │   │   └── setToken.ts
│   │   └── errorHelpers/AppError.ts
│   ├── config/index.ts
│   ├── app.ts
│   └── server.ts
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## 🚀 Installation & Setup

### Prerequisites

- Node.js and bun
- MongoDB database
- Redis instance
- Optional provider accounts for email, Google OAuth, Cloudinary and SSLCommerz

### 1. Clone the repository

```bash
git clone https://github.com/Mahabub2030/dw-money-control-app
cd dw-money-control-app
```

### 2. Install dependencies

```bash
bun install
```

### 3. Configure environment variables

Create a `.env` file in the backend root. Replace placeholders with your own values. Match variable names to `src/config/index.ts` before starting.

```env
PORT=5000
NODE_ENV=development
DATABASE_URL=your_mongodb_connection_string
JWT_ACCESS_SECRET=your_unique_access_secret
JWT_ACCESS_EXPIRES=1d
JWT_REFRESH_SECRET=your_unique_refresh_secret
JWT_REFRESH_EXPIRES=7d
BCRYPT_SALT_ROUNDS=10
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_admin_password
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/v1/auth/google/callback
EXPRESS_SESSION_SECRET=your_session_secret
FRONTEND_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=your_email
SMTP_PASS=your_app_password
SMTP_FROM=your_email
REDIS_HOST=your_redis_host
REDIS_PORT=6379
REDIS_USERNAME=default
REDIS_PASSWORD=your_redis_password
SSL_STORE_ID=your_sandbox_store_id
SSL_STORE_PASS=your_sandbox_store_password
SSL_PAYMENT_API=https://sandbox.sslcommerz.com/gwprocess/v3/api.php
SSL_VALIDATION_API=https://sandbox.sslcommerz.com/validator/api/validationserverAPI.php
SSL_IPN_URL=your_public_backend_ipn_url
SSL_SUCCESS_BACKEND_URL=your_public_backend_success_url
SSL_FAIL_BACKEND_URL=your_public_backend_fail_url
SSL_CANCEL_BACKEND_URL=your_public_backend_cancel_url
SSL_SUCCESS_FRONTEND_URL=http://localhost:5173/payment/success
SSL_FAIL_FRONTEND_URL=http://localhost:5173/payment/fail
SSL_CANCEL_FRONTEND_URL=http://localhost:5173/payment/cancel
```

Never commit `.env` or real credentials. Use unique secrets and a publicly accessible backend URL for external payment callbacks. The configuration above is a template; verify required settings against the source.

### 4. Start the development server

```bash
bun run dev
```

Local API: `http://localhost:5000`

## 📡 API Documentation

Base path: `/api/v1`

### Authentication

| Method | Endpoint                | Description          |
| ------ | ----------------------- | -------------------- |
| POST   | `/auth/login`           | Login                |
| POST   | `/auth/logout`          | Logout               |
| POST   | `/auth/refresh-token`   | Refresh access token |
| POST   | `/auth/change-password` | Change password      |
| GET    | `/auth/google`          | Google login         |
| POST   | `/otp/send`             | Send OTP             |
| POST   | `/otp/verify`           | Verify OTP           |

### Users

| Method | Endpoint               | Description          |
| ------ | ---------------------- | -------------------- |
| POST   | `/users/register`      | Register user        |
| GET    | `/users`               | List users or agents |
| PATCH  | `/users/approve/:id`   | Approve agent        |
| PATCH  | `/users/suspend/:id`   | Suspend agent        |
| PATCH  | `/users/updateProfile` | Update profile       |
| PATCH  | `/users/block/:id`     | Block user           |
| PATCH  | `/users/unblock/:id`   | Unblock user         |

### Wallets

| Method | Endpoint               | Description    |
| ------ | ---------------------- | -------------- |
| GET    | `/wallets`             | List wallets   |
| GET    | `/wallets/me`          | Get own wallet |
| PATCH  | `/wallets/block/:id`   | Block wallet   |
| PATCH  | `/wallets/unblock/:id` | Unblock wallet |

### Transactions

| Method | Endpoint                   | Description              |
| ------ | -------------------------- | ------------------------ |
| POST   | `/transactions/add-money`  | Add money                |
| POST   | `/transactions/withdraw`   | Withdraw money           |
| POST   | `/transactions/send-money` | Send money               |
| GET    | `/transactions/me`         | Own transaction history  |
| GET    | `/transactions`            | All transactions (admin) |
| POST   | `/transactions/cash-in`    | Agent cash-in            |
| POST   | `/transactions/cash-out`   | Agent cash-out           |

## 📝 API Request Examples

### Register user

`POST /api/v1/users/register`

```json
{
  "name": "Demo User",
  "email": "user@example.com",
  "password": "Example@123",
  "phone": "+8801700000000",
  "address": "Dhaka, Bangladesh"
}
```

### Login

`POST /api/v1/auth/login`

```json
{
  "email": "user@example.com",
  "password": "Example@123"
}
```

### Add money

`POST /api/v1/transactions/add-money`

```json
{
  "amount": 1000,
  "agent-email": "agent@example.com",
  "type": "ADDMONEY"
}
```

### Send money

`POST /api/v1/transactions/send-money`

```json
{
  "amount": 500,
  "user-email": "receiver@example.com",
  "type": "SENDMONEY"
}
```

### Withdraw

`POST /api/v1/transactions/withdraw`

```json
{
  "amount": 2000,
  "agent-email": "agent@example.com",
  "type": "WITHDRAW"
}
```

### Agent cash-in

`POST /api/v1/transactions/cash-in`

```json
{
  "amount": 1000,
  "user-email": "user@example.com",
  "type": "ADDMONEY"
}
```

### Agent cash-out

`POST /api/v1/transactions/cash-out`

```json
{
  "amount": 500,
  "user-email": "user@example.com",
  "type": "WITHDRAW"
}
```

### Filtering, sorting and pagination

```http
GET /api/v1/transactions?page=1&limit=10&sort=-amount
GET /api/v1/users?role=AGENT
GET /api/v1/wallets?role=USER
```

Use the transaction type values defined by the backend schema when filtering. Request examples are illustrative; use the actual validation schema for accepted fields and enum values.

## 🔄 Transaction Workflow

```text
Login → Authentication → Wallet validation → Transaction request
→ Business rule validation → Balance update → Transaction record → Response
```

## 🗺️ Future Development Roadmap

- [ ] Transaction receipt generation
- [ ] Unique transaction reference numbers
- [ ] Real-time transaction notifications
- [ ] Daily and monthly transaction limits
- [ ] Transaction fee calculation
- [ ] Agent commission management
- [ ] Admin analytics dashboard
- [ ] Wallet transaction export
- [ ] QR code payments
- [ ] Two-factor authentication
- [ ] Swagger API documentation
- [ ] Automated authentication and transaction testing
- [ ] Mobile application
- [ ] React frontend dashboard

## 🤝 Contributing

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a pull request.

## ⭐ Support

If you find this project useful, please consider giving it a star on GitHub.

---

** - Developed and maintained by Mahabub Alam **

Built with ❤️ using TypeScript, Express.js, and MongoDB.
