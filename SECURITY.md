# Security Policy

## Supported Versions

| Version | Supported |
|---------|-----------|
| `main`  | Yes       |
| Older commits | No |

Security fixes are applied to the `main` branch first.

## Reporting a Vulnerability

Use GitHub private vulnerability reporting for this repository. If private reporting is unavailable, contact the maintainers through GitHub and request a private channel.

Please include:

- A clear description of the issue
- affected component or endpoint
- steps to reproduce
- potential impact
- any suggested remediation, if available

Do not open a public issue for a suspected vulnerability. Do not include real credentials, tokens, or customer data in a report.

## Response Process

1. We acknowledge reports within 3 business days.
2. We investigate and confirm impact within 7 business days.
3. We prepare a fix and coordinate disclosure with the reporter.
4. We publish the fix and update this document when appropriate.

## Scope

In scope:

- backend API and authentication flow
- admin authorization and CMS mutations
- frontend dependency and build configuration
- secrets handling and repository configuration

Out of scope:

- third-party services outside this repository
- issues requiring physical or social engineering access
- reports without a reproducible technical finding

## Safe Development

Never commit `.env` files, API keys, database credentials, or JWT secrets. Use the provided `.env.example` files as templates and rotate any credential that may have been exposed.
