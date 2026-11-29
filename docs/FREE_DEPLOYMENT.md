# Free deployment guide

This project uses only free services in production:

- GitHub Pages serves the React frontend.
- A Neon Function named `voxa` serves the Express API.
- Neon Postgres stores CMS content, admin users, contact messages, and RAG chunks.

No paid plan or credit card is required. There is no Render or Railway service.

## 1. Prerequisites

- Node.js 20 or newer locally. The deployed Function uses the `nodejs24` runtime.
- The Neon CLI, authenticated and pointed at the free `voxa-marketing-cms` project.
- Installed dependencies in the repository root and in `backend`:

```bash
npm install
npm --prefix backend install
```

If you are working with a fresh Neon project, create and select it first:

```bash
neon projects create --name voxa-marketing-cms --region-id aws-us-east-2 --set-context
```

## 2. Neon database

Neon injects `DATABASE_URL` and `DATABASE_URL_UNPOOLED` into the Function at runtime. The app uses the pooled `DATABASE_URL`, so do not declare it in `neon.ts`.

For a fresh database, apply the schema and seed the demo content with the pooled connection string in your local shell:

```bash
neon connection-string --pooled
```

```powershell
$env:DATABASE_URL = '<pooled connection string>'
npm --prefix backend run prisma:push
npm --prefix backend run db:seed
```

On macOS or Linux:

```bash
DATABASE_URL='<pooled connection string>' npm --prefix backend run prisma:push
DATABASE_URL='<pooled connection string>' npm --prefix backend run db:seed
```

The seed script is idempotent. If the database already contains the admin user and demo content, skip this step.

## 3. Build the Function bundle

The root `neon.ts` declares a Function with slug `voxa` and source `./backend/dist/function`. That directory is generated, so build it before every deployment:

```bash
npm --prefix backend run build:function
```

The build script:

1. Regenerates the Prisma client with the Linux arm64 engine target.
2. Bundles `backend/src/function.ts` into `backend/dist/function/index.mjs` with esbuild.
3. Copies the Linux Prisma query engine and `schema.prisma` beside the bundle.
4. Excludes ONNX packages because production uses compact hash embeddings.

The resulting archive is about 7.5 MB compressed, within the Neon Function limits.

Production uses `EMBEDDING_PROVIDER=hash`. Local development may use MiniLM, but do not switch providers after indexing without calling `POST /api/admin/reindex`, because hash and MiniLM vectors are not compatible.

## 4. Supply deployment secrets

`neon.ts` reads the required secrets from the environment when it is evaluated. Create a local file named `.env.production` in the repository root with LF line endings and UTF-8 encoding without a BOM:

```text
JWT_SECRET=replace-with-a-random-string-of-at-least-32-characters
SEED_ADMIN_PASSWORD=replace-with-a-strong-admin-password
```

This file is ignored by git. Never commit it.

`CLIENT_URL`, `NODE_ENV`, RAG settings, `EMBEDDING_PROVIDER`, and the frontend origin are declared directly in `neon.ts`. The allowed origin is `https://syed-muhammad-ali-raza.github.io`, with no trailing slash and no `/voxa-marketing-cms` path.

Preview the changes before applying them:

```bash
neon config plan --env .env.production
```

The plan should show the `voxa` Function. Deploy it with:

```bash
neon deploy --env .env.production
```

If Neon reports branch setting drift on a later deploy, rerun with `--update-existing`.

## 5. Get the invocation URL

```bash
neon functions get voxa
```

Copy the function invocation URL from the command output. It is unique to the Neon branch and looks like a Neon-hosted HTTPS URL ending in the Function slug.

Quick API check:

```bash
curl "<FUNCTION_URL>/api/faqs"
```

Requests with an unexpected `Origin` header receive `403 Forbidden`. This protects the API from use by other browser origins.

## 6. Point GitHub Pages at the Function

In the `frontend` directory, rebuild with the Function URL plus `/api`:

```powershell
$env:GITHUB_PAGES = '1'
$env:VITE_API_URL = '<FUNCTION_URL>/api'
npm run build
```

On macOS or Linux:

```bash
GITHUB_PAGES=1 VITE_API_URL=<FUNCTION_URL>/api npm run build
```

Publish only the static contents of `frontend/dist` to the `gh-pages` branch: `index.html`, `404.html`, `favicon.svg`, `icons.svg`, and `assets`. Keep the Pages basename in `frontend/src/routes/index.tsx` unchanged so the live site remains at:

https://syed-muhammad-ali-raza.github.io/voxa-marketing-cms/

## 7. Optional LLM provider

The default configuration uses offline retrieval and local rules, so no LLM key is required. To enable generated chat answers, contact replies, and blog suggestions, add these values to `.env.production` and redeploy:

```text
LLM_PROVIDER=openrouter
LLM_API_KEY=sk-or-v1-your-valid-key
LLM_MODEL=openrouter/free
```

`openai` and `custom` providers are also supported. A `custom` provider requires `LLM_BASE_URL`. If the key is missing, invalid, or expired, the API automatically falls back to retrieval excerpts and local rules.

The admin AI status card reports which credentials are configured. It does not verify that a saved key is still live.

## 8. Verify production

After the Pages deploy, check these flows:

- The homepage, features, pricing, and FAQ pages load content from the Function.
- The chat assistant returns an answer with source links to the correct pages.
- A contact form submission appears in the admin messages list with intent, urgency, and a suggested reply.
- Admin login works with the seeded credentials.
- The dashboard shows chunks, last sync, RAG status, LLM status, and the selected model.
- Editing a FAQ or blog post updates the chunk count immediately.

## Free tier notes

- Neon compute scales to zero when idle. The first request after inactivity can take longer.
- The Function starts in-process and reuses its Express app while the instance is warm.
- Hash embeddings are deterministic and need no model download at cold start.
- The seed script is idempotent, so redeploys do not duplicate rows.
- This project uses `prisma db push` because it has no migration history. For long-term changes, add Prisma migrations and apply them before deploying.
