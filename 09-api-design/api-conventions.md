# API Conventions & Best Practices

A guide to API usage conventions for the KYC application.

## Authentication & Authorization

### OIDC Flow

```
1. User → Frontend
2. Frontend → Redirect to IdP (authorize endpoint)
3. IdP → User authenticates (MFA)
4. IdP → Frontend (redirect with code)
5. Frontend → Backend (POST /auth/exchange with code)
6. Backend → IdP (token endpoint)
7. IdP → Backend (id_token, access_token, refresh_token)
8. Backend → Frontend (set HTTP-only cookie with session token)
9. Frontend → Backend API (Authorization: Bearer <jwt>)
```

### Token Lifecycle

| Token | Storage | Lifespan |
|-------|---------|----------|
| Access Token (JWT) | Memory (frontend) or HTTP-only cookie | 15 minutes |
| Refresh Token | HTTP-only secure cookie | 8 hours |
| ID Token | Not stored | Single use |
| Session Token | Server-side (Redis) | 30 minutes sliding |

### Step-Up Auth

Sensitive actions require re-authentication within 5 minutes:
- Approve high-risk case
- Override decision
- Reject case
- View sensitive data (e.g., passport number)
- Admin actions

## Request Signing (Service-to-Service)

For internal service-to-service calls:
```
Headers:
  X-Service-Id: kyc-core-api
  X-Signature: sha256=<hmac of body + timestamp>
  X-Timestamp: 2026-06-01T10:30:00Z
```

## CORS Policy

```
Access-Control-Allow-Origin: https://kyc.hsbc.com
Access-Control-Allow-Methods: GET, POST, PATCH, DELETE, OPTIONS
Access-Control-Allow-Headers: Authorization, Content-Type, X-Request-ID, X-Idempotency-Key
Access-Control-Allow-Credentials: true
Access-Control-Max-Age: 3600
```

## Content Negotiation

- Request: `Content-Type: application/json`
- Response: `Content-Type: application/json; charset=utf-8`
- File download: `Content-Type: application/octet-stream` or specific MIME

## Localization

- Default: `Accept-Language: en`
- Supported: `en`, `zh-HK`, `zh-CN`
- Response: localized error messages, dates, currencies

**Date format:** ISO 8601 (`2026-06-01T10:30:00Z`)
**Currency:** ISO 4217 (USD, HKD, SGD, GBP, CHF)
**Numbers:** Period decimal separator

## Long-Running Operations

Some operations are too long for synchronous response:
- Report generation
- Bulk operations
- Portfolio re-screen

**Pattern:**
```
POST /reports/export → 202 Accepted
  { "operation_id": "uuid", "status": "PROCESSING" }

GET /operations/{operationId} → 200 OK
  { "operation_id": "uuid", "status": "COMPLETED", "result_url": "..." }
```

**SSE for real-time updates (alternative for clients):**
```
GET /operations/{operationId}/events
  → text/event-stream
  data: {"progress": 25, "status": "PROCESSING"}
  data: {"progress": 75, "status": "PROCESSING"}
  data: {"progress": 100, "status": "COMPLETED", "result_url": "..."}
```

## Bulk Operations

For operations on multiple entities:

**Request:**
```http
POST /api/v1/cases/bulk/approve
{
  "case_ids": ["uuid1", "uuid2", "uuid3"],
  "common_rationale": "Standard annual reviews, all checks passed"
}
```

**Response:**
```json
{
  "data": {
    "operation_id": "uuid",
    "total": 3,
    "succeeded": ["uuid1", "uuid2"],
    "failed": [
      {
        "case_id": "uuid3",
        "error": "UNRESOLVED_SCREENING_MATCHES"
      }
    ]
  }
}
```

## Pagination Best Practices

- Default page size: 20
- Max page size: 100
- Use cursor pagination for > 1000 records
- Don't return full counts unless explicitly needed (expensive)

## Caching

- Read endpoints with `Cache-Control: private, max-age=60` for short-lived data
- ETag-based caching for case detail (returns 304 Not Modified)
- No caching for write endpoints

## Security Headers (Response)

```
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Content-Security-Policy: default-src 'self'; script-src 'self'
Referrer-Policy: strict-origin-when-cross-origin
```

## Soft Delete

Deleted resources are soft-deleted (marked as `is_deleted: true`):
- Removed from list endpoints
- Visible to admin/audit with explicit filter
- Retained for regulatory period

## Audit Trail on API

Every API call is logged with:
- User, timestamp, IP, user agent
- Endpoint, method
- Request body (PII masked in logs)
- Response status, response time
- Case ID (if applicable)

This is separate from the application-level audit trail (in `case_event` table).

---

*See [`endpoints.md`](./endpoints.md) for the full API spec.*
