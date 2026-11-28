# Railway deployment

This guide deploys the Express API and PostgreSQL database to Railway, then points the GitHub Pages build at the public API URL. Nothing in this guide changes the live site until you rebuild Pages.

## 1. Create the services

1. Create a Railway project and connect this repository.
2. Add a PostgreSQL database service to the project.
3. Add a Node service from the same repository.
4. Open the Node service settings and set its root directory to `backend`.
5. Link the PostgreSQL database to the Node service so Railway injects `DATABASE_URL`.

Railway detects `backend/railway.json`. The build command installs dev dependencies, generates the Prisma client, and compiles TypeScript. The start command applies the schema, seeds the initial content, and starts the API.

## 2. Set environment variables

Set these variables on the Node service:

```text
NODE_ENV=production
DATABASE_URL=postgresql://user:password@host:5432/railway?schema=public
JWT_SECRET=a-long-random-string-of-at-least-32-characters
JWT_EXPIRES_IN=7d
CLIENT_URL=https://syed-muhammad-ali-raza.github.io
SEED_ADMIN_EMAIL=admin@voxa.ai
SEED_ADMIN_PASSWORD=choose-a-strong-password
RAG_ENABLED=true
RAG_TOP_K=4
RAG_MIN_SCORE=0.22
LLM_PROVIDER=none
LLM_API_KEY=
```

Notes:

- `DATABASE_URL` is usually injected automatically when the database is linked. Append `?schema=public` if it is missing.
- `PORT` is injected by Railway. Do not set it manually.
- `CLIENT_URL` must be the site origin only. Do not add a trailing slash or the `/voxa-marketing-cms` path.
- Generate a strong `JWT_SECRET` with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`.
- Change `SEED_ADMIN_PASSWORD` before the first deploy. The seed script is idempotent, so later deploys will not duplicate rows.

To enable generated answers, contact replies, and blog suggestions:

```text
LLM_PROVIDER=openrouter
LLM_API_KEY=sk-or-v1-your-valid-key
LLM_MODEL=openrouter/free
```

OpenAI and custom OpenAI-compatible endpoints also work. Set `LLM_PROVIDER=openai` or `LLM_PROVIDER=custom`, and set `LLM_BASE_URL` for custom endpoints. If no valid key is present, the API falls back to local rules and retrieval excerpts.

## 3. Deploy and check the API

Deploy the Node service and watch the logs. A healthy start ends with messages similar to:

```text
Seed complete.
Voxa API running on http://localhost:PORT (production)
```

Quick public check:

```bash
curl https://YOUR-SERVICE.up.railway.app/api/faqs
```

Sign in at the admin dashboard and confirm the AI status card shows RAG enabled, indexed chunks, and a last sync time.

The MiniLM embedding model downloads on first use into `backend/cache/hf`. Railway uses an ephemeral filesystem, so this can repeat after a cold start. It works without extra setup, but adds startup time. A persistent volume can be mounted at that path if faster cold starts are needed.

## 4. Point Pages at the API

Copy the Railway service domain and append `/api`. In the frontend directory, rebuild with that value:

```powershell
$env:GITHUB_PAGES = '1'
$env:VITE_API_URL = 'https://YOUR-SERVICE.up.railway.app/api'
npm run build
```

On macOS or Linux:

```bash
GITHUB_PAGES=1 VITE_API_URL=https://YOUR-SERVICE.up.railway.app/api npm run build
```

Publish the contents of `frontend/dist` to the `gh-pages` branch. Keep only the static bundle files there: `index.html`, `404.html`, `favicon.svg`, `icons.svg`, and `assets`.

## 5. Verify production

Check these flows after the Pages deploy:

- The homepage, features, pricing, and FAQ pages load content from the API.
- The chat assistant answers and source links open the correct pages.
- A contact form submission appears in the admin messages list with intent, urgency, and a suggested reply.
- Admin login works with the seeded credentials.
- The dashboard shows chunks, last sync, RAG status, LLM status, and the model selector.
- Editing a FAQ or blog post updates the chunk count immediately.

## Schema changes

This project currently uses `prisma db push` because it has no migration history. For long-term production use, add Prisma migrations and change the start command to:

```text
npm run prisma:generate && npx prisma migrate deploy && npm start
```
