# ToDo App Backend

This is a simple backend for managing users and tasks. It includes authentication with OTP verification, task management, and a calendar-based task view.

---

## How to Run the App

1. Clone the project

```bash
git clone <your-repo-url>
```

2. Open the project in a code editor (like VS Code)

3. Make sure Node.js (version 20–24) is installed

4. Install dependencies

```bash
npm install
```

5. Create a `.env` file in the root folder
   Copy content from `.env.example` and update values accordingly

6. Start the server

```bash
npm run dev
```

The server will start on:

```
http://localhost:5000
```

---

## API Details

### User APIs (`/api/v1/users`)

* `POST /login` → Login user
* `POST /register` → Register new user
* `POST /logout` → Logout user
* `POST /verify-otp` → Verify OTP after registration
* `POST /resend-otp` → Resend OTP
* `POST /forgot-password` → Send OTP for password reset
* `POST /forgot-password/verify-otp` → Verify OTP and reset password

---

### Task APIs (`/api/v1/tasks`) *(Protected Routes)*

All task routes require authentication using:

```
Authorization: Bearer <token>
```

* `POST /` → Create a task
* `GET /task-list` → Get tasks (supports category & search query)
* `PUT /:id` → Update a task
* `DELETE /:id` → Delete a task
* `PUT /task-update/:id` → Bulk update tasks
* `GET /get-calendar-tasks` → Get tasks grouped by date for calendar view

---

### Calendar API Example

```
GET /api/v1/tasks/get-calendar-tasks?year=2026&month=5
```

This returns:

* All tasks for that month
* Tasks grouped by date

---

## Technologies Used

* Node.js
* Express.js
* MongoDB with Mongoose
* JWT for authentication
* Nodemailer for sending OTP emails
* Express Rate Limit for basic security
* dotenv for environment configuration

---

## Notes

* Make sure MongoDB is running or provide a valid connection string in `.env`
* You can use tools like Postman to test the APIs

---

## Author

Swati
