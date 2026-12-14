# Student Management REST API

## Project Description
A Student Management REST API built using Node.js, Express.js, PostgreSQL, and Prisma ORM. The system uses JWT authentication and role-based authorization to manage student records securely.

## Technologies Used
- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- JWT (JSON Web Token)
- bcryptjs
- Postman

## Installation

1. Clone or download the project.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root:

```env
PORT=5000
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1h
ADMIN_EMAIL=admin@gmail.com
ADMIN_PASSWORD=your_admin_password
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/student_management_db?schema=public"
```

4. Run database migrations:

```bash
npx prisma migrate dev
```

5. Generate Prisma Client:

```bash
npx prisma generate
```

6. Create the default administrator:

```bash
node scripts/createAdmin.js
```

7. Start the server:

```bash
node server.js
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |

### Student Management

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | View all students |
| GET | /api/students/:id | View one student |
| POST | /api/students | Add student |
| PUT | /api/students/:id | Update student |
| DELETE | /api/students/:id | Delete student |
| GET | /api/students/search | Search and filter students |
| GET | /api/students/stats | View student statistics |

## User Roles

### Administrator
- Add students
- View students
- Update student information
- Delete students
- View student statistics

### Regular User
- View students
- Search and filter students
- Cannot perform administrative operations

## Security Features
- Password hashing using bcryptjs.
- JWT-based authentication.
- Role-based authorization.
- Protected API endpoints.
- Input validation.

## Testing
All API endpoints can be tested using Postman. Protected endpoints require a Bearer Token obtained through login.
