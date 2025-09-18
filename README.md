# project setup
step 1 : create database according to you and put that databasse name into your .env file.
step 2 : npm i (install node modules)
step 3 : npm run migrate:up (for table creation)
step 4 : npm run seed:all (for put seed data)
step 5 : npm start (run project)
step 6 : npm test (to test project)
# CustomerLabs Assessment API

This is a Node.js Express API for managing accounts, destinations, users, and incoming webhook data with JWT-based authentication, role-based access control, and rate-limiting.

---

## Features

### User Authentication & Authorization
- JWT-based authentication
- Roles: **Admin** & **Normal User**

### Account Management
- CRUD operations on accounts

### Destination Management
- CRUD operations for webhook destinations
- Each destination linked to an account

### Account Members
- Manage user memberships for accounts

### Logs
- Event logs of forwarded data

### Incoming Data Handling
- Accepts JSON requests with `CL-X-TOKEN` and `CL-X-EVENT-ID` headers
- Validates and forwards data to destinations via async queue
- Rate-limited to **5 requests/sec per account**

### Validation
- Request validation using **Joi**

### Background Processing
- Async webhook forwarding via **Bull.js** (Redis)

### Testing
- Unit and integration tests with **Mocha**, **Chai**, and **Supertest**

---

## Getting Started

### Prerequisites
- Node.js >= 16
- MySQL
- Redis (for Bull queue)
- npm or yarn

---

## Setup & Running the Project

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd <repo-folder>
