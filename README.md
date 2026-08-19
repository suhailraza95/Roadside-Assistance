# Roadside Assistance — User Service

A Node.js and Express backend service for the customer side of a Roadside Assistance platform.

The service handles user authentication, phone and email verification, vehicle management, roadside assistance policies, rescue requests, location data, and communication with other RSA microservices.

## Features

- User registration and login
- JWT access token and refresh token authentication
- Phone OTP verification
- Email verification
- Forgot/reset password support
- API key protection using `x-api-key`
- Vehicle registration and management
- Policy plan listing and policy purchase
- Rescue ticket creation and tracking
- Rescue ticket status lifecycle
- Geoapify map integration
- SMS notifications using Fast2SMS
- Email notifications using Nodemailer
- AJV request validation
- Centralized error handling
- MongoDB persistence with Mongoose

## Rescue Ticket Flow

```text
CREATED → ASSIGNED → IN_PROGRESS → COMPLETED
```

A user creates a rescue request with their vehicle, problem description, and location.  
The ticket is then handled by the Employee Service until the rescue is completed.

## Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Tokens
- bcryptjs
- AJV
- ajv-formats
- Nodemailer
- Fast2SMS
- Geoapify
- Axios
- Morgan
- dotenv

## Project Structure

```text
Roadside-Assistance/
├── app.js
├── config/
├── controllers/
├── middleware/
├── models/
├── resources/
├── routes/
├── schema/
│   └── request-schema/
├── seeders/
├── services/
├── utils/
├── package.json
└── README.md
```

## Environment Variables

The project supports environment-based configuration.

Create the required environment file in the project root.

```env
PORT=5004
APP_ENV=development

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_access_token_secret
JWT_REFRESH_SECRET=your_refresh_token_secret

API_KEY=your_private_api_key

EMAIL_USER=your_email
EMAIL_PASS=your_email_app_password

FAST2SMS_API_KEY=your_fast2sms_api_key

GEOAPIFY_API_KEY=your_geoapify_api_key
```

Keep environment files and real credentials out of Git.

## Installation

Clone the repository:

```bash
git clone https://github.com/suhailraza95/Roadside-Assistance.git
cd Roadside-Assistance
```

Install dependencies:

```bash
npm install
```

Add the required environment variables and start the service:

```bash
npm start
```

The User Service runs on:

```text
http://localhost:5004
```

## Authentication

Protected routes use JWT authentication.

```http
Authorization: Bearer <access_token>
```

Routes protected by the API key middleware also require:

```http
x-api-key: your-api-key
```

## Main API Modules

| Module | Purpose |
|---|---|
| Authentication | Register, verify, login, refresh token, logout and password flows |
| Vehicle | Add and manage user vehicles |
| Policy | View policy plans and purchase roadside assistance policies |
| Rescue | Create and view rescue tickets |
| User | Manage authenticated user operations |

## Main Data Models

### User
Stores account, authentication, verification, consent, and refresh-token information.

### Vehicle
Stores vehicle number, type, brand, model, fuel type, and ownership information.

### Policy
Stores roadside assistance policy details for a user vehicle.

### Rescue Ticket
Stores ticket ID, user, vehicle, problem, location, status, and assigned rescue employee information.

## Microservice Flow

```text
Customer
   ↓
User Service
   ↓
Rescue Ticket Created
   ↓
Employee Service
   ↓
Customer Care Assignment
   ↓
Rescue Employee
   ↓
Ticket Completed
```

The Employee Service communicates with the User Service through REST APIs to retrieve and update rescue ticket information.

## Security

- Passwords are hashed before storage
- OTP values are stored securely
- JWT authentication protects private routes
- API-key protected routes require `x-api-key`
- Request bodies are validated using AJV
- Secrets are stored in environment variables
- Errors are handled through centralized middleware

## Notes

- MongoDB Atlas is used as the database.
- Policy plans must be seeded before users can view available plans.
- Fast2SMS is used for SMS and OTP functionality.
- Geoapify is used for location and map functionality.
- Do not commit `.env` files, tokens, API keys, or database credentials.

## DevOps Roadmap

- Docker
- Kubernetes
- CI/CD
- Prometheus
- Grafana
