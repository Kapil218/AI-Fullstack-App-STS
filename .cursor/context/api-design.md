# API Design — STS

## Conventions

- Base: `/api/v1`
- Auth: httpOnly cookies (no Bearer header from browser)
- Validation: Zod via `validate()` middleware
- Responses: `ApiResponse` envelope

## Endpoints

### Auth

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/auth/login` | — | `{ email, password }` → sets cookies |
| POST | `/auth/logout` | ✓ | Clears cookies |
| POST | `/auth/refresh` | refresh cookie | New access token |
| GET | `/auth/me` | ✓ | Current user profile |

### Tickets

| Method | Path | Auth | Roles | Description |
|--------|------|------|-------|-------------|
| GET | `/tickets` | ✓ | all | List with `?search=&status=` |
| POST | `/tickets` | ✓ | all | Create ticket |
| GET | `/tickets/:id` | ✓ | all* | Detail + comments |
| PATCH | `/tickets/:id` | ✓ | agent, admin | Update fields |
| PATCH | `/tickets/:id/status` | ✓ | agent, admin | State machine transition |
| DELETE | `/tickets/:id` | ✓ | admin | Delete (Stretch) |

*USER role sees own tickets only unless agent/admin.

### Comments

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/tickets/:id/comments` | ✓ | List comments |
| POST | `/tickets/:id/comments` | ✓ | Add comment `{ message }` |

### Users (Stretch)

| Method | Path | Auth | Roles |
|--------|------|------|-------|
| GET | `/users` | ✓ | admin |
| POST | `/users` | ✓ | admin |
| PATCH | `/users/:id` | ✓ | admin |

## Query Parameters (List Tickets)

| Param | Type | Description |
|-------|------|-------------|
| `search` | string | Keyword in title/description |
| `status` | enum | Filter by ticket status |
| `page` | number | Stretch pagination |
| `limit` | number | Stretch pagination |

## Error Codes

| Scenario | Status |
|----------|--------|
| Invalid body | 400 |
| Unauthorized | 401 |
| Wrong role | 403 |
| Not found | 404 |
| Invalid status transition | 409 |
| Duplicate email | 409 |
