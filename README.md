# Cadence — Job Search Tracker (MERN)

**Live Demo:** [https://cadence-keta8.vercel.app](https://cadence-keta8.vercel.app) · **GitHub:** [https://github.com/ketaki-blip/cadence](https://github.com/ketaki-blip/cadence)

Cadence is a calm, full-stack web app for tracking your job search in one place: where you applied, what stage each role is in, which follow-ups are overdue, and what is coming up next.

## Screenshots

| Sign in | Dashboard |
|---|---|
| ![Sign in](docs/screenshots/01-login.png) | ![Dashboard](docs/screenshots/03-dashboard.png) |

| Applications — List view | Applications — Board view |
|---|---|
| ![Applications list](docs/screenshots/04-applications.png) | ![Applications board](docs/screenshots/05-board.png) |

| Add application | Sign up | Mobile |
|---|---|---|
| ![Add form](docs/screenshots/06-add-form.png) | ![Register](docs/screenshots/02-register.png) | ![Mobile](docs/screenshots/08-mobile.png) |

## Features

| Area | What it does |
|---|---|
| **Accounts** | Register and sign in with email and password. Passwords are hashed with bcrypt, sessions use JWT, and auth routes are rate-limited. |
| **Applications CRUD** | Add, edit, view, and delete applications with company, role, status, location, job URL, salary, applied date, follow-up date, and notes. |
| **List & Board views** | Switch between a clean table view and a 5-column pipeline board (`Wishlist → Applied → Interview → Offer → Rejected`). Change status directly from either view. |
| **Search, filter & sort** | Search by company, role, or location; filter with status pill tabs; sort by newest, oldest, company, or follow-up date. Filters stay in the URL so they survive refreshes. |
| **Dashboard & reminders** | Total tracked, in progress, offers, response rate, segmented pipeline breakdown, **overdue follow-up alerts**, and follow-ups due this week. |
| **Safe CSV export** | Download all or filtered applications as `applications.csv`. Values are escaped and spreadsheet formulas (including tab/CR/LF prefixes) are neutralized. |
| **Security & validation** | Per-user data isolation (`404` on other users' IDs), HTTP/HTTPS-only job URLs (blocks `javascript:` / `data:` URLs), `followUpDate >= appliedDate` checks on create and partial `PATCH`, and Zod validation throughout. |
| **Automated tests** | 48 passing integration tests using `node:test`, `supertest`, and `mongodb-memory-server`. |

## Tech stack

- **Frontend:** React 19, React Router 7, Vite, custom CSS design system (`Plus Jakarta Sans` + `JetBrains Mono`)
- **Backend:** Node.js, Express 5, Mongoose 9, Zod
- **Database:** MongoDB
- **Security:** JWT (`jsonwebtoken`), `bcryptjs`, `helmet`, `cors`, `express-rate-limit`
- **Testing:** `node:test`, `supertest`, `mongodb-memory-server`
- **Deployment:** Frontend hosted on Vercel (`https://cadence-keta8.vercel.app`)

## Project structure

```text
cadence/
├── client/                  # React + Vite frontend
│   └── src/
│       ├── api/client.js    # Fetch wrapper + filtered CSV download
│       ├── components/      # Layout, AuthShowcase, CompanyAvatar, Icons, FormField
│       ├── context/         # AuthContext (JWT in localStorage)
│       ├── pages/           # Login, Register, Dashboard, Applications, New/Edit
│       └── utils/           # Statuses & UTC date helpers
├── server/                  # Express 5 + Mongoose REST API
│   ├── src/
│   │   ├── controllers/     # Auth & applications logic
│   │   ├── middleware/      # JWT auth, Zod validation, error handler
│   │   ├── models/          # User & Application schemas
│   │   ├── routes/          # /api/auth & /api/applications
│   │   └── validators/      # Zod request & query schemas
│   ├── tests/               # 48 passing API tests
│   └── scripts/             # Demo seed & in-memory MongoDB helper
└── docs/screenshots/        # Current Cadence UI screenshots
```

## API endpoints

All `/api/applications` routes require `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Create an account → `{ user, token }` |
| `POST` | `/api/auth/login` | Sign in → `{ user, token }` |
| `GET` | `/api/auth/me` | Current signed-in user |
| `GET` | `/api/applications?status=&search=&sort=&page=&limit=` | Paginated list |
| `POST` | `/api/applications` | Create application |
| `GET` | `/api/applications/:id` | Get single application |
| `PATCH` | `/api/applications/:id` | Partial update (checks date order on merged doc) |
| `DELETE` | `/api/applications/:id` | Delete application (`204`) |
| `GET` | `/api/applications/stats` | Status counts + upcoming & overdue follow-ups |
| `GET` | `/api/applications/export?status=&search=` | Download CSV (all or filtered) |

## Run locally

```bash
git clone https://github.com/ketaki-blip/cadence.git
cd cadence

# 1. Start backend (with in-memory DB or your MongoDB URI)
cd server
npm install
cp .env.example .env      # set MONGO_URI and JWT_SECRET
npm run dev

# 2. Start frontend
cd ../client
npm install
npm run dev
```

Run backend tests:
```bash
cd server
npm test
```

> **Note:** The Vercel live URL hosts the frontend. To enable live login and saving on the deployed site, deploy `server/` (e.g. Render + MongoDB Atlas) and set `VITE_API_URL` in the Vercel project settings.
