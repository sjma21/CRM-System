# CRM Mini System Backend

Production-quality CRM backend for startups and growing sales teams. It supports lead lifecycle management, contacts and company records, pipeline deals, activities, reminders, role-based dashboards, and auditable system operations.

## Tech Stack

- Node.js + Express + TypeScript
- PostgreSQL + Prisma ORM
- JWT authentication + role-based authorization
- Redis + BullMQ for follow-up reminders
- Swagger OpenAPI docs at `/api-docs`
- Docker + Docker Compose

## CRM Workflow

1. Admin creates users and controls pipeline/stage settings.
2. Leads are captured, scored, and assigned to sales reps.
3. Reps track outreach through activities and create deals.
4. Deals move through pipeline stages until won/lost.
5. Reminders keep follow-ups on schedule and flag overdue work.
6. Managers monitor team performance and conversion metrics.
7. Admin monitors system usage and full audit history.

## Folder Structure

```txt
src/
  controllers/
  routes/
  middleware/
  services/
    auth/
    leads/
    deals/
    reminders/
    reports/
    audit/
  validators/
  prisma/
  workers/
  utils/
  docs/
  app.ts
  server.ts
```

## Environment Variables

Copy `.env.example` to `.env`:

- `DATABASE_URL`
- `JWT_SECRET`
- `REDIS_URL`
- `PORT`
- `CLIENT_URL`

## Setup

### Local

1. `npm install`
2. `cp .env.example .env`
3. `npx prisma generate`
4. `npx prisma migrate dev --name init`
5. `npm run prisma:seed`
6. `npm run dev`

Run reminder worker in another terminal:

- `npm run worker`

### Docker

1. `docker compose up --build`
2. Run migrations in api container:
   - `docker compose exec api npx prisma migrate deploy`
   - `docker compose exec api npm run prisma:seed`

## API Docs

- Swagger UI: `http://localhost:4000/api-docs`
- Health: `http://localhost:4000/health`

## Role Permissions

- **Admin**: full system access, user control, stage configuration, audit logs.
- **Sales Manager**: team visibility, reassignment, manager dashboards.
- **Sales Rep**: own/assigned records, activities, reminders, deal updates.

## Sample Sales Pipeline Flow

1. `POST /api/auth/login`
2. `POST /api/leads`
3. `PATCH /api/leads/:id/assign`
4. `POST /api/contacts`
5. `POST /api/deals`
6. `PATCH /api/deals/:id/stage`
7. `POST /api/activities`
8. `POST /api/reminders`
9. `GET /api/manager/dashboard`

## Assumptions

- Team name is the manager-rep scope boundary.
- Pipeline stages are globally configured by admins.
- Reminder notifications are represented by queue processing state transitions.
- Authentication is token-based without refresh token rotation.
- Email/WhatsApp dispatch integrations are out of scope, but event points exist via activity/reminder workflows.
