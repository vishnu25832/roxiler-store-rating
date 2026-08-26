# Roxiler Store Rating System

A full-stack store rating application built for the Roxiler Systems assignment. The application supports role-based authentication and provides separate dashboards for Admins, Store Owners, and Normal Users.

## Features

### Admin

- Secure login and authentication
- View overall application statistics
- View all registered users
- Search users by name, email, address, or role
- Create Normal Users
- Create Store Owners
- Create stores
- Assign stores to Store Owners
- View all stores
- Search stores by name, email, or address
- View store average ratings
- View total ratings for each store

### Normal User

- Secure login and authentication
- View all available stores
- Search stores by name or address
- View store email and address
- View average store rating
- View total number of ratings
- View personal rating
- Submit a rating from 1 to 5
- Update an existing rating
- Logout

### Store Owner

- Secure login and authentication
- View assigned store
- View store email and address
- View average rating
- View total ratings
- View customer ratings
- View customer name
- View customer email
- View rating value
- View rating date
- Logout

## Tech Stack

### Frontend

- React 19
- React Router
- Axios
- Vite
- JavaScript
- ESLint

### Backend

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
- JWT
- bcryptjs
- Express Validator
- CORS

## Architecture

The application follows a client-server architecture.

```text
                    ┌─────────────────────┐
                    │      React UI       │
                    │      Frontend       │
                    └──────────┬──────────┘
                               │
                               │ HTTP / Axios
                               ▼
                    ┌─────────────────────┐
                    │    Express API      │
                    │      Backend        │
                    └──────────┬──────────┘
                               │
                               │ Prisma ORM
                               ▼
                    ┌─────────────────────┐
                    │     PostgreSQL      │
                    │      Database       │
                    └─────────────────────┘
Role-Based Access

The application supports three roles:

ADMIN
NORMAL_USER
STORE_OWNER

Each role has access only to its appropriate dashboard and functionality.

Admin Flow
Admin Login
     │
     ▼
Admin Dashboard
     │
     ├── View Statistics
     ├── Manage Users
     ├── Create Users
     ├── Manage Stores
     ├── Create Stores
     └── Search Users / Stores
Normal User Flow
Normal User Login
       │
       ▼
Store Ratings
       │
       ├── Search Stores
       ├── View Average Ratings
       ├── View Personal Rating
       └── Submit / Update Rating
Store Owner Flow
Store Owner Login
       │
       ▼
Owner Dashboard
       │
       ├── View Store
       ├── View Average Rating
       ├── View Total Ratings
       └── View Customer Ratings
Project Structure
roxiler-store-rating/
│
├── backend/
│   │
│   ├── prisma/
│   │   └── schema.prisma
│   │
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── server.js
│   │
│   ├── resetPasswords.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   │
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── routes/
│   │
│   ├── package.json
│   └── .env
│
└── README.md

.env files are used locally and should not be committed to GitHub.

Database Schema

The application uses PostgreSQL with Prisma.

User
User
├── id
├── name
├── email
├── password
├── address
├── role
├── createdAt
└── updatedAt
Store
Store
├── id
├── name
├── email
├── address
├── ownerId
├── createdAt
└── updatedAt
Rating
Rating
├── id
├── value
├── userId
├── storeId
├── createdAt
└── updatedAt

A user can have only one rating for a particular store.

Unique Constraint:
(userId, storeId)

Submitting a new rating creates a rating, while submitting another rating for the same store updates the existing rating.

Authentication

Authentication is implemented using JSON Web Tokens (JWT).

The login process is:

User enters email + password
            │
            ▼
       Backend verifies
            │
            ▼
     Password comparison
            │
            ▼
       JWT generated
            │
            ▼
      Token returned
            │
            ▼
    Frontend stores token
            │
            ▼
Authenticated API requests

Passwords are hashed using bcryptjs before being stored in the database.

API Structure

The backend API is organized by role.

Authentication
POST /api/auth/signup
POST /api/auth/login
Admin
GET  /api/admin/dashboard
GET  /api/admin/users
POST /api/admin/users
GET  /api/admin/stores
POST /api/admin/stores
Normal User
GET  /api/user/stores
POST /api/user/stores/:storeId/rating
Store Owner
GET /api/owner/dashboard
Installation
Prerequisites

Make sure the following are installed:

Node.js
npm
PostgreSQL
Git
Clone Repository
git clone https://github.com/vishnu25832/roxiler-store-rating.git

Enter the project:

cd roxiler-store-rating
Backend Setup

Go to the backend:

cd backend

Install dependencies:

npm install

Create a .env file inside the backend directory:

DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_jwt_secret"
PORT=5000

Replace the values with your local PostgreSQL configuration.

Generate Prisma Client:

npx prisma generate

Run database migrations:

npx prisma migrate dev

Start the backend in development mode:

npm run dev

The backend runs on:

http://localhost:5000
Frontend Setup

Open another terminal.

Go to the frontend:

cd frontend

Install dependencies:

npm install

Create the required frontend .env configuration if applicable.

Start the frontend:

npm run dev

Vite will display the local frontend URL in the terminal.

Available Scripts
Backend

Development:

npm run dev

Production/start:

npm start
Frontend

Development:

npm run dev

Production build:

npm run build

Lint:

npm run lint

Preview production build:

npm run preview
Demo Credentials

These credentials are for local/demo purposes.

Admin
Email: admin@roxiler.com
Password: Admin@123
Store Owner
Email: owner1@roxiler.com
Password: Owner@123
Normal User

Use a Normal User account available in the seeded/local database.

Security

Sensitive credentials must not be committed to the repository.

The following files and directories should remain ignored:

.env
.env.*
node_modules/
dist/
build/

The repository should contain only configuration examples rather than real production secrets.

Validation

The frontend was validated using:

npm run lint

and:

npm run build

The production build completes successfully.

Application Screens

The application contains:

Login

Users authenticate using their email and password.

Signup

Normal users can create an account with the required information.

Admin Dashboard

Provides application statistics and management functionality.

Normal User Store Ratings

Allows users to search stores, view ratings, and submit or update ratings.

Store Owner Dashboard

Allows store owners to monitor their store's ratings and customer feedback.

Rating System

Ratings are restricted to values from:

1
2
3
4
5

The application calculates the average rating for each store based on submitted ratings.

Users can update their rating without creating duplicate ratings because the database enforces:

Unique(userId, storeId)
Error Handling

The application handles common errors including:

Missing required fields
Invalid email format
Invalid passwords
Duplicate email addresses
Unauthorized requests
Forbidden role access
Invalid ratings
Missing stores
Backend/API errors
Role-Based Route Protection

Frontend routes are protected according to the authenticated user's role.

/admin/dashboard  → ADMIN

/owner/dashboard  → STORE_OWNER

/user/stores      → NORMAL_USER

Unauthorized users are redirected to the appropriate route.

Development Workflow
Frontend
   │
   │ Axios
   ▼
Express API
   │
   │ JWT Authentication
   ▼
Controllers
   │
   │ Prisma
   ▼
PostgreSQL
Future Improvements

Possible future improvements include:

Pagination for large user/store lists
Advanced filtering and sorting
Improved responsive design
Loading skeletons
Automated backend tests
Automated frontend tests
Docker deployment
Production deployment
Centralized API configuration
Automated CI/CD
Author

Vishnu Vardhan B.

GitHub:

https://github.com/vishnu25832