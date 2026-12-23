# REST API Documentation

Base URL: `http://localhost:5000`

All protected endpoints require the header:
```http
Authorization: Bearer <your_jwt_token>
```

---

## 1. Health Check

### `GET /`
- **Auth**: None
- **Response (`200 OK`)**:
```json
{
  "message": "CampusFix API is running"
}
```

---

## 2. Authentication APIs (`/api/auth`)

### `POST /api/auth/register`
Registers a new student account (`role` is always set to `'user'`).
- **Auth**: None
- **Request Body**:
```json
{
  "name": "Aarav Sharma",
  "email": "aarav@campusfix.edu",
  "password": "Password@123"
}
```
- **Response (`201 Created`)**:
```json
{
  "success": true,
  "data": {
    "_id": "665f1a2b3c4d5e6f7a8b9c01",
    "name": "Aarav Sharma",
    "email": "aarav@campusfix.edu",
    "role": "user",
    "token": "<jwt_token>"
  }
}
```
- **Errors**: `400 Bad Request` (missing fields, duplicate email, validation error).

### `POST /api/auth/login`
Authenticates a student or admin.
- **Auth**: None
- **Request Body**:
```json
{
  "email": "admin@campusfix.edu",
  "password": "Admin@123"
}
```
- **Response (`200 OK`)**: Returns `{ success: true, data: { _id, name, email, role, token } }`.
- **Errors**: `400 Bad Request` (missing credentials), `401 Unauthorized` (invalid email or password).

### `GET /api/auth/me`
Returns the currently authenticated user's profile.
- **Auth**: JWT Required (Any role)
- **Response (`200 OK`)**: `{ success: true, data: { _id, name, email, role, createdAt, updatedAt } }`
- **Errors**: `401 Unauthorized` (missing/invalid/expired token).

---

## 3. Complaint APIs (`/api/complaints`)

All `/api/complaints` routes require a valid JWT (`protect` middleware).

### `GET /api/complaints`
- **Role**: `admin` (returns all complaints) | `user` (returns only own complaints)
- **Query Parameters** (optional): `status`, `category`, `priority`, `search`
- **Response (`200 OK`)**:
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "665f2b3c4d5e6f7a8b9c0102",
      "title": "Lab Wi-Fi Down",
      "description": "No internet in CS Lab 2",
      "category": "Internet",
      "location": "CS Block Lab 2",
      "priority": "High",
      "status": "Pending",
      "createdBy": { "_id": "...", "name": "Aarav Sharma", "email": "aarav@campusfix.edu" },
      "adminRemarks": "",
      "createdAt": "2026-12-23T10:15:00.000Z"
    }
  ]
}
```

### `GET /api/complaints/:id`
- **Role**: Owner or `admin`
- **Response (`200 OK`)**: `{ success: true, data: { ... } }`
- **Errors**: `400` (invalid ObjectId), `403` (not owner/admin), `404` (not found).

### `POST /api/complaints`
- **Role**: Authenticated user
- **Request Body**:
```json
{
  "title": "Broken projector in LH-3",
  "description": "Projector not powering on.",
  "category": "Electrical",
  "location": "Main Block, LH-3",
  "priority": "High"
}
```
- **Response (`201 Created`)**: `{ success: true, data: { ... } }` (`status` is always initialized to `'Pending'`).
- **Errors**: `400` (validation error).

### `PUT /api/complaints/:id`
- **Role**:
  - `admin`: can update `title`, `description`, `category`, `location`, `priority`, `status`, `adminRemarks`.
  - `user` (owner): can update `title`, `description`, `category`, `location`, `priority` **only while `status === 'Pending'`**.
- **Response (`200 OK`)**: `{ success: true, data: { ... } }`
- **Errors**: `400`, `403`, `404`.

### `DELETE /api/complaints/:id`
- **Role**: `admin` (any complaint) | `user` (owner, **only while `status === 'Pending'`**)
- **Response (`200 OK`)**: `{ success: true, message: "Complaint deleted successfully" }`
- **Errors**: `400`, `403`, `404`.
