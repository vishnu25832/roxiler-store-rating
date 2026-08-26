# Roxiler Store Rating Platform

A full-stack store rating platform built as part of the Roxiler Systems assignment.

The application has three different types of users — **Admin, Store Owner, and Normal User** — with separate dashboards and permissions for each role.

The main idea is simple: users can browse stores and submit ratings, store owners can see how their store is performing, and admins can manage the whole platform.

---

## What I Built

The application supports:

- User registration and login
- Role-based access control
- Admin dashboard
- Store owner dashboard
- Normal user store listing
- Store search
- Store ratings from 1 to 5
- Updating an existing rating
- Average rating calculation
- Rating count
- Admin user management
- Admin store management
- Store owner assignment
- Password hashing
- JWT authentication
- PostgreSQL database
- Prisma ORM
- Responsive frontend
- Backend API validation

---

## User Roles

### Admin

The admin has access to the complete platform.

From the admin dashboard, an admin can:

- View overall platform statistics
- View all users
- Search users
- View all stores
- Search stores
- Create new users
- Create store owner accounts
- Create stores
- Assign a store to a store owner
- View store ratings and rating counts

---

### Normal User

Normal users can:

- Create an account
- Log in
- View available stores
- Search stores by name or address
- See the average rating of each store
- See the total number of ratings
- Submit a rating from 1–5
- Update their existing rating
- See their own rating for each store

---

### Store Owner

Store owners have their own dashboard where they can:

- View their store information
- See the store's average rating
- See the total number of ratings
- View customers who rated their store
- View individual ratings
- View rating dates

---

## Tech Stack

### Frontend

- React
- Vite
- React Router
- Axios
- JavaScript
- CSS / Inline styling

### Backend

- Node.js
- Express.js
- JWT
- bcryptjs
- Express Validator

### Database

- PostgreSQL
- Prisma ORM

### Development Tools

- Git
- GitHub
- Nodemon
- ESLint

---

## Project Structure

```text
roxiler-store-rating/
│
├── backend/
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
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── routes/
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── .env
│
└── README.md
How Authentication Works

The application uses JWT-based authentication.

When a user logs in:

The backend checks the email.
The submitted password is compared with the hashed password stored in PostgreSQL.
A JWT token is generated.
The frontend stores the token.
The token is sent with protected API requests.
The backend identifies the user and checks their role before allowing access.

Passwords are never stored as plain text.

Rating System

Each user can have only one rating for a particular store.

The database enforces this using a unique constraint:

userId + storeId

This means a user can rate a store once and then update that rating instead of creating duplicate ratings.

The store's average rating is calculated from the ratings submitted by users.

Validation

The application includes validation on both the frontend and backend.

Examples include:

Required fields
Email format validation
Password length validation
Name length validation
Address length validation
Rating value validation
Duplicate email prevention
Role-based authorization

Backend validation is treated as the final authority, so users cannot bypass the rules simply by modifying frontend requests.

API Overview
Authentication
POST /api/auth/signup
POST /api/auth/login
Admin
GET  /api/admin/dashboard
GET  /api/admin/users
GET  /api/admin/stores
POST /api/admin/users
POST /api/admin/stores
Normal User
GET  /api/user/stores
POST /api/user/stores/:storeId/rating
Store Owner
GET /api/owner/dashboard

Protected endpoints require a valid JWT token.

Database Models

The application uses three main models:

User

Stores:

Name
Email
Password
Address
Role
Timestamps
Store

Stores:

Store name
Email
Address
Store owner
Timestamps
Rating

Stores:

Rating value
User
Store
Creation date
Update date

A unique relationship between user and store prevents duplicate ratings.

Getting Started
1. Clone the repository
git clone https://github.com/vishnu25832/roxiler-store-rating.git
cd roxiler-store-rating
Backend Setup

Go to the backend folder:

cd backend

Install dependencies:

npm install

Create a .env file:

DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_jwt_secret"
PORT=5000

Run Prisma:

npx prisma generate

If the database needs to be created/updated:

npx prisma db push

Start the backend:

npm run dev

The backend will run on:

http://localhost:5000
Frontend Setup

Open another terminal and go to:

cd frontend

Install dependencies:

npm install

Start the frontend:

npm run dev

The frontend will normally be available at:

http://localhost:5173
Production Build

To create a production build:

npm run build

To preview the production build:

npm run preview
Linting

The frontend includes ESLint.

Run:

npm run lint

A clean lint result confirms there are no remaining ESLint errors.

Test Accounts

For local testing, the project can use the following accounts:

Admin
Email: admin@roxiler.com
Password: Admin@123
Store Owner
Email: owner1@roxiler.com
Password: Owner@123
Normal User

Use a registered normal user account created through the signup page.

These credentials are intended for local/demo testing only. Do not use them in a production deployment.

Password Reset Script

The backend includes a small utility script for resetting the demo account passwords:

node resetPasswords.js

This resets the configured demo accounts to the passwords defined inside the script.

Environment Variables

The following values should be kept in environment files and should not be committed to GitHub:

DATABASE_URL=
JWT_SECRET=

The .env files are excluded from the repository using .gitignore.

Running the Project

You need two terminals.

Terminal 1 — Backend
cd backend
npm run dev
Terminal 2 — Frontend
cd frontend
npm run dev

Then open the frontend URL shown by Vite.

Main Screens

The application contains:

Login
Signup
Admin Dashboard
Store Owner Dashboard
Normal User Store Page

Each role is redirected to the appropriate part of the application after authentication.

Security

Some of the security measures implemented include:

Password hashing using bcrypt
JWT authentication
Protected API routes
Role-based authorization
Backend input validation
Unique email constraints
Unique user/store rating constraint
Environment variables for sensitive configuration
What I Learned From This Project

This project gave me practical experience building a complete application instead of just working on individual frontend or backend features.

The main areas I worked with were:

Designing REST APIs
Connecting React with an Express backend
Working with PostgreSQL through Prisma
Implementing JWT authentication
Handling multiple user roles
Designing database relationships
Implementing CRUD operations
Handling frontend API states
Validating user input
Debugging frontend and backend issues
Preparing a project for GitHub
Future Improvements

If I continued developing this project, I would add:

Better mobile responsiveness
Pagination for large user/store lists
More advanced filtering and sorting
Better loading states
Toast notifications
Automated backend tests
API documentation with Swagger
Docker support
Production deployment
More detailed admin analytics
Author

Vishnu Vardhan B.