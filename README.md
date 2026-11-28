# Voxa: SaaS Marketing Site and Admin CMS

Voxa is a production-style full-stack project for a fictional AI voice agent company. It includes a polished React marketing website, a REST API built with Express, and a PostgreSQL-backed CMS that lets administrators manage all public marketing content from a private admin panel.

The project is designed to demonstrate clean architecture, typed end-to-end development, config-driven admin screens, and a restrained blue and white visual system.

## Table of contents

- [Tech stack](#tech-stack)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Quick start](#quick-start)
- [Environment variables](#environment-variables)
- [API overview](#api-overview)
- [Scripts](#scripts)
- [Deployment](#deployment)
- [Security](#security)
- [Contributing](#contributing)
- [License](#license)

## Tech stack

| Layer | Tools |
|-------|-------|
| Frontend | React 19, Vite 8, TypeScript, React Router 7, Tailwind CSS v4, React Query, Zustand, Framer Motion, Axios, Lucide |
| Backend | Node.js, Express 5, TypeScript, Prisma ORM, PostgreSQL, JWT, bcrypt, Zod |
| Infrastructure | Docker Compose for local PostgreSQL |

## Architecture

```text
React + Vite (marketing UI and admin UI)
  |
  | Axios via Vite /api proxy
  v
Express.js (REST API with JWT/RBAC)
  |
  | Prisma ORM
  v
PostgreSQL
```

The frontend consumes public content endpoints for marketing pages and protected admin endpoints for CMS operations. Authentication uses a JWT stored in the client, and all mutation routes validate input with Zod.

## Project structure

```text
.
|-- backend/
|   |-- prisma/
|   |   |-- schema.prisma
|   |   `-- seed.ts
|   `-- src/
|       |-- config/
|       |-- lib/
|       |-- middleware/
|       |-- controllers/
|       |-- validators/
|       `-- routes/
|
|-- frontend/
|   `-- src/
|       |-- components/
|       |-- hooks/
|       |-- lib/
|       |-- store/
|       |-- admin/
|       |-- layouts/
|       |-- pages/
|       `-- routes/
|
|-- docker-compose.yml
|-- LICENSE
|-- SECURITY.md
|-- CONTRIBUTING.md
`-- CODE_OF_CONDUCT.md
```

## Prerequisites

- Node.js 20 or newer, tested on Node 24
- Docker, or a local PostgreSQL instance
- npm

## Quick start

### 1. Start PostgreSQL

```bash
docker compose up -d
```

If you use your own PostgreSQL instance, create a `voxa` database and update `DATABASE_URL` in `backend/.env`.

### 2. Backend

```bash
cd backend
npm install
npm run prisma:push
npm run db:seed
npm run dev
```

The API listens on `http://localhost:5000`.

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

The site listens on `http://localhost:5173`. Vite proxies `/api/*` to `http://localhost:5000`, so there are no CORS issues in development.

Sign in at `http://localhost:5173/admin/login` with the seeded admin credentials from `backend/.env`.

## Environment variables

Backend: copy `backend/.env.example` to `backend/.env` and adjust the following values.

```text
DATABASE_URL="postgresql://postgres:postgres@localhost:5444/voxa?schema=public"
JWT_SECRET="a-long-random-string"
JWT_EXPIRES_IN="7d"
CLIENT_URL="http://localhost:5173"
PORT=5000
```

`JWT_SECRET` is required and should be at least 32 characters in production. Generate one with:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Frontend: copy `frontend/.env.example` to `frontend/.env` if needed. The default value works for local development.

```text
VITE_API_URL=/api
```

Both `.env` files are git-ignored. Only the `.env.example` files are tracked.

## API overview

Public marketing endpoints:

```text
GET  /api/blogs
GET  /api/blogs/:slug
GET  /api/features
GET  /api/pricing
GET  /api/testimonials
GET  /api/faqs
POST /api/contact
```

Authentication:

```text
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
```

Admin CMS endpoints require a Bearer token and the `ADMIN` or `EDITOR` role:

```text
GET    /api/admin/stats
GET    /api/admin/:resource
GET    /api/admin/:resource/:id
POST   /api/admin/:resource
PATCH  /api/admin/:resource/:id
DELETE /api/admin/:resource/:id
GET    /api/admin/blogs
GET|PATCH|DELETE /api/admin/messages
```

Valid resource names are `blogs`, `features`, `pricing`, `testimonials`, and `faqs`. All mutation routes are Zod-validated and return readable `400` responses for invalid input.

## Scripts

Backend:

```text
npm run dev          Start the API in watch mode
npm run build        Compile TypeScript
npm start            Run the compiled API
npm run typecheck    Type-check without building
npm run prisma:push  Apply the Prisma schema
npm run db:seed      Seed the admin user and demo content
```

Frontend:

```text
npm run dev       Start Vite
npm run build     Type-check and build for production
npm run preview   Preview the production build
npm run lint      Run Oxlint
```

## Deployment

The frontend is published to GitHub Pages at:

https://syed-muhammad-ali-raza.github.io/voxa-marketing-cms/

GitHub Pages serves the static React bundle only. For dynamic content, admin data, and chat answers to work in production, build the frontend with `GITHUB_PAGES=1` and a reachable backend URL:

```bash
GITHUB_PAGES=1 VITE_API_URL=https://your-api.example.com npm run build
```

On Windows PowerShell, set the variables first:

```powershell
$env:GITHUB_PAGES = '1'
$env:VITE_API_URL = 'https://your-api.example.com'
npm run build
```

## Security

Security reporting instructions are documented in [SECURITY.md](SECURITY.md). Please do not open public issues for vulnerabilities.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. By participating, you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## License

Released under the MIT License. See [LICENSE](LICENSE).
