# Aura GG API

NestJS API starter. `GET /api/health` is the initial health endpoint.

Next implementation milestones:
1. PrismaService and database connection.
2. Auth module: registration/invitations, password hashing (Argon2id), access/refresh token rotation.
3. Organization-scoped guards and role-based authorization.
4. Conversations/messages REST endpoints.
5. Socket.IO gateway with per-organization and per-conversation authorization.
6. Audit events and rate limits.

Do not expose internal notes to customers. Enforce organization scope server-side on every query.
