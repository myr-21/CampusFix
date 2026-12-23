# CampusFix

![MERN Stack](https://img.shields.io/badge/Stack-MERN-2563eb?style=flat-square)
![React](https://img.shields.io/badge/Frontend-React%2018.3%20%2B%20Vite%205.4-61dafb?style=flat-square)
![Express](https://img.shields.io/badge/Backend-Express%204.19-000000?style=flat-square)
![MongoDB](https://img.shields.io/badge/Database-MongoDB%20Atlas%20%2B%20Mongoose%208.5-47a248?style=flat-square)
![JWT](https://img.shields.io/badge/Auth-JWT%20%2B%20bcryptjs-f59e0b?style=flat-square)

**CampusFix** is a full-stack MERN (MongoDB, Express.js, React, Node.js) campus complaint management system with role-based JWT authentication and separate **Student (`user`)** and **Admin (`admin`)** dashboards.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Problem Statement](#2-problem-statement)
3. [Project Objectives](#3-project-objectives)
4. [Key Features](#4-key-features)
5. [User Roles and Permissions](#5-user-roles-and-permissions)
6. [Technology Stack](#6-technology-stack)
7. [System Architecture](#7-system-architecture)
8. [Application Workflow](#8-application-workflow)
9. [Student Dashboard](#9-student-dashboard)
10. [Admin Dashboard](#10-admin-dashboard)
11. [Complaint Management Process](#11-complaint-management-process)
12. [Database Design](#12-database-design)
13. [MongoDB Collections and Schemas](#13-mongodb-collections-and-schemas)
14. [Backend Architecture](#14-backend-architecture)
15. [REST API Documentation](#15-rest-api-documentation)
16. [AI-Assisted Development – Code0](#16-ai-assisted-development--code0)
17. [Frontend Architecture](#17-frontend-architecture)
18. [Authentication and Authorization](#18-authentication-and-authorization)
19. [Installation and Setup](#19-installation-and-setup)
20. [Environment Configuration](#20-environment-configuration)
21. [Running the Application](#21-running-the-application)
22. [Testing](#22-testing)
23. [Screenshots](#23-screenshots)
24. [Project Folder Structure](#24-project-folder-structure)
25. [Future Scope](#25-future-scope)
26. [Limitations](#26-limitations)
27. [Contributors](#27-contributors)
28. [License](#28-license)

---

## 1. Project Overview

CampusFix digitizes campus maintenance and facility issue reporting. Students can register, log in, submit complaints with location and priority details, and track resolution progress. Administrators log in through the same portal and are routed to an Admin Dashboard where they can review all student complaints, filter by status/category/priority, update complaint statuses, and add administrative remarks.

---

## 2. Problem Statement

In many colleges and universities, campus maintenance issues (broken projectors, Wi-Fi outages, plumbing leaks, cleanliness concerns) are reported informally via paper registers, emails, or verbal requests. This leads to lost requests, lack of accountability, no visibility for students, and difficulty prioritizing urgent issues.

---

## 3. Project Objectives

- Provide a centralized, web-based portal for reporting and tracking campus issues.
- Enforce strict role-based access control (RBAC) separating **Student (`user`)** and **Admin (`admin`)** capabilities.
- Persist all user accounts and complaint records in MongoDB Atlas.
- Deliver a responsive, minimal UI with live statistics, search, and multi-criteria filtering.

---

## 4. Key Features

- **Role-Based JWT Authentication**: Unified login/registration page with `bcryptjs` password hashing, `localStorage` session persistence, and automatic role-based dashboard routing.
- **Student Dashboard**: Personal complaint statistics, complaint submission modal, search/filter, edit/delete for `Pending` complaints, and visibility into admin remarks.
- **Admin Dashboard**: Campus-wide complaint statistics, student attribution (`name` & `email`), inline status updates (`Pending` → `In Progress` → `Resolved`), priority & remarks editing, and complaint deletion.
- **Validation & Error Handling**: Frontend whitespace trimming + HTML5 constraints, Mongoose schema validation, and centralized Express error middleware (`CastError`, `ValidationError`, `401`, `403`, `404`, `500`).

---

## 5. User Roles and Permissions

| Capability | Student (`user`) | Admin (`admin`) |
|---|---|---|
| Self-register via `/api/auth/register` | Yes (forced `user` role) | No (seeded via `seedAdmin.js`) |
| View own complaints | Yes | Yes |
| View all students' complaints | No | Yes |
| Submit new complaint | Yes | No (admin triages complaints) |
| Edit complaint details | Only while `Pending` | Yes (any status) |
| Delete complaint | Only while `Pending` | Yes (any status) |
| Change complaint `status` | No | Yes |
| Add/edit `adminRemarks` | No (read-only) | Yes |

---

## 6. Technology Stack

| Layer | Technology | Version | Purpose |
|---|---|---|---|
| Frontend | React | `^18.3.1` | Component-based UI and state management |
| Build Tool | Vite | `^5.4.1` | Fast dev server and production bundling |
| Styling | Plain CSS | — | Responsive layout, sidebar, cards, modal |
| Backend | Node.js + Express.js | `^4.19.2` | REST API, routing, middleware |
| Database | MongoDB Atlas + Mongoose | `^8.5.1` | Document storage, schema validation, relationships |
| Auth & Security | `jsonwebtoken`, `bcryptjs`, `cors`, `dotenv` | — | JWT auth, password hashing, CORS, env config |

---

## 7. System Architecture

```mermaid
flowchart LR
    Student["Student (User)"] --> React["React + Vite Frontend"]
    Admin["Admin"] --> React
    React -->|"HTTP + JWT Bearer"| Express["Express.js Server"]
    Express --> AuthMW["Auth Middleware (protect)"]
    AuthMW --> AuthRoutes["/api/auth"]
    AuthMW --> ComplaintRoutes["/api/complaints"]
    AuthRoutes --> AuthCtrl["authController.js"]
    ComplaintRoutes --> ComplaintCtrl["complaintController.js"]
    AuthCtrl --> MongoDB[("MongoDB Atlas")]
    ComplaintCtrl --> MongoDB
```

For full architectural details, see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

---

## 8. Application Workflow

```mermaid
flowchart LR
    A["Student Login"] --> B["Submit Complaint"]
    B --> C["Backend Validation & JWT Check"]
    C --> D["MongoDB Storage (status: Pending)"]
    D --> E["Admin Dashboard"]
    E --> F["Admin Updates Status & Remarks"]
    F --> G["Student Views Updated Status"]
```

---

## 9. Student Dashboard

Students see:
- **Statistics Cards**: Total, Pending, In Progress, and Resolved counts for their own complaints.
- **New Complaint Form**: Title, Location/Department, Description, Category, and Priority.
- **My Complaints Table**: Searchable and filterable list showing status badges, submission dates, and any `Admin Note` added by administrators.
- **Locking Rule**: Students can edit or delete a complaint only while its status is `Pending`. Once `In Progress` or `Resolved`, actions are locked.

---

## 10. Admin Dashboard

Administrators see:
- **Campus-Wide Statistics**: Total, Pending, In Progress, and Resolved counts across all students.
- **All Student Complaints Table**: Displays student name/email, title, description, location, category, priority, inline status `<select>`, and `adminRemarks`.
- **Filters**: Search by title/description/location, plus dropdowns for Category, Status, and Priority.
- **Actions**: Inline status updates, full edit modal (including `adminRemarks`), and delete with confirmation.

---

## 11. Complaint Management Process

1. **Pending**: Default status when a student submits a complaint. Student can still edit or delete it.
2. **In Progress**: Admin updates the status and optionally adds `adminRemarks` (e.g., *"Technician assigned"*). Student can no longer edit/delete.
3. **Resolved**: Admin marks the issue resolved with final remarks. Student sees the `Resolved` badge and remarks.

---

## 12. Database Design

CampusFix uses two Mongoose models in MongoDB Atlas:
- **`User`**: Stores registered students and seeded admins.
- **`Complaint`**: Stores complaint records linked to the submitting user via `createdBy` (`ObjectId` referencing `User`).

---

## 13. MongoDB Collections and Schemas

| Collection | Key Fields | Relationships |
|---|---|---|
| `users` | `name`, `email` (unique), `password` (hashed), `role` (`user` \| `admin`) | Referenced by `complaints.createdBy` |
| `complaints` | `title`, `description`, `category`, `location`, `priority`, `status`, `createdBy`, `adminRemarks`, `createdAt`, `updatedAt` | `createdBy` → `users._id` |

See [docs/DATABASE_SCHEMA.md](docs/DATABASE_SCHEMA.md) for field-by-field rules and sample JSON documents.

---

## 14. Backend Architecture

- `server/config/db.js`: Connects to MongoDB Atlas using `MONGO_URI`.
- `server/models/`: Mongoose schemas (`User.js`, `Complaint.js`).
- `server/middleware/`: JWT verification (`authMiddleware.js`) and centralized error handling (`errorMiddleware.js`).
- `server/controllers/`: Business logic (`authController.js`, `complaintController.js`).
- `server/routes/`: Express routers (`authRoutes.js`, `complaintRoutes.js`).
- `server/server.js`: Express app entry point.

---

## 15. REST API Documentation

| Method | Endpoint | Auth | Role | Purpose |
|---|---|---|---|---|
| `GET` | `/` | No | Public | Health check |
| `POST` | `/api/auth/register` | No | Public | Register a student (`role: 'user'`) |
| `POST` | `/api/auth/login` | No | Public | Login user or admin |
| `GET` | `/api/auth/me` | JWT | Any | Get current user profile |
| `GET` | `/api/complaints` | JWT | Any | Get complaints (Admin: all, User: own) |
| `GET` | `/api/complaints/:id` | JWT | Owner / Admin | Get single complaint |
| `POST` | `/api/complaints` | JWT | Any | Create new complaint |
| `PUT` | `/api/complaints/:id` | JWT | Owner (Pending) / Admin | Update complaint |
| `DELETE` | `/api/complaints/:id` | JWT | Owner (Pending) / Admin | Delete complaint |

Full request/response examples are in [docs/API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md).

---

## 16. AI-Assisted Development – Code0

**Code0** is a VS Code AI development extension used as a supporting tool during the development of CampusFix. It is not a runtime dependency or part of the MERN stack.

### A. Frontend Component Development and UI Styling

- **How it helped:** Provided initial suggestions for React component structure, Login and Sign-Up form layouts, Student and Admin dashboard components, modal forms, and plain CSS styling rules.
- **My contribution:** Reviewed, modified, and customized the generated suggestions to fit CampusFix's state management (`AuthContext.jsx`, `App.jsx`) and role-based UI requirements, and integrated them into the existing component hierarchy.

### B. Backend API Development, Testing and Verification Assistance

- **How it helped:** Assisted in reviewing Express.js routes and controllers, clarifying request-response behavior, identifying edge cases (such as `CastError` and `ValidationError`), and suggesting backend improvements.
- **My contribution:** Manually verified API behavior by executing requests (including via Thunder Client / REST calls) against the running Express server and inspecting actual server responses and HTTP status codes.

### C. Debugging and Identification of Overlooked Issues

- **How it helped:** Assisted in spotting inconsistent naming, locating incorrect variable or property references (such as missing `createdBy` on legacy complaints), investigating syntax errors, and suggesting potential fixes.
- **My contribution:** Evaluated each suggestion against the actual codebase, manually applied the necessary corrections, and re-tested the affected functionality.

### D. Independent Verification and Responsible AI Usage

Code0 was used strictly as a development assistant, not as a replacement for engineering judgment or implementation:
- All AI-generated suggestions were reviewed before being applied.
- Suggestions were adapted to match the CampusFix architecture and security requirements.
- Integration, database modeling, and RBAC decisions were handled during development.
- Application behavior was independently checked, and final implementation decisions remained the responsibility of the developer.

---

## 17. Frontend Architecture

- `client/src/context/AuthContext.jsx`: Manages `user`, `authLoading`, `login`, `register`, and `logout`.
- `client/src/services/`: `authService.js` and `complaintService.js` (attaches `Bearer` token).
- `client/src/components/`: `AuthPage.jsx`, `Sidebar.jsx`, `StatsCards.jsx`, `FilterBar.jsx`, `ComplaintTable.jsx`, `ComplaintModal.jsx`.
- `client/src/App.jsx`: Coordinates role-based dashboard rendering, filtering, and CRUD state updates.

---

## 18. Authentication and Authorization

- Passwords are hashed with `bcryptjs` (10 salt rounds) before saving to MongoDB.
- JWTs are signed with `process.env.JWT_SECRET` (7-day expiry).
- Registration always sets `role: 'user'`, ignoring any `role` field sent in the request body.
- Admin accounts are created exclusively via `node server/seedAdmin.js`.

---

## 19. Installation and Setup

See [docs/INSTALLATION.md](docs/INSTALLATION.md) for the complete step-by-step guide.

```powershell
cd server
npm install
copy .env.example .env   # Fill in MONGO_URI and JWT_SECRET
node seedAdmin.js

cd ../client
npm install
```

---

## 20. Environment Configuration

Backend environment variables (`server/.env`):
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/campusfix?retryWrites=true&w=majority
JWT_SECRET=<your_jwt_secret_key>
```

---

## 21. Running the Application

Start the backend (`server/`):
```powershell
npm run dev
```

Start the frontend (`client/`):
```powershell
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000`

---

## 22. Testing

- **Frontend Production Build**: `cd client && npm run build` (`vite build` — verified passing).
- **Backend & RBAC Verification**: Tested `seedAdmin.js`, student registration (role-tampering blocked), complaint creation, admin status updates (`In Progress`, `Resolved`), student visibility, and `403` enforcement on non-pending deletion.

---

## 23. Screenshots

### 1. Login Page
![Login Page](docs/screenshots/login-page.png)

### 2. New Complaint Form
![Complaint Submission Form](docs/screenshots/complaint-form.png)

### 3. Student Dashboard (Complaint Submitted)
![User Dashboard](docs/screenshots/user-dashboard.png)

### 4. Admin Dashboard
![Admin Dashboard](docs/screenshots/admin-dashboard.png)

### 5. Admin Status Update
![Admin Complaint Management](docs/screenshots/admin-management.png)

---

## 24. Project Folder Structure

```text
CampusFix/
├── .gitignore
├── README.md
├── docs/
│   ├── API_DOCUMENTATION.md
│   ├── ARCHITECTURE.md
│   ├── DATABASE_SCHEMA.md
│   ├── INSTALLATION.md
│   ├── USER_GUIDE.md
│   └── screenshots/
│       ├── admin-dashboard.png
│       ├── admin-management.png
│       ├── complaint-form.png
│       ├── login-page.png
│       └── user-dashboard.png
├── client/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── index.css
│       ├── main.jsx
│       ├── components/
│       │   ├── AuthPage.jsx
│       │   ├── ComplaintModal.jsx
│       │   ├── ComplaintTable.jsx
│       │   ├── FilterBar.jsx
│       │   ├── Sidebar.jsx
│       │   └── StatsCards.jsx
│       ├── context/
│       │   └── AuthContext.jsx
│       └── services/
│           ├── authService.js
│           └── complaintService.js
└── server/
    ├── .env.example
    ├── package.json
    ├── seedAdmin.js
    ├── server.js
    ├── config/
    │   └── db.js
    ├── controllers/
    │   ├── authController.js
    │   └── complaintController.js
    ├── middleware/
    │   ├── authMiddleware.js
    │   └── errorMiddleware.js
    ├── models/
    │   ├── Complaint.js
    │   └── User.js
    └── routes/
        ├── authRoutes.js
        └── complaintRoutes.js
```

---

## 25. Future Scope

- Staff assignment (`assignedTo`) and department-level routing.
- Student feedback/rating after a complaint is marked `Resolved`.
- Image/file attachments for complaints.
- Email or in-app notifications on status updates.

---

## 26. Limitations

- `API_BASE_URL` and `AUTH_BASE_URL` are configured for `http://localhost:5000` (not yet parameterized via `VITE_API_URL`).
- No automated unit/integration test suite (Jest/Vitest) is currently configured.

---

## 27. Contributors

- **Mayur** — Project Author & Developer

---

## 28. License

This project is developed for educational / college assignment purposes.
