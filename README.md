# Voxa — SaaS Marketing Site + Admin CMS

A production-style full-stack project for **Voxa**, a fictional "AI Voice Agents for Modern Businesses" SaaS.
A polished marketing website (React) backed by a REST API (Express) and a CMS (Prisma + PostgreSQL)
so the marketing content is managed entirely from an admin panel.

## Tech stack

| Layer     | Tools |
|-----------|-------|
| Frontend  | React 19, Vite 8, TypeScript, React Router 7, Tailwind CSS v4, React Query, Zustand, Framer Motion, Axios, Lucide |
| Backend   | Node.js, Express 5, TypeScript, Prisma ORM, PostgreSQL, JWT, bcrypt, Zod |
| Infra     | Docker (`docker-compose up -d` for Postgres) |

## Architecture

```
                    ┌─────────────────┐
                    │   React + Vite  │  Marketing UI + React Admin UI
                    └────────┬────────┘
                             │  Axios (via Vite /api proxy)
                             ▼
                    ┌─────────────────┐
                    │    Express.js   │  REST API + JWT/RBAC
                    └────────┬────────┘
                             │  Prisma ORM
                             ▼
                    ┌─────────────────┘
                    │   PostgreSQL
                    └─────────────────
```

## Project structure

```
marketing/
├── backend/                Express + Prisma API
│   ├── prisma/             schema.prisma + seed.ts
│   └── src/
│       ├── config/         env
│       ├── lib/            prisma client, jwt, password
│       ├── middleware/     auth (JWT + RBAC), validation, errors
│       ├── controllers/    auth, blog, contact, generic CMS CRUD, stats
│       ├── validators/     zod schemas
│       └── routes/         public, admin, auth
│
├── frontend/               React marketing site + admin CMS
│   └── src/
│       ├── components/     ui primitives, marketing sections, admin widgets
│       ├── hooks/          React Query hooks (content + admin)
│       ├── lib/            axios instance, query client, helpers
│       ├── store/          Zustand auth store (persisted)
│       ├── admin/          config-driven CMS resource definitions
│       ├── layouts/        marketing + admin shells
│       ├── pages/          all public pages + admin pages
│       └── routes/         router (admin pages code-split)
│
└── docker-compose.yml      PostgreSQL for local dev
```

## Prerequisites

- Node.js 20+ (tested on 24)
- Docker (recommended for PostgreSQL), or a local Postgres instance

## Quick start

### 1. Start PostgreSQL

```bash
docker compose up -d
```

If using your own Postgres instead, create a `voxa` database and update `DATABASE_URL` in `backend/.env`.

### 2. Backend

```bash
cd backend
npm install
npm run prisma:push          # create tables + generate client
npm run db:seed              # seed admin user + demo content
npm run dev                  # http://localhost:5000
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev                  # http://localhost:5173
```

Vite proxies `/api/*` to `http://localhost:5000`, so there are no CORS issues in development.

### Admin credentials (seeded)

```
Email:    admin@voxa.ai
Password: Admin@123
```

Sign in at `http://localhost:5173/admin/login`.

## Environment variables

Backend — copy `backend/.env.example` to `backend/.env` and adjust:

```
DATABASE_URL="postgresql://postgres:postgres@localhost:5444/voxa?schema=public"
JWT_SECRET="a-long-random-string"   # required; must be 32+ chars in production
JWT_EXPIRES_IN="7d"
CLIENT_URL="http://localhost:5173"  # CORS origin (only relevant if not proxying)
PORT=5000
```

Generate a JWT secret with: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`

Frontend — copy `frontend/.env.example` to `frontend/.env` (optional; defaults are fine for dev):

```
VITE_API_URL=/api   # proxied by Vite to http://localhost:5000 in dev
```

`backend/.env` and `frontend/.env` are git-ignored. Only the `.env.example` files are tracked.

## API overview

Public marketing endpoints:

```
GET  /api/blogs              published posts
GET  /api/blogs/:slug        single post
GET  /api/features
GET  /api/pricing
GET  /api/testimonials
GET  /api/faqs
POST /api/contact            contact form
```

Auth:

```
POST /api/auth/register      creates an ADMIN user, returns JWT
POST /api/auth/login         returns JWT + user
GET  /api/auth/me            current user (Bearer token)
```

Admin CMS (all behind `Bearer` JWT, roles `ADMIN` / `EDITOR`):

```
GET    /api/admin/stats                dashboard counters
GET    /api/admin/:resource            list all
GET    /api/admin/:resource/:id        get one
POST   /api/admin/:resource            create
PATCH  /api/admin/:resource/:id        update
DELETE /api/admin/:resource/:id        delete
GET    /api/admin/blogs                includes drafts
GET|PATCH|DELETE /api/admin/messages   contact inbox
```

`:resource` is one of `blogs`, `features`, `pricing`, `testimonials`, `faqs`.
All mutation routes are Zod-validated; invalid input returns `400` with a readable message.

## Scripts

**Backend** — `npm run dev` · `npm run build` · `npm start` · `npm run typecheck` · `npm run prisma:push` · `npm run db:seed`

**Frontend** — `npm run dev` · `npm run build` · `npm run preview` · `npm run lint`