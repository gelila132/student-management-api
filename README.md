# Student Management REST API

A RESTful API built with **Node.js and Express.js** for managing student records. It provides secure user authentication, role-based authorization, student management, search, filtering, and statistics.

## Features

### Authentication and Authorization
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected routes.
- Role-based access control (Admin and User).
- Admin account initialization.

### Student Management
- Create student records.
- View all students.
- View individual students by ID.
- Update complete student information.
- Partially update student information.
- Delete student records.
- Search students by name.
- Filter students by course and status.
- View student statistics (Admin only).

### Data Management
- JSON file-based data storage.
- Persistent student and user records.
- Input validation.
- Appropriate HTTP status codes and error responses.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- JSON
- bcryptjs
- JSON Web Token (JWT)
- dotenv
- Postman
- Git and GitHub

## Project Structure

```text
student-management-api/
├── controllers/
│   └── authController.js
├── data/
│   ├── createAdmin.js
│   ├── students.js
│   ├── students.json
│   ├── users.js
│   └── users.json
├── middleware/
│   ├── authMiddleware.js
│   └── roleMiddleware.js
├── routes/
│   ├── authRoutes.js
│   └── studentRoutes.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/gelila132/student-management-api.git
```

### 2. Navigate to the project directory

```bash
cd student-management-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory:

```env
PORT=5000
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1h

ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_admin_password
```

Use your own strong secret and admin credentials. Never upload your `.env` file to GitHub.

### 5. Start the server

```bash
node server.js
```

The server will run at:

`http://localhost:5000`

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in |
| GET | `/api/auth/me` | Get authenticated user |
| POST | `/api/auth/logout` | Log out |

### Student Management

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/students` | Admin and User |
| GET | `/api/students/:id` | Admin and User |
| GET | `/api/students/stats` | Admin only |
| POST | `/api/students` | Admin only |
| PUT | `/api/students/:id` | Admin only |
| PATCH | `/api/students/:id` | Admin only |
| DELETE | `/api/students/:id` | Admin only |

### Search and Filtering

You can search and filter students using query parameters.

Examples:

```text
GET /api/students?name=Abebe
GET /api/students?course=Computer Science
GET /api/students?status=Active
```

## Student Data Structure

Each student record contains:

```json
{
  "id": 1,
  "name": "Abebe",
  "email": "abebe@gmail.com",
  "age": 21,
  "course": "Computer Science",
  "gpa": 3.8,
  "status": "Active"
}
```

## Authentication

Protected endpoints require a valid JWT.

Include the token in the request header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

### User Roles

**Admin**
- View students.
- Create students.
- Update student records.
- Delete students.
- View student statistics.

**Regular User**
- View students.
- Search students.
- Filter students.

Regular users cannot create, update, or delete student records.

## HTTP Status Codes

| Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid input |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Resource or route not found |
| 409 | Duplicate resource |
| 500 | Internal server error |

## Testing

The API can be tested using **Postman**.

Test authentication, student CRUD operations, search and filtering, role-based access, and invalid requests.

## Data Storage

This project uses JSON files for data persistence instead of a database. Student and user records are stored in their respective JSON files and remain available after restarting the server.

## Author

**Gelila**

GitHub: [@gelila132](https://github.com/gelila132)

## License

This project is developed for educational purposes.
