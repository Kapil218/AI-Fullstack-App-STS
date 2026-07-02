# STS Backend API

Express + Prisma + PostgreSQL API for the Support Ticket System.

## Prerequisites

- Node.js 20+
- Docker (PostgreSQL)

## Setup

```bash
cp .env.example .env
npm install
docker compose -f ../docker-compose.yml up -d postgres
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

API: http://localhost:5000  
Swagger: http://localhost:5000/api-docs

## Seed users

| Email | Role | Password |
|-------|------|----------|
| admin@sts.local | ADMIN | Password123! |
| agent@sts.local | AGENT | Password123! |
| user@sts.local | USER | Password123! |

## Scripts

```bash
npm run dev
npm run build
npm test
npm run lint
```

## Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| PORT | No | Default 5000 |
| DATABASE_URL | Yes | PostgreSQL connection string |
| JWT_ACCESS_SECRET | Yes | Min 32 chars |
| JWT_REFRESH_SECRET | Yes | Min 32 chars |
| CORS_ORIGIN | No | Default http://localhost:3000 |
