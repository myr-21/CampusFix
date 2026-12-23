# System Architecture

CampusFix follows a decoupled client-server architecture built on the MERN stack.

## 1. High-Level Architecture

```mermaid
flowchart TD
    subgraph Client["React + Vite Frontend (Port 5173)"]
        AuthCtx["AuthContext.jsx"]
        AuthPage["AuthPage.jsx"]
        App["App.jsx"]
        Svc["authService.js & complaintService.js"]
        AuthCtx --> App
        App --> AuthPage
        App --> Svc
    end

    subgraph Server["Express.js Backend (Port 5000)"]
        CORS["cors() & express.json()"]
        AuthR["/api/auth (authRoutes.js)"]
        CompR["/api/complaints (complaintRoutes.js)"]
        Protect["authMiddleware.js (protect)"]
        ErrMW["errorMiddleware.js"]

        CORS --> AuthR
        CORS --> CompR
        CompR --> Protect
        AuthR --> ErrMW
        CompR --> ErrMW
    end

    DB[("MongoDB Atlas")]

    Svc -->|"HTTP + JSON + Bearer JWT"| CORS
    AuthR --> DB
    CompR --> DB
```

## 2. Request-Response Lifecycle

1. **Client Request**: `complaintService.js` attaches `Authorization: Bearer <token>` from `localStorage` (`campusfix_token`) and sends an HTTP request to `http://localhost:5000`.
2. **Global Middleware**: `server.js` applies `cors()` and `express.json()`.
3. **Authentication**: Protected routes run `protect` (`authMiddleware.js`), which verifies the JWT using `process.env.JWT_SECRET` and attaches `req.user`.
4. **Controller & Validation**: The controller enforces role/ownership rules and executes Mongoose queries.
5. **Error Handling**: Any thrown error or Mongoose error (`CastError`, `ValidationError`) is forwarded via `next(error)` to `errorHandler` in `errorMiddleware.js`, returning a structured `{ success: false, message }` JSON response.

## 3. Authentication Flow

```mermaid
sequenceDiagram
    participant U as User (Student/Admin)
    participant F as React Frontend
    participant B as Express /api/auth
    participant DB as MongoDB

    U->>F: Submit Email & Password
    F->>B: POST /api/auth/login
    B->>DB: Find User (+password)
    DB-->>B: User Document
    B->>B: bcrypt.compare() & jwt.sign()
    B-->>F: { success: true, data: { token, role, ... } }
    F->>F: Store token in localStorage & set user state
    Note over F: Role === 'admin' -> Admin Dashboard<br/>Role === 'user' -> Student Dashboard
```

## 4. Complaint Workflow

1. **Student** submits a complaint (`POST /api/complaints`). Backend forces `status: 'Pending'` and `createdBy: req.user._id`.
2. **Admin** views all complaints (`GET /api/complaints`), filters by status/category/priority, and updates `status` (`In Progress` / `Resolved`) and `adminRemarks` (`PUT /api/complaints/:id`).
3. **Student** refreshes or logs back in (`GET /api/complaints`) and sees the updated status and `adminRemarks`.
