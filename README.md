# Voxa: SaaS Marketing Site and Admin CMS

Voxa is a production-style full-stack project for a fictional AI voice agent company. It includes a polished React marketing website, a REST API built with Express, and a PostgreSQL-backed CMS that lets administrators manage all public marketing content from a private admin panel.

The project is designed to demonstrate clean architecture, typed end-to-end development, config-driven admin screens, and a restrained blue and white visual system.

## Table of contents

- [Tech stack](#tech-stack)
- [Architecture](#architecture)
- [Screenshots](#screenshots)
- [Project structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Quick start](#quick-start)
- [Environment variables](#environment-variables)
- [API overview](#api-overview)
- [Scripts](#scripts)
- [Deployment](#deployment)
- [Free deployment](#free-deployment)
- [AI automation](#ai-automation)
- [Security](#security)
- [Contributing](#contributing)
- [License](#license)

## Tech stack

| Layer | Tools |
|-------|-------|
| Frontend | React 19, Vite 8, TypeScript, React Router 7, Tailwind CSS v4, React Query, Zustand, Framer Motion, Axios, Lucide |
| Backend | Node.js, Express 5, TypeScript, Prisma ORM, PostgreSQL, JWT, bcrypt, Zod |
| Infrastructure | Docker Compose for local PostgreSQL, GitHub Pages, Neon Postgres, and Neon Functions |

## Architecture

```text
React + Vite (marketing UI and admin UI)
  |
  | Axios via Vite /api proxy locally, absolute API URL on Pages
  v
Neon Function voxa (fetch adapter wrapping the Express API)
  |
  | Prisma ORM
  v
Neon PostgreSQL
```

The frontend consumes public content endpoints for marketing pages and protected admin endpoints for CMS operations. Authentication uses a JWT stored in the client, and all mutation routes validate input with Zod. In production the API runs as a Neon Function next to the database, with no separate paid server.

## Screenshots

### Marketing site

![Voxa marketing homepage](docs/screenshots/public-home.png)

The public site uses the blue and white system across the hero, navigation, pricing, and FAQ sections.

### AI assistant

![Voxa assistant with source links](docs/screenshots/assistant-chat.png)

The on-site assistant answers from indexed CMS content and links each answer back to its source page.

### Admin dashboard

![Voxa admin AI status](docs/screenshots/admin-dashboard.png)

The dashboard shows indexed chunks, last sync time, RAG and LLM status, and the selected model.

## Project structure

```text
.
|-- backend/
|   |-- prisma/
|   |   |-- schema.prisma
|   |   `-- seed.ts
|   |-- scripts/
|   |   `-- build-function.js
|   `-- src/
|       |-- function.ts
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
|-- docs/
|   |-- FREE_DEPLOYMENT.md
|   `-- screenshots/
|-- docker-compose.yml
|-- neon.ts
|-- package.json
|-- LICENSE
|-- SECURITY.md
|-- CONTRIBUTING.md
`-- CODE_OF_CONDUCT.md
```

## Prerequisites

- Node.js 20 or newer, tested on Node 24
- Docker, or a local PostgreSQL instance
- npm
- Neon CLI for deployment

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
RAG_ENABLED=true
EMBEDDING_PROVIDER=minilm
RAG_TOP_K=4
RAG_MIN_SCORE=0.22
LLM_PROVIDER=none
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

The deployed Function pins `EMBEDDING_PROVIDER=hash` to keep the archive small. Local development can use `minilm`. Keep the provider stable after indexing, or call `POST /api/admin/reindex` after changing it.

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
POST /api/chat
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

AI automation endpoints require the same admin token:

```text
GET    /api/admin/ai/status
POST   /api/admin/reindex
POST   /api/admin/ai/blog-ideas
GET    /api/admin/ai/blog/:id
POST   /api/admin/ai/blog/:id
PATCH  /api/admin/ai/blog/:id
```

Valid resource names are `blogs`, `features`, `pricing`, `testimonials`, and `faqs`. All mutation routes are Zod-validated and return readable `400` responses for invalid input.

## Scripts

Root:

```text
npm install                             Install Neon config dependencies
npm --prefix backend install            Install API dependencies
npm --prefix backend run build:function Build the Neon Function archive
```

Backend:

```text
npm run dev          Start the API in watch mode
npm run build        Compile TypeScript
npm run build:function Build the Neon Function archive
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

GitHub Pages serves the static React bundle only. The API runs as a Neon Function named `voxa`. Get its invocation URL with `neon functions get voxa`, then build the frontend with `GITHUB_PAGES=1` and that URL plus `/api`:

```bash
GITHUB_PAGES=1 VITE_API_URL=https://your-function-url/api npm run build
```

On Windows PowerShell, set the variables first:

```powershell
$env:GITHUB_PAGES = '1'
$env:VITE_API_URL = 'https://your-function-url/api'
npm run build
```

## Free deployment

The active production stack uses only free services: GitHub Pages for the frontend, a Neon Function for the Express API, and Neon Postgres for data. The root `neon.ts` declares the Function, and `backend/scripts/build-function.js` stages its bundle. See [docs/FREE_DEPLOYMENT.md](docs/FREE_DEPLOYMENT.md) for the database setup, secrets, deploy command, and Pages rebuild.

## AI automation

The site assistant uses deterministic hash embeddings in the deployed Function and optional MiniLM embeddings in local development. Chunks are stored in PostgreSQL. Retrieval combines vector similarity with keyword matching, limits repeated chunks from one source, and applies a minimum relevance score. Chat answers include the last few turns so follow-up questions work naturally. Sources are clickable links back to the relevant marketing page.

CMS edits automatically refresh only the affected index chunks. Blogs, features, pricing plans, and FAQs stay in sync without a manual reindex. The dashboard shows the indexed chunk count, last sync time, RAG status, LLM status, and model, with Reindex kept as a recovery action.

Contact submissions are classified as sales, support, or general, with low, medium, or high urgency and a suggested reply. Blog drafts can generate a meta description, slug options, tags, and a short summary. Generated values remain editable in the admin form and can be saved per post.

All automation works offline using local rules and retrieval excerpts. Set `LLM_API_KEY` and `LLM_PROVIDER` to enable generated answers, contact replies, and blog suggestions. If the LLM call fails, the API falls back to the local rules automatically.

## Security

Security reporting instructions are documented in [SECURITY.md](SECURITY.md). Please do not open public issues for vulnerabilities.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. By participating, you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## License

Released under the MIT License. See [LICENSE](LICENSE).
