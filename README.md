# EduManager — School Management System 🎓

EduManager is a robust, production-ready, and offline-capable school management platform designed specifically for use in environments with intermittent internet connectivity (e.g., Ghana). It provides a unified dashboard for managing students, academics, finances, and communications.

## 🚀 Key Features

*   **Progressive Web App (PWA) & Offline Mode**: Implemented with Vite PWA and Workbox, allowing the app to cache assets and API responses. Teachers and administrators can seamlessly access previously loaded grades and dashboards even when the internet connection drops.
*   **Role-Based Access Control (RBAC)**: Secure access tailored for Administrators, Teachers, Accountants, and Parents.
*   **Comprehensive Student & Academic Management**: Manage enrollment, daily attendance, subjects, assessments, and gradebooks.
*   **Dynamic Document Generation**: Generate and download A4 Report Cards and A5 Payment Receipts on the fly using `@react-pdf/renderer`.
*   **Financial Tracking**: Manage fee structures, track incoming mobile money/cash payments, and monitor expenses.
*   **Fortified Security**: Protected against DDoS and brute-force attacks via aggressive API rate-limiting (`express-rate-limit`) and secure HTTP headers (`helmet`).

## 🛠 Tech Stack

**Frontend (Client)**
*   React 19 + TypeScript
*   Vite (with PWA capabilities)
*   TailwindCSS + Lucide Icons for styling
*   React Router DOM for navigation
*   Zustand for global state management

**Backend (Server)**
*   Node.js + Express.js
*   TypeScript
*   Prisma ORM
*   PostgreSQL Database
*   JWT Authentication + Bcrypt
*   Security: Helmet, CORS, Express-Rate-Limit

## 📁 Project Structure

This is a monorepo containing both the frontend and backend applications:

```
school-management-system/
├── client/                 # React Frontend (Vite)
│   ├── public/             # PWA Icons and static assets
│   └── src/
│       ├── components/     # Reusable UI, Layout, PDF templates, and Offline Indicators
│       ├── pages/          # Feature modules (Students, Finance, Academics, etc.)
│       ├── services/       # API integration (Axios)
│       └── store/          # Zustand stores
└── server/                 # Express Backend (Node.js)
    ├── prisma/             # Database schema and seed scripts
    └── src/
        ├── controllers/    # Request handlers
        ├── middleware/     # Auth, Error handling, and Rate limiting
        ├── routes/         # Express router definitions
        └── services/       # Core business logic
```

## 💻 Running Locally

### Prerequisites
*   Node.js (v18 or higher)
*   PostgreSQL running locally or via Docker

### Backend Setup
1. Navigate to the server directory: `cd server`
2. Install dependencies: `npm install`
3. Copy the environment variables: `cp .env.example .env` (Make sure to set your `DATABASE_URL`)
4. Run database migrations: `npx prisma migrate dev`
5. (Optional) Seed the database with sample data: `npx prisma db seed`
6. Start the development server: `npm run dev`

### Frontend Setup
1. Navigate to the client directory: `cd client`
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Access the application at `http://localhost:5173`

## 🔒 Security Best Practices
*   The project includes a root `.gitignore` to prevent accidental commits of `.env` files.
*   Global rate-limiting is set to 1000 requests / 15 minutes.
*   Authentication endpoints (`/login`, `/register`) have stricter rate-limiting of 10 requests / 1 hour per IP.

## 📱 Offline Capabilities (Ghana Deployment)
Due to potential connectivity issues, the platform is configured as a PWA. The Service Worker uses a `NetworkFirst` strategy for all `/api/*` endpoints. This ensures that when the device goes offline, the app instantly falls back to the most recently cached data stored in IndexedDB. An `OfflineIndicator` will automatically appear at the top of the UI to notify the user.

---
*Built with ❤️ for better education management.*
