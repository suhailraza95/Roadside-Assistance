Roadside Assistance (RSA) — User Service

The User Service is the customer-facing backend service of the Roadside Assistance (RSA) platform.

It handles user authentication, phone and email verification, vehicle management, roadside assistance policy management, and rescue ticket creation.

The service is built using Node.js, Express.js, and MongoDB, and communicates with other RSA microservices through REST APIs.

Features

Authentication & User Management

User registration

Password hashing using bcrypt

JWT-based authentication

Access token and refresh token support

Phone OTP verification

Email verification

Login and logout

Refresh token endpoint

Soft-delete support through isDeleted

User verification checks before protected operations

OTP Verification

OTP records support multiple purposes:

PHONE_VERIFICATION

EMAIL_VERIFICATION

LOGIN

PASSWORD_RESET

Security features include:

OTP hashing before storing in MongoDB

OTP expiry

Attempt tracking

isUsed validation

MongoDB TTL index for automatic OTP cleanup

Vehicle Management

Users can register vehicles with information such as:

Vehicle number

Vehicle type

Brand

Model

Fuel type

Supported vehicle types include:

CAR

BIKE

Policy Management

The service supports roadside assistance policy plans.

Users can:

View available policy plans

View plans based on vehicle type

Check whether a vehicle already has a policy

Purchase a policy

Store policy start and expiry dates

Track policy status

Policy plans include information such as:

Provider name

Plan name

Price

Coverage amount

Duration

Features

Vehicle type

Rescue Ticket Management

Authenticated users can create roadside assistance requests.

A rescue ticket stores:

Unique ticket ID

User ID

Vehicle ID

Problem description

Latitude

Longitude

Location text

Ticket status

Assigned employee details

Ticket lifecycle:

CREATED
   ↓
ASSIGNED
   ↓
IN_PROGRESS
   ↓
COMPLETED

Users can also view their previously created rescue tickets.

Map Integration

The service supports location-based rescue requests using:

Latitude

Longitude

Location text

Geoapify static map integration

SMS & Email Integrations

The service integrates with external communication providers for:

Phone OTP delivery

Rescue-related notifications

Welcome emails

Email verification

SMS integration includes handling for cases where messages cannot be delivered because of DND restrictions.

Tech Stack

Technology

Purpose

Node.js

JavaScript runtime

Express.js

REST API framework

MongoDB Atlas

Cloud database

Mongoose

MongoDB ODM

JWT

Authentication

bcrypt / bcryptjs

Password and OTP hashing

AJV

Request validation

ajv-formats

Additional validation formats

Nodemailer

Email delivery

Fast2SMS

SMS / OTP delivery

Axios

Inter-service HTTP communication

Geoapify

Map/location integration

Morgan

HTTP request logging

dotenv

Environment variable management

Project Structure

A typical structure of the service is:

user-service/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   ├── vehicleController.js
│   ├── policyController.js
│   └── rescueController.js
│
├── middleware/
│   ├── authMiddleware.js
│   ├── apiKeyMiddleware.js
│   ├── validateDto.js
│   └── errorHandler.js
│
├── models/
│   ├── User.js
│   ├── Otp.js
│   ├── Vehicle.js
│   ├── PolicyPlan.js
│   ├── Policy.js
│   └── RescueTicket.js
│
├── routes/
│   ├── authRoutes.js
│   ├── vehicleRoutes.js
│   ├── policyRoutes.js
│   └── rescueRoutes.js
│
├── services/
│
├── utils/
│
├── seeders/
│   └── policyPlanSeeder.js
│
├── .env.development
├── .env.staging
├── .env.production
├── app.js
└── package.json

The exact folder names may vary depending on the current repository structure.

Environment Configuration

The project supports multiple environments using:

.env.development
.env.staging
.env.production

The active environment can be selected using:

APP_ENV=development

Example environment variables:

PORT=5004

APP_ENV=development

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_access_token_secret
JWT_REFRESH_SECRET=your_refresh_token_secret

API_KEY=your_internal_api_key

EMAIL_USER=your_email
EMAIL_PASSWORD=your_email_password

FAST2SMS_API_KEY=your_fast2sms_api_key

GEOAPIFY_API_KEY=your_geoapify_api_key

Do not commit real credentials or .env files to Git.

Installation

Clone the repository:

git clone <your-user-service-repository-url>
cd <repository-folder>

Install dependencies:

npm install

Create the required environment file:

touch .env.development

Add the required environment variables.

Start the application:

npm start

For development, if a development script is configured:

npm run dev

The service runs by default on:

http://localhost:5004

API Security

Protected endpoints use multiple security layers.

API Key

Requests to protected user routes can require:

x-api-key: YOUR_API_KEY

JWT Authentication

Protected endpoints require:

Authorization: Bearer <access_token>

The authentication middleware:

Reads the Bearer token.

Verifies the JWT.

Finds the authenticated user.

Rejects invalid or deleted users.

Adds the user information to the request.

Request Validation

Incoming API requests are validated using AJV.

Validation is handled before the request reaches the main controller logic.

Typical flow:

Client Request
      ↓
API Key Middleware
      ↓
Authentication Middleware
      ↓
AJV Validation Middleware
      ↓
Controller
      ↓
Database / External Service
      ↓
Response

Error Handling

The service uses centralized Express error handling.

Instead of repeating error responses inside every controller, errors are passed to the centralized error middleware.

Example error categories include:

400 Bad Request

401 Unauthorized

403 Forbidden

404 Not Found

409 Conflict

500 Internal Server Error

This keeps API responses consistent across the application.

Main Data Models

User

Important fields include:

fullName
email
phone
password
role
isEmailVerified
isPhoneVerified
consents
isDeleted
isUserDetailCompleted
refreshToken

Vehicle

userId
vehicleNumber
vehicleType
brand
model
fuelType

PolicyPlan

planName
providerName
vehicleType
price
coverageAmount
durationInMonths
features
isActive

Policy

userId
vehicleId
policyNumber
providerName
planName
price
coverageAmount
startDate
expiryDate
status

RescueTicket

ticketId
userId
vehicleId
problemDescription
latitude
longitude
locationText
status
assignedEmployeeId
assignedEmployeeName
assignedEmployeePhone

Example Rescue Flow

User logs in
      ↓
JWT access token generated
      ↓
User selects registered vehicle
      ↓
User sends problem + location
      ↓
User Service creates rescue ticket
      ↓
Status = CREATED
      ↓
Employee Service retrieves CREATED ticket
      ↓
Customer-care employee assigns rescue employee
      ↓
Status = ASSIGNED
      ↓
Rescue employee starts job
      ↓
Status = IN_PROGRESS
      ↓
Rescue completed
      ↓
Status = COMPLETED

Microservice Communication

The User Service works as part of the RSA microservice architecture.

                    ┌─────────────────┐
                    │  Admin Service  │
                    └────────┬────────┘
                             │
                             │ Creates employees
                             ▼
┌─────────────────┐    REST APIs    ┌──────────────────┐
│   User Service  │ ◄──────────────► │ Employee Service │
│     :5004       │                  │      :5006       │
└─────────────────┘                  └──────────────────┘
        │
        ▼
   MongoDB Atlas

The Employee Service can communicate with the User Service for rescue-ticket operations and assignment workflows.

Development Notes

Some issues solved while developing the service included:

Fixing AJV validator compilation problems

Handling missing JWT Authorization headers

Handling DND-restricted SMS delivery

Fixing ObjectId casting issues

Adding authentication middleware to protected routes

Seeding policy plans when policy results were empty

Implementing centralized error handling

Adding refresh-token based authentication

Future Improvements

Possible future improvements include:

Dockerized deployment

Kubernetes deployment

CI/CD pipeline

Prometheus monitoring

Grafana dashboards

API documentation using Swagger / OpenAPI

Rate limiting

Redis caching

Message queues for asynchronous notifications

Centralized logging

Distributed tracing

Project Purpose

This project was created to practice and demonstrate backend engineering concepts such as:

REST API design

Microservice architecture

Authentication and authorization

Secure OTP handling

MongoDB schema design

Middleware architecture

Request validation

External API integrations

Inter-service communication

Centralized error handling

Real-world rescue workflow implementation

Author

Sheikh Suhail Raza

Backend / DevOps Engineer

