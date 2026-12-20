# Aura GG — CRM Open Source MVP

Starter monorepo for an original customer-support CRM with customer and operator access.

## MVP scope
- Customer and operator/admin role model
- Customer-facing conversation creation
- Operator inbox and conversation assignment (API foundation)
- Real-time messaging foundation with Socket.IO (planned integration point)
- PostgreSQL data model through Prisma
- Docker Compose for local PostgreSQL

This repository is a development starter, not a production-ready service. Before production, complete password hashing, refresh-token rotation, rate limiting, audit logging, tenant isolation tests, backups, monitoring, and security review.

## Stack
- `apps/web`: React + TypeScript + Vite
- `apps/api`: NestJS + Prisma + PostgreSQL
- `infra`: local infrastructure

## Quick start
1. Install Node.js 20+ and Docker Desktop.
2. Copy `.env.example` to `.env`.
3. Run `docker compose up -d`.
4. Install dependencies with `npm install` from the repository root.
5. Run Prisma generation/migrations from `apps/api` after installing its dependencies.
6. Start apps with `npm run dev`.

The API and web app are scaffolded separately. See `apps/api/README.md` and `apps/web/README.md`.

## Roles
- `CUSTOMER`: can create and view only their own conversations and messages.
- `AGENT`: can view assigned/available inbox conversations and reply.
- `ADMIN`: can manage agents, assignments, settings, and reporting.

## Multi-tenancy
The schema includes `organizationId` on tenant-owned records. Every API query must scope records by the authenticated user's organization. Never trust an organization ID supplied by the browser.

## Open-source and branding
Aura GG is an independent project. Do not copy Chateamos.io source code, proprietary assets, branding, or protected UI. Use public product behavior only as high-level inspiration. Choose a license after confirming ownership of all contributed code and assets; a permissive MIT license is included as a starting point.
