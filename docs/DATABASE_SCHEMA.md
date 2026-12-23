# Database Schema Documentation

CampusFix uses **MongoDB Atlas** with **Mongoose 8** ODM.

## 1. `users` Collection (`server/models/User.js`)

| Field | Type | Required | Validation / Rules | Default | Purpose |
|---|---|---|---|---|---|
| `_id` | `ObjectId` | Auto | Primary key | Auto | Unique user identifier |
| `name` | `String` | Yes | Trimmed, max 60 chars | — | Display name |
| `email` | `String` | Yes | Unique, lowercase, trimmed, email regex | — | Login identifier |
| `password` | `String` | Yes | Min 6 chars, `select: false`, hashed via `bcryptjs` | — | Secure password hash |
| `role` | `String` | No | Enum: `['user', 'admin']` | `'user'` | Authorization role |
| `createdAt` | `Date` | Auto | `timestamps: true` | Auto | Account creation time |
| `updatedAt` | `Date` | Auto | `timestamps: true` | Auto | Last update time |

### Sample `User` Document
```json
{
  "_id": "665f1a2b3c4d5e6f7a8b9c01",
  "name": "Aarav Sharma",
  "email": "aarav@campusfix.edu",
  "role": "user",
  "createdAt": "2026-12-23T10:00:00.000Z",
  "updatedAt": "2026-12-23T10:00:00.000Z"
}
```

---

## 2. `complaints` Collection (`server/models/Complaint.js`)

| Field | Type | Required | Validation / Rules | Default | Purpose |
|---|---|---|---|---|---|
| `_id` | `ObjectId` | Auto | Primary key | Auto | Unique complaint ID |
| `title` | `String` | Yes | Trimmed, max 100 chars | — | Short issue summary |
| `description` | `String` | Yes | Trimmed, max 1000 chars | — | Detailed description |
| `category` | `String` | Yes | Enum: `Electrical`, `Plumbing`, `Internet`, `Cleanliness`, `Infrastructure`, `Other` | — | Issue category |
| `location` | `String` | Yes | Trimmed, max 120 chars | — | Campus building/room |
| `priority` | `String` | No | Enum: `Low`, `Medium`, `High` | `'Medium'` | Urgency level |
| `status` | `String` | No | Enum: `Pending`, `In Progress`, `Resolved` | `'Pending'` | Resolution status |
| `createdBy` | `ObjectId` | Yes | Ref: `'User'` | — | Submitting student |
| `adminRemarks` | `String` | No | Trimmed, max 500 chars | `''` | Admin resolution notes |
| `createdAt` | `Date` | Auto | `timestamps: true` | Auto | Submission timestamp |
| `updatedAt` | `Date` | Auto | `timestamps: true` | Auto | Last update timestamp |

### Sample `Complaint` Document
```json
{
  "_id": "665f2b3c4d5e6f7a8b9c0102",
  "title": "Projector not turning on in Lecture Hall 3",
  "description": "The ceiling-mounted projector in LH-3 is not powering on.",
  "category": "Electrical",
  "location": "Main Academic Block, 2nd Floor, LH-3",
  "priority": "High",
  "status": "In Progress",
  "createdBy": {
    "_id": "665f1a2b3c4d5e6f7a8b9c01",
    "name": "Aarav Sharma",
    "email": "aarav@campusfix.edu"
  },
  "adminRemarks": "Technician assigned for inspection.",
  "createdAt": "2026-12-23T10:15:00.000Z",
  "updatedAt": "2026-12-23T11:00:00.000Z"
}
```

## 3. Relationships

- **One-to-Many (`User` → `Complaint`)**: Each complaint stores `createdBy` referencing `users._id`.
- When complaints are fetched, `complaintController.js` uses `.populate('createdBy', 'name email')` so admins can see who submitted each complaint.
