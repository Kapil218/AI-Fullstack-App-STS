# Auth Design — STS

## Flow

```mermaid
sequenceDiagram
  participant Browser
  participant Next as Next.js
  participant API as Express API
  participant DB as PostgreSQL

  Browser->>Next: POST /login form
  Next->>API: POST /api/v1/auth/login
  API->>DB: verify user + bcrypt
  API-->>Browser: Set-Cookie access + refresh (httpOnly)
  Browser->>Next: GET /dashboard
  Next->>API: GET /api/v1/auth/me (cookies forwarded)
  API-->>Next: user profile
  Next-->>Browser: protected page
```

## Cookies

| Cookie | Purpose | httpOnly | maxAge |
|--------|---------|----------|--------|
| `access_token` | API authorization | yes | 15m |
| `refresh_token` | Token rotation | yes | 7d |

## Token Payload (JWT)

```typescript
{
  sub: string;      // user id
  email: string;
  role: "ADMIN" | "AGENT" | "USER";
  iat: number;
  exp: number;
}
```

## Middleware Chain

```
Request → auth.middleware (verify access JWT)
       → permission.middleware(['AGENT', 'ADMIN'])
       → controller
```

## Frontend Protection

1. `middleware.ts` checks for valid session (call `/auth/me` or decode edge-safe cookie)
2. Redirect `/login?redirect=/tickets` if unauthenticated
3. Hide role-restricted UI elements client-side (defense in depth; API enforces)

## Security Checklist

- [ ] bcrypt password hashing
- [ ] Separate refresh secret
- [ ] Rate limit login endpoint
- [ ] CORS allowlist includes frontend origin only
- [ ] `Secure` flag in production
- [ ] No JWT in localStorage
