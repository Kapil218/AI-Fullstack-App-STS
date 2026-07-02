# STS Frontend

Next.js 15+ App Router + CSS Modules for the Support Ticket System.

## Setup

```bash
cp .env.example .env.local
npm install
npm run dev
```

App: http://localhost:3000

Ensure the backend API is running at `NEXT_PUBLIC_API_URL` (default http://localhost:5000).

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm test
```

## Routes

| Path | Description |
|------|-------------|
| `/login` | Authentication |
| `/tickets` | List with search + status filter |
| `/tickets/new` | Create ticket |
| `/tickets/[id]` | Detail, edit, status, comments |
