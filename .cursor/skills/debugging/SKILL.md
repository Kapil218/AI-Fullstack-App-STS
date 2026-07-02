---
name: debugging
description: Systematic debugging for STS API, database, and Next.js UI issues. Use when tests fail or runtime errors occur.
---

# Debugging — STS

Follow `@.cursor/prompts/debug.md`.

## Fast Diagnostics

```bash
cd backend && npm test -- --testPathPattern=state-machine
cd backend && npm run dev
cd frontend && npm run dev
```

## Layer Isolation

| Layer | Check |
|-------|-------|
| DB | `npx prisma studio`, migration status |
| Service | Unit test with mocked repo |
| API | Swagger or curl with cookies |
| FE | Network tab, response body |

## After Fix

Add regression unit test if gap found.
