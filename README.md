# 🎓 Student Management Portal

A full-stack **Student Management System** built with **React (Vite)** on the frontend and **Node.js / Express** on the backend, integrated with **MongoDB**. It provides role-based access for **Admins** and **Students** with features like course management, attendance tracking, leave applications, and secure JWT-based authentication.

---

## 🚀 Features

### 👨‍💼 Admin Panel
- **Dashboard** — Overview of students, staff, courses, and subjects
- **Student Management** — Add, edit, delete, and view students
- **Staff Management** — Manage teaching staff records
- **Course Management** — Create and manage academic courses
- **Subject Management** — Assign subjects to courses
- **Attendance Tracking** — Mark and view attendance for students
- **Leave Management** — Approve or reject student leave applications

### 👨‍🎓 Student Panel
- **Dashboard** — Personal academic overview
- **Subjects** — View enrolled subjects
- **Attendance** — View personal attendance records
- **Leave Application** — Apply for academic leave and track status

### 🔐 Security & Authentication
- **JWT-based Authentication** — Secure token-based login for both Admin and Students
- **Password Hashing** — Passwords are hashed using `bcryptjs`
- **Role-based Access Control** — Separate routing and access for Admin and Student roles
- **Environment Variables** — Sensitive configs managed with `.env`
- **Protected Routes** — Middleware-guarded API endpoints

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React 19 | Component-based UI framework |
| Vite | Lightning-fast build tool & dev server |
| React Router v7 | Client-side routing |
| Axios | HTTP client for API calls |
| Lucide React | Icon library |
| CSS (Vanilla) | Styling |

### Backend
| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js v5 | REST API framework |
| MongoDB + Mongoose | Database & ODM |
| JSON Web Token (JWT) | Authentication |
| bcryptjs | Password hashing |
| dotenv | Environment variable management |
| CORS | Cross-origin resource sharing |
| Nodemon | Development auto-restart |

---

## 📁 Project Structure

```
Student_Management_System/
├── public/                     # Static assets
├── src/                        # React Frontend
│   ├── assets/                 # Images & media
│   ├── components/             # Reusable UI components
│   ├── context/                # React Context (AppContext)
│   ├── layouts/                # Layout wrappers (Admin/Student)
│   ├── pages/                  # Page components
│   │   ├── LoginPage.jsx       # Login page (Admin & Student)
│   │   ├── AdminDashboard.jsx  # Admin overview dashboard
│   │   ├── AdminStudents.jsx   # Student CRUD management
│   │   ├── AdminStaff.jsx      # Staff management
│   │   ├── AdminCourses.jsx    # Course management
│   │   ├── AdminSubjects.jsx   # Subject management
│   │   ├── AdminAttendance.jsx # Attendance management
│   │   ├── AdminLeave.jsx      # Leave approval
│   │   ├── StudentDashboard.jsx# Student home
│   │   ├── StudentSubjects.jsx # Enrolled subjects view
│   │   ├── StudentAttendance.jsx # Attendance view
│   │   └── StudentLeave.jsx    # Leave application
│   ├── App.jsx                 # Root component & routing
│   └── main.jsx                # React entry point
├── server/                     # Node.js / Express Backend
│   ├── middleware/             # Auth middleware (JWT verify)
│   ├── models/                 # Mongoose schemas
│   │   ├── Admin.js            # Admin model
│   │   ├── Student.js          # Student model (bcrypt hook)
│   │   ├── Staff.js            # Staff model
│   │   ├── Course.js           # Course model
│   │   ├── Subject.js          # Subject model
│   │   └── LeaveApplication.js # Leave application model
│   ├── routes/                 # Express route handlers
│   │   ├── students.js         # Student CRUD + auth routes
│   │   ├── staff.js            # Staff routes
│   │   ├── courses.js          # Course routes
│   │   ├── subjects.js         # Subject routes
│   │   └── leaves.js           # Leave management routes
│   ├── server.js               # Express app entry point
│   ├── .env                    # Environment variables (not committed)
│   └── package.json
├── index.html                  # HTML entry point
├── vite.config.js              # Vite configuration
├── package.json                # Root package.json
└── .gitignore
```

---

## ⚙️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [MongoDB](https://www.mongodb.com/) (local or Atlas cloud)
- [Git](https://git-scm.com/)

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/Student_Management_Portal.git
cd Student_Management_Portal
```

### 2. Install Frontend Dependencies
```bash
npm install
```

### 3. Install Backend Dependencies
```bash
cd server
npm install
cd ..
```

### 4. Configure Environment Variables

Create a `.env` file inside the `server/` directory:

```env
MONGO_URI=mongodb://localhost:27017/student_management
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
```

> **Note:** Never commit your `.env` file. It is already included in `.gitignore`.

### 5. Run the Application

#### Development Mode (Frontend + Backend simultaneously)
```bash
npm run dev
```

This will start:
- **Frontend** at `http://localhost:5173`
- **Backend API** at `http://localhost:5000`

#### Run individually
```bash
# Frontend only
npm run dev:client

# Backend only
npm run dev:server
```

### 6. Build for Production
```bash
npm run build
```

---

## 🌐 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/students/login` | Student login |
| POST | `/api/students/admin-login` | Admin login |

### Students
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students` | Get all students |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

### Staff
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/staff` | Get all staff |
| POST | `/api/staff` | Add new staff |
| PUT | `/api/staff/:id` | Update staff |
| DELETE | `/api/staff/:id` | Delete staff |

### Courses & Subjects
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/courses` | Get all courses |
| POST | `/api/courses` | Add a course |
| GET | `/api/subjects` | Get all subjects |
| POST | `/api/subjects` | Add a subject |

### Leave Applications
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/leaves` | Get all leave applications |
| POST | `/api/leaves` | Submit a leave application |
| PUT | `/api/leaves/:id` | Approve/reject leave |

---

## 🔒 Authentication Flow

1. User submits credentials on the **Login Page**
2. Backend validates credentials and returns a **JWT token**
3. Token is stored client-side and attached to every subsequent API request
4. Protected routes verify the token via **JWT middleware**
5. Role is extracted from the token to redirect to **Admin** or **Student** dashboard

---

## 📸 Screenshots

> Login Page — Role-based login for Admin and Students

> Admin Dashboard — Manage all system entities

> Student Dashboard — View subjects, attendance, and leave status

---

## 👤 Default Admin Credentials

> ⚠️ Change these credentials after first login in a production environment.

```
Email: admin@example.com
Password: admin123
```

---

## 📦 Dependencies Summary

### Frontend (`package.json`)
- `react` ^19.2.0
- `react-dom` ^19.2.0
- `react-router-dom` ^7.13.1
- `axios` ^1.13.6
- `lucide-react` ^0.577.0
- `vite` ^7.3.1

### Backend (`server/package.json`)
- `express` ^5.2.1
- `mongoose` ^9.3.0
- `jsonwebtoken` ^9.0.3
- `bcryptjs` ^3.0.3
- `cors` ^2.8.6
- `dotenv` ^17.3.1

---

## 📝 License

This project is part of an **Advanced Web Technology (AWT)** academic submission.

---

## 🙏 Acknowledgements

- [React Documentation](https://react.dev/)
- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://www.mongodb.com/docs/)
- [Vite Documentation](https://vitejs.dev/)
