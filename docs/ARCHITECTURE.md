# Architecture & Security Overview

## Architecture
- **Shared Contract Layer (`packages/*`):** Single source of truth for `#363C7A` design tokens, `thehindguru.com` brand content, TypeScript types, Zod validation schemas, and HTTP API client shared across Next.js (`apps/web`), Expo React Native (`apps/mobile`), and Express (`apps/api`).
- **Backend (`apps/api`):**
  - Stateless JWT Access Tokens + Rotating Refresh Tokens (`jti` revocation map).
  - Password hashing via Node `crypto.scryptSync` with 16-byte random salt and `crypto.timingSafeEqual`.
  - Authoritative server-side exam timer & scoring (`POST /api/v1/tests/:testId/attempts` and `/submit`).
  - Double-booking prevention on `POST /api/v1/quick-meet/bookings` (HTTP `409 Conflict` + Prisma `@@unique([facultyId, slotDate, slotTime])`).
  - Server-side lesson gating for non-enrolled students (`LOCKED_ENROLLMENT_REQUIRED`).

## Database Backup & Monitoring Plan
- **PostgreSQL Backups:** Schedule daily `pg_dump` snapshots encrypted at rest with 30-day retention and point-in-time recovery (WAL archiving).
- **Health Monitoring:** Poll `GET /api/v1/health` every 60 seconds; track 4xx/5xx error spikes and rate-limit hits via structured logs.
