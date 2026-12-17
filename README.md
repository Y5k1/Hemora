# Hemora (BloodDonationApp)

A verified, location-aware blood donation and emergency response network that matches blood group and location, coordinates nearby eligible donors, tracks blood bank stock and donation eligibility, and manages request fulfillment lifecycles.

> **Current Stage:** Phase 1 — Project Initialization and Backend/Database Foundation

## Project Structure

```text
Hemora/
├── client/                 # React + Vite + Tailwind CSS frontend
│   ├── src/
│   │   ├── components/     # Layout, Navbar, Footer
│   │   ├── pages/          # Home, Login, Register, Dashboard
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
├── server/                 # Node.js + Express + Mongoose backend
│   ├── config/             # Database connection & shared constants
│   ├── controllers/        # Route controllers (health check)
│   ├── middleware/         # Centralized error & 404 handlers
│   ├── models/             # Mongoose models (User, Donor, Request, BloodBank, Alert)
│   ├── routes/             # Express route definitions
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── README.md
```

## Prerequisites

- Node.js (v18+ recommended)
- npm
- A MongoDB Atlas cluster connection string

## Installation & Setup

### 1. Backend (`server/`)

```bash
cd server
npm install
```

Create a `.env` file inside `server/` based on `server/.env.example`:

```bash
cp .env.example .env
```

Update `MONGO_URI` in `server/.env` with your MongoDB Atlas connection string:

```env
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database-name>?retryWrites=true&w=majority
```

### 2. Frontend (`client/`)

```bash
cd client
npm install
```

## Running the Applications

The frontend and backend are independently runnable in separate terminals.

### Run Backend API

```bash
cd server
npm run dev
```

For production mode:

```bash
cd server
npm start
```

Health-check endpoint: `GET http://localhost:5000/api/health`

### Run Frontend Client

```bash
cd client
npm run dev
```

Open `http://localhost:5173` in your browser.

To build the frontend for production:

```bash
cd client
npm run build
```
