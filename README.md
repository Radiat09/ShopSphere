# ShopSphere

A production-oriented, full-stack e-commerce platform built as a PNPM monorepo.

## Tech stack

- **Frontend** — Next.js (App Router), TypeScript, React
- **Backend** — Node.js, Express, TypeScript
- **Shared** — `@shopsphere/shared` for reusable types, schemas, and constants
- **Tooling** — pnpm workspaces, Turborepo, TypeScript, ESLint, Prettier

## Monorepo structure

```text
shopsphere/
├── apps/
│   ├── web/          # Next.js frontend
│   └── api/          # Express API
├── packages/
│   └── shared/       # Shared code between apps
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
└── README.md
```

## Getting started

Requirements: Node.js 20+ and pnpm 10.

```bash
pnpm install
```

Copy the provided `.env.example` files to `.env` (API) and `.env.local` (web), then fill in
the required values. Real `.env` files are never committed.

## Development commands

Run everything from the repository root:

```bash
pnpm dev          # Start all apps in development mode
pnpm build        # Build all workspaces
pnpm lint         # Lint all workspaces
pnpm typecheck    # Typecheck all workspaces
pnpm format       # Format the repository with Prettier
```

Individual apps can be run from their directory, for example:

```bash
pnpm --filter @shopsphere/web dev
pnpm --filter @shopsphere/api dev
```

## Current phase

Phase 1: monorepo initialization and tooling. The API exposes `GET /api/health`; the web app
contains a minimal home page. Domain features are implemented phase by phase.

## Environment variables

See `.env.example` at the repository root and the examples under `apps/api` and `apps/web`.
Required variables include `DATABASE_URL`, `JWT_SECRET`, OAuth credentials, SSLCommerz sandbox
credentials, Cloudinary credentials, and application URLs. No secrets belong in source code or
in this README.# ShopSphere
