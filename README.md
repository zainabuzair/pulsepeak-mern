PulsePeak — Full-Stack MERN Fitness Tracker
PulsePeak is a full-stack fitness tracking application built with MongoDB, Express, React, and Node.js, featuring real-time updates via Socket.io, automated reminder scheduling via node-cron, dark/light theme support, CSV/PDF report exports, and a live Admin Control Panel.
---
Features
User Management & Security: Registration with unique username/email and GDPR consent, JWT authentication, profile updates (avatar, units, notification toggles), `bcryptjs` password hashing, `helmet` security headers, and rate limiting.
Workout Tracking: Create, edit, filter, and delete routines (`strength`, `cardio`, `mobility`, `hiit`) with tags, sets, reps, weights, duration, and notes.
Nutrition Tracking: Log daily meals (`breakfast`, `lunch`, `dinner`, `snacks`) with quantities, calories, and protein/carb/fat macros.
Progress Analytics & Exports: Track weight, waist/chest measurements, run times, and personal records with Recharts visualizations, plus authenticated CSV and PDF exports.
Real-Time Reminders & Alerts: Scheduled reminders persisted in MongoDB, emitted over Socket.io rooms (`user:<id>`), and surfaced via browser notifications.
Live Admin Panel: Role-protected overview showing total signed-up users, workout/meal counts, per-user progress reports, and support tickets—updating live via `admin:user_registered` and `admin:activity_logged` events.
Dark & Light Themes: CSS custom-property theming persisted locally and in user preferences.
---
Project Structure
```text
pulsepeak-mern/
├── README.md
├── server/
│   ├── package.json
│   ├── .env.example
│   ├── server.js
│   ├── seed.js
│   ├── config/db.js
│   ├── middleware/auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Workout.js
│   │   ├── Nutrition.js
│   │   ├── Progress.js
│   │   ├── Reminder.js
│   │   └── SupportTicket.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── workoutRoutes.js
│   │   ├── nutritionRoutes.js
│   │   ├── progressRoutes.js
│   │   ├── reminderRoutes.js
│   │   ├── exportRoutes.js
│   │   ├── supportRoutes.js
│   │   └── adminRoutes.js
│   └── jobs/reminderScheduler.js
└── client/
    ├── package.json
    ├── index.html
    └── src/
        ├── styles/theme.css
        ├── context/AuthContext.jsx
        ├── context/ThemeContext.jsx
        ├── services/api.js
        ├── services/socket.js
        ├── components/Navbar.jsx
        ├── components/MediaShowcase.jsx
        ├── components/ReminderManager.jsx
        ├── pages/Dashboard.jsx
        ├── pages/AdminPanel.jsx
        └── App.jsx
```
---
Prerequisites
Node.js (v18+ recommended)
MongoDB (local instance or a MongoDB Atlas cluster URI)
---
Local Setup
1. Backend (`server/`)
```bash
cd server
```
Copy the environment template:
Windows (`cmd.exe`): `copy .env.example .env`
PowerShell: `Copy-Item .env.example .env`
macOS / Linux / Git Bash: `cp .env.example .env`
Edit `.env`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/pulsepeak
JWT_SECRET=replace_with_a_strong_random_secret
CLIENT_URL=http://localhost:5173
```
Install dependencies, seed demo accounts once, and start the API server:
```bash
npm install
node seed.js
npm run dev
```
> **Seed note:** `seed.js` clears existing collections before inserting sample records. Only run it once to initialize a fresh database.
2. Frontend (`client/`)
```bash
cd client
npm install
npm run dev
```
Optional `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```
---
Demo Credentials (After Seeding)
Admin: `admin@pulsepeak.app` / `AdminPassword123!`
User: `alex@pulsepeak.app` / `UserPassword123!`
---
Key API Endpoints
Method	Endpoint	Access	Purpose
`POST`	`/api/auth/register`	Public	Register user & emit `admin:user_registered`
`POST`	`/api/auth/login`	Public	Authenticate & return JWT
`GET`, `PUT`	`/api/auth/me`, `/api/auth/profile`	Auth	Read/update profile & preferences
`GET`, `POST`, `PUT`, `DELETE`	`/api/workouts`	Auth	Workout routine CRUD & filtering
`GET`, `POST`, `DELETE`	`/api/nutrition`	Auth	Meal & macro logging
`GET`, `POST`	`/api/progress`	Auth	Body metrics & PR history
`GET`, `POST`, `PATCH`, `DELETE`	`/api/reminders`	Auth	Reminder management & toggles
`GET`	`/api/export/csv`, `/api/export/pdf`	Auth	Download user reports
`POST`, `GET`, `PATCH`	`/api/support`	Auth / Admin	Support tickets
`GET`	`/api/admin/overview`	Admin	Live platform metrics & user reports
---
Moving Across PCs & Troubleshooting
Cloud vs. Local DB: Point `MONGO_URI` on both machines to the same MongoDB Atlas cluster so signups, logs, and admin reports stay synced. Omit `node_modules` when zipping for Google Drive or Git.
Disk Space (`ENOSPC`): Clear npm cache or relocate npm's cache/temp directory to a drive with free space before running `npm install`.
Socket.io Handshakes: Strip any trailing `/api` from the Socket.io base URL so connections target the server root.
Authenticated Exports: Download `/api/export/csv` and `/api/export/pdf` via the authenticated API client (`responseType: 'blob'`) rather than raw anchor tags so the `Bearer` token is included.
Media Files: Place `hero-training.jpg`, `meal-prep.jpg`, and optional coaching videos under `client/public/assets/`.
