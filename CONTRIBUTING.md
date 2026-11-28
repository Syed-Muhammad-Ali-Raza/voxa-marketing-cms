# Contributing

Thank you for your interest in improving Voxa. This document explains how to set up the project, make changes, and submit a pull request.

## Getting Started

1. Fork the repository and clone your fork.
2. Follow the Quick start section in [README.md](README.md).
3. Confirm that the API and frontend both start locally.
4. Create a topic branch for your work.

## Development Workflow

1. Keep changes focused on a single concern.
2. Preserve existing routes, data contracts, and API behavior unless the change explicitly requires otherwise.
3. Use Lucide React for icons and the existing blue and white design tokens for visual work.
4. Keep React logic separate from presentation changes where practical.
5. Add or update documentation when behavior or setup changes.

## Code Standards

- Write TypeScript with explicit types where inference is unclear.
- Keep components small and reuse the shared UI primitives.
- Follow the existing naming and folder conventions.
- Avoid unnecessary dependencies.
- Do not commit generated `dist`, `node_modules`, or `.env` files.

## Commit Messages

Use short, imperative commit messages.

Examples:

```text
Add contact form validation
Fix admin sidebar active state
Update README setup steps
```

## Before Opening a Pull Request

Run these commands from the `frontend` directory:

```bash
npm run build
npm run lint
```

Run these commands from the `backend` directory:

```bash
npm run typecheck
npm run build
```

Also verify the main flows manually:

- marketing home page
- public blog and FAQ pages
- admin login and dashboard
- CMS create, update, and delete screens

## Pull Requests

Include a concise summary, the motivation for the change, and screenshots for visual updates. Link any related issue and call out breaking changes explicitly.

By participating, you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md). Report security issues through [SECURITY.md](SECURITY.md), not public issues.
