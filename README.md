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

GitHub:

https://github.com/vishnu25832