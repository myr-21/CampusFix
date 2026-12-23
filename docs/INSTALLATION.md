# Installation & Local Setup Guide

## 1. Prerequisites

- **Node.js** (v18+ recommended) and **npm**
- **MongoDB Atlas** account (or local MongoDB instance)
- **Git**

---

## 2. Clone the Repository

```powershell
git clone <your-repository-url>
cd CampusFix
```

---

## 3. Backend Setup (`server/`)

```powershell
cd server
npm install
```

Create `server/.env` from `server/.env.example`:
```powershell
copy .env.example .env
```

Edit `server/.env` and set:
- `PORT=5000`
- `MONGO_URI=<your_mongodb_atlas_connection_string>`
- `JWT_SECRET=<your_secret_key>`

> **Note**: If your MongoDB Atlas password contains special characters (`@`, `#`, `$`, `%`, etc.), URL-encode them (e.g., `@` → `%40`). Ensure your IP address is whitelisted in Atlas **Network Access**.

Seed the default Admin account:
```powershell
node seedAdmin.js
```

Start the backend server:
```powershell
npm run dev
```

---

## 4. Frontend Setup (`client/`)

Open a new terminal:
```powershell
cd client
npm install
npm run dev
```

Access the application at `http://localhost:5173`.

---

## 5. Troubleshooting

- **`bad auth : Authentication failed.`**: Check your `MONGO_URI` username/password in `server/.env` and URL-encode special characters.
- **`EADDRINUSE: address already in use :::5000`**: Another process is already using port `5000`. Stop it or change `PORT` in `server/.env`.
- **CORS / Network Error in Browser**: Ensure the backend is running on `http://localhost:5000`.
