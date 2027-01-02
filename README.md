# Estate Hub

Full-stack property management system with property listings and search, live at [estatehub.site](https://estatehub.site).

## Live Demo

🌐 https://estatehub.site

## About

Estate Hub is a live, deployed property management system. The repository is organized into `frontend` and `backend` folders: a React (Vite) frontend that talks to a Node.js / Express REST API, with MySQL as the database.

## Features

- Public pages: Home, About, Properties, Contact, and Developer
- Property listings and property search
- Login and registration with JWT authentication
- Protected admin dashboard with sections for properties, tenants, agents, payments, bookings, profile, and settings
- REST API with route groups for auth, properties, agents, tenants, and payments, plus a health-check endpoint
- Live deployment at https://estatehub.site

## Tech Stack

- **Frontend:** React, Vite, React Router, Axios, Bootstrap
- **Backend:** Node.js, Express, JWT authentication, bcryptjs, Multer
- **Database:** MySQL (via the `mysql2` driver)
- **Language:** JavaScript

## API Overview

The Express API (`backend/src/server.js`) mounts these route groups:

| Route | Purpose |
| --- | --- |
| `GET /api/health` | Health check — returns API status and timestamp |
| `/api/auth` | Authentication (login / register) |
| `/api/properties` | Property listings |
| `/api/agents` | Agents |
| `/api/tenants` | Tenants |
| `/api/payments` | Payments |

Uploaded files are served from `/uploads`.

## Project Structure

```text
Estatehub-mern/
├── frontend/   # React + Vite app
└── backend/    # Node.js + Express API (src/server.js)
```

## How to Run Locally

1. Clone this repository.
2. Backend:
   - Copy `backend/.env.example` to `backend/.env` and fill in your own database values (`DB_HOST`, `DB_USER`, `DB_PASS`, `DB_NAME`) and a `JWT_SECRET`. Never commit your real `.env`.
   - Run `npm install` inside the `backend` folder.
   - Run `npm run dev` inside the `backend` folder (starts the API with nodemon; the example env uses port 5000).
3. Frontend:
   - Copy `frontend/.env.example` to `frontend/.env` (`VITE_API_URL` points to the backend API, e.g. `http://localhost:5000/api`).
   - Run `npm install` inside the `frontend` folder.
   - Run `npm run dev` inside the `frontend` folder, then open the local URL Vite prints.
   - To make a production build, run `npm run build` inside the `frontend` folder.

## Author

**Sumaira Ghazal**

- GitHub: https://github.com/sumaira0320
- LinkedIn: https://www.linkedin.com/in/sumaira-ghazal-b05b15407
