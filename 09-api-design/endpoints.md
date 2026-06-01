# API Design

This document defines the REST API for the KYC workflow application. The API follows REST principles, uses OpenAPI 3.0 spec, and is versioned.

## 1. API Conventions

### Base URL
```
https://kyc-api.hsbc.com/api/v1
```

### Versioning
- URL-based: `/api/v1/...`
- Breaking changes → v2 (not v1.x)
- Deprecation: 6 months notice

### Authentication
- All endpoints (except `/health`, `/webhooks/*`) require authentication
- Bearer token in `Authorization: Bearer <jwt>` header
- Token obtained via SSO OIDC flow

### Common Headers

| Header | Purpose |
|--------|---------|
| `Authorization: Bearer <jwt>` | Required for auth |
| `X-Request-ID: <uuid>` | For tracing |
| `X-Idempotency-Key: <uuid>` | For write operations (idempotency) |
| `Accept-Language: en\|zh-HK\|zh-CN` | Locale |
| `X-Jurisdiction: HK\|SG\|UK\|CH` | For multi-region deployments |

### Response Format

**Success:**
```json
{
  "data": {...},
  "meta": {
    "request_id": "uuid",
    "timestamp": "2026-06-01T10:30:00Z"
  }
}
```

**Error:**
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Missing required field: passport_number",
    "details": [
      {
        "field": "passport_number",
        "code": "REQUIRED",
        "message": "Passport number is required"
      }
    ],
    "request_id": "uuid"
  }
}
```

### HTTP Status Codes

| Code | Meaning | Usage |
|------|---------|-------|
| 200 | OK | Successful read |
| 201 | Created | Successful create |
| 204 | No Content | Successful delete/update with no body |
| 400 | Bad Request | Validation error |
| 401 | Unauthorized | Missing/invalid token |
| 403 | Forbidden | User lacks permission |
| 404 | Not Found | Resource doesn't exist |
| 409 | Conflict | State conflict (e.g., already approved) |
| 422 | Unprocessable Entity | Business rule violation |
| 429 | Too Many Requests | Rate limit |
| 500 | Internal Server Error | Unexpected error |
| 503 | Service Unavailable | Downstream unavailable |

### Pagination

Cursor-based pagination (more reliable than offset for large datasets):

```
GET /api/v1/cases?limit=20&cursor=eyJpZCI6IjEyMyJ9
```

Response:
```json
{
  "data": [...],
  "meta": {
    "next_cursor": "eyJpZCI6IjQ1NiJ9",
    "has_more": true
  }
}
```

### Filtering & Sorting

```
GET /api/v1/cases?filter[state]=IN_CLM_REVIEW&filter[jurisdiction]=HK&sort=-sla_due_at
```

Multiple filters with `&filter[field]=value`.
Sort: `field` for ASC, `-field` for DESC.

## 2. Endpoint Catalog

### 2.1 Authentication

| Method | Path | Description | Auth |
|--------|------|-------------|------|
| GET | `/auth/me` | Get current user | Required |
| POST | `/auth/logout` | Logout (revoke refresh token) | Required |

### 2.2 Clients

| Method | Path | Description | Roles |
|--------|------|-------------|-------|
| GET | `/clients/{crmId}` | Get client by CRM ID | All |
| POST | `/clients` | Create client (if not in CRM) | RM |
| GET | `/clients/{id}/cases` | List client's KYC cases | All |
| GET | `/clients/{id}/risk` | Current risk profile | All |
| PATCH | `/clients/{id}/risk` | Update risk (CLM+) | CLM, Compliance |

### 2.3 KYC Cases

| Method | Path | Description | Roles |
|--------|------|-------------|-------|
| POST | `/cases` | Initiate new KYC case | RM |
| GET | `/cases` | List cases (with filters) | All (filtered by role) |
| GET | `/cases/{id}` | Get case detail | All (scoped) |
| PATCH | `/cases/{id}` | Update CDD form | RM (own draft/returned) |
| POST | `/cases/{id}/submit` | Submit to CLM | RM |
| POST | `/cases/{id}/pickup` | Pick up case (assign to me) | CLM, CS |
| POST | `/cases/{id}/return` | Return to previous stage | CLM, CS, Lead |
| POST | `/cases/{id}/reject` | Reject (terminal) | CLM, CS, Lead |
| POST | `/cases/{id}/approve` | Approve at current stage | CLM, CS, Lead |
| POST | `/cases/{id}/escalate` | Escalate to Lead | CLM |
| POST | `/cases/{id}/remediation` | Move to remediation | RM, CLM, CS |
| POST | `/cases/{id}/remediation/complete` | Complete remediation | RM |
| GET | `/cases/{id}/timeline` | Get case history | All (scoped) |
| GET | `/cases/{id}/audit-evidence` | Get audit evidence package | All (scoped) |

### 2.4 Documents

| Method | Path | Description | Roles |
|--------|------|-------------|-------|
| POST | `/cases/{caseId}/documents` | Upload document | RM, CLM, CS |
| GET | `/cases/{caseId}/documents` | List case documents | All (scoped) |
| GET | `/documents/{id}` | Get document metadata | All (scoped) |
| GET | `/documents/{id}/download` | Download document file | All (scoped) |
| DELETE | `/documents/{id}` | Soft delete (own draft only) | RM |
| POST | `/documents/{id}/verify` | Mark as verified | CLM |
| POST | `/documents/{id}/versions` | Upload new version | RM |

### 2.5 Screening

| Method | Path | Description | Roles |
|--------|------|-------------|-------|
| POST | `/cases/{caseId}/screen` | Trigger screening | CLM, System |
| GET | `/cases/{caseId}/screening` | Get screening results | All (scoped) |
| POST | `/screenings/{screeningId}/matches/{matchId}/disposition` | Dispose match | CLM |
| POST | `/cases/{caseId}/screen/rescreen` | Manual re-screen | CLM, Compliance |

### 2.6 Risk Rating

| Method | Path | Description | Roles |
|--------|------|-------------|-------|
| POST | `/cases/{caseId}/risk-rating` | Assign risk rating | CLM, Lead |
| GET | `/cases/{caseId}/risk-rating` | Get current rating | All (scoped) |
| PATCH | `/cases/{caseId}/risk-rating` | Override rating | Lead, Compliance |

### 2.7 Notes

| Method | Path | Description | Roles |
|--------|------|-------------|-------|
| GET | `/cases/{caseId}/notes` | List notes | All (visibility-scoped) |
| POST | `/cases/{caseId}/notes` | Add note | All |

### 2.8 Dashboards

| Method | Path | Description | Roles |
|--------|------|-------------|-------|
| GET | `/dashboards/rm` | RM dashboard data | RM |
| GET | `/dashboards/clm` | CLM dashboard data | CLM |
| GET | `/dashboards/cs` | CS dashboard data | CS |
| GET | `/dashboards/manager` | Manager dashboard | Lead, Ops |
| GET | `/dashboards/compliance` | Compliance dashboard | Compliance |

### 2.9 Reports

| Method | Path | Description | Roles |
|--------|------|-------------|-------|
| GET | `/reports/sla-compliance` | SLA compliance report | All |
| GET | `/reports/cycle-time` | Cycle time report | All |
| GET | `/reports/rework-rate` | Rework rate report | All |
| GET | `/reports/screening-hits` | Screening hit report | CLM, Compliance |
| POST | `/reports/export` | Generate export (async) | All |
| GET | `/reports/{exportId}` | Download export | All (scoped) |

### 2.10 Compliance / Rule Packs

| Method | Path | Description | Roles |
|--------|------|-------------|-------|
| GET | `/rule-packs` | List rule packs | All |
| GET | `/rule-packs/{id}` | Get rule pack (current) | All |
| GET | `/rule-packs/{id}/versions` | List versions | Compliance, Lead |
| POST | `/rule-packs/{id}/versions` | Create new version (draft) | Compliance |
| POST | `/rule-packs/{id}/versions/{versionId}/publish` | Publish (approve) | Compliance Lead |

### 2.11 Administration

| Method | Path | Description | Roles |
|--------|------|-------------|-------|
| GET | `/admin/users` | List users | Admin |
| POST | `/admin/users` | Create user | Admin |
| PATCH | `/admin/users/{id}` | Update user | Admin |
| GET | `/admin/teams` | List teams | Admin |
| GET | `/admin/jurisdictions` | List jurisdictions | Admin |
| GET | `/admin/integrations` | List integrations | Admin |
| GET | `/admin/audit/security` | Security audit log | Admin |
| GET | `/admin/system/health` | System health | Admin |

### 2.12 Webhooks (Inbound)

| Method | Path | Description |
|--------|------|-------------|
| POST | `/webhooks/screening/{vendor}` | Screening vendor callback |
| POST | `/webhooks/crm` | Salesforce events |
| POST | `/webhooks/aml` | AML monitoring events |

## 3. Detailed Endpoint Specs

### 3.1 POST /cases — Initiate New KYC

**Request:**
```http
POST /api/v1/cases
Authorization: Bearer <jwt>
Content-Type: application/json
X-Request-ID: 550e8400-e29b-41d4-a716-446655440000
X-Idempotency-Key: 660e8400-e29b-41d4-a716-446655440000

{
  "case_type": "NEW_CLIENT",
  "client": {
    "crm_client_id": "003R000000Xx123",
    "first_name": "John",
    "last_name": "Smith",
    "date_of_birth": "1970-05-15",
    "nationality": "GB",
    "residency_country": "HK",
    "tax_residency_countries": ["HK", "GB"]
  },
  "is_pep_self_declaration": false,
  "source_of_wealth_category": "EMPLOYMENT",
  "source_of_wealth_detail": "CEO of Acme Corp for 20 years"
}
```

**Response (201):**
```json
{
  "data": {
    "case_id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
    "case_number": "KYC-2026-00042",
    "case_type": "NEW_CLIENT",
    "current_state": "DRAFT",
    "client_id": "abc123",
    "jurisdiction_id": "uuid-hk",
    "rule_pack_version_id": "uuid-rule-pack-v3",
    "created_at": "2026-06-01T10:30:00Z",
    "sla_due_at": null,
    "checklist": {
      "required_fields": [...],
      "required_documents": ["PASSPORT", "PROOF_ADDRESS", "BANK_REF"]
    }
  },
  "meta": {
    "request_id": "550e8400-e29b-41d4-a716-446655440000"
  }
}
```

### 3.2 POST /cases/{id}/submit

**Request:**
```http
POST /api/v1/cases/f47ac10b-58cc-4372-a567-0e02b2c3d479/submit
Authorization: Bearer <jwt>
Content-Type: application/json

{
  "submission_note": "Client is ready for review, all docs in order.",
  "acknowledged": true
}
```

**Response (200):**
```json
{
  "data": {
    "case_id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
    "case_number": "KYC-2026-00042",
    "current_state": "SUBMITTED",
    "submitted_at": "2026-06-01T10:35:00Z",
    "sla_due_at": "2026-06-08T18:00:00Z",
    "sla_remaining_hours": 175.5
  }
}
```

**Errors:**
- 422: Case not in DRAFT state
- 422: Missing required fields
- 422: Missing required documents

### 3.3 POST /cases/{id}/return

**Request:**
```http
POST /api/v1/cases/f47ac10b-58cc-4372-a567-0e02b2c3d479/return
Authorization: Bearer <jwt>
Content-Type: application/json

{
  "reason_code": "INSUFFICIENT_SOW",
  "reason_text": "Source of wealth needs more detail. Please provide employment contract and 3 months of payslips.",
  "flagged_fields": ["source_of_wealth_detail"],
  "flagged_documents": ["doc-uuid-1"]
}
```

**Response (200):**
```json
{
  "data": {
    "case_id": "...",
    "current_state": "RETURNED_TO_RM",
    "returned_at": "2026-06-01T11:00:00Z",
    "return_id": "uuid",
    "sla_due_at": null
  }
}
```

### 3.4 POST /cases/{id}/approve

**Request:**
```http
POST /api/v1/cases/f47ac10b-58cc-4372-a567-0e02b2c3d479/approve
Authorization: Bearer <jwt>
Content-Type: application/json

{
  "approval_note": "All checks complete. Risk Medium is appropriate."
}
```

**Response (200):**
```json
{
  "data": {
    "case_id": "...",
    "current_state": "IN_CS_REVIEW",  // or "APPROVED" if CS approving
    "approved_at": "2026-06-01T11:30:00Z",
    "next_owner_role": "CS_OFFICER"
  }
}
```

### 3.5 GET /cases (List with filters)

**Request:**
```http
GET /api/v1/cases?filter[current_state]=IN_CLM_REVIEW&filter[jurisdiction]=HK&sort=-sla_due_at&limit=20
Authorization: Bearer <jwt>
```

**Response (200):**
```json
{
  "data": [
    {
      "case_id": "...",
      "case_number": "KYC-2026-00042",
      "client_name": "John Smith",  // masked based on permissions
      "current_state": "IN_CLM_REVIEW",
      "current_owner": "David Chen",
      "risk_rating": "MEDIUM",
      "sla_due_at": "2026-06-04T18:00:00Z",
      "sla_remaining_hours": 78.5,
      "sla_status": "ON_TRACK",  // ON_TRACK / WARNING / BREACHED
      "age_hours": 24.5
    },
    ...
  ],
  "meta": {
    "next_cursor": "...",
    "has_more": true,
    "total_count": 145
  }
}
```

### 3.6 POST /cases/{id}/documents — Upload

**Request (multipart):**
```http
POST /api/v1/cases/f47ac10b-58cc-4372-a567-0e02b2c3d479/documents
Authorization: Bearer <jwt>
Content-Type: multipart/form-data; boundary=----WebKitFormBoundary

------WebKitFormBoundary
Content-Disposition: form-data; name="file"; filename="passport.pdf"
Content-Type: application/pdf

<binary content>
------WebKitFormBoundary
Content-Disposition: form-data; name="document_type_code"

PASSPORT
------WebKitFormBoundary
Content-Disposition: form-data; name="note"

Clear scan, valid until 2030
------WebKitFormBoundary--
```

**Response (201):**
```json
{
  "data": {
    "document_id": "uuid",
    "case_id": "...",
    "document_type": "PASSPORT",
    "file_name": "passport.pdf",
    "file_size_bytes": 1245678,
    "version_number": 1,
    "uploaded_at": "2026-06-01T10:30:00Z",
    "virus_scan_status": "CLEAN",
    "verification_status": "PENDING",
    "dms_reference": "OT-abc123"
  }
}
```

### 3.7 POST /screenings/{screeningId}/matches/{matchId}/disposition

**Request:**
```http
POST /api/v1/screenings/abc/matches/xyz/disposition
Authorization: Bearer <jwt>
Content-Type: application/json

{
  "disposition": "FALSE_POSITIVE",
  "reason_code": "COMMON_NAME_FALSE_MATCH",
  "reason_text": "Different DOB and nationality. The matched individual is from a different country with no connection to our client.",
  "attachments": []
}
```

**Response (200):**
```json
{
  "data": {
    "match_id": "xyz",
    "disposition": "FALSE_POSITIVE",
    "dispositioned_by": "uuid",
    "dispositioned_at": "2026-06-01T11:00:00Z"
  }
}
```

## 4. Error Codes

Standard error codes used across the API:

| Code | HTTP | Description |
|------|------|-------------|
| `VALIDATION_ERROR` | 400 | Request validation failed |
| `UNAUTHORIZED` | 401 | Missing or invalid auth |
| `FORBIDDEN` | 403 | User lacks permission |
| `NOT_FOUND` | 404 | Resource not found |
| `CONFLICT` | 409 | State conflict (e.g., already approved) |
| `STATE_TRANSITION_INVALID` | 422 | Cannot transition from current state |
| `MISSING_REQUIRED_FIELDS` | 422 | Form incomplete |
| `MISSING_REQUIRED_DOCUMENTS` | 422 | Documents missing |
| `UNRESOLVED_SCREENING_MATCHES` | 422 | Cannot proceed with pending matches |
| `RATE_LIMIT_EXCEEDED` | 429 | Too many requests |
| `INTERNAL_ERROR` | 500 | Server error |
| `SERVICE_UNAVAILABLE` | 503 | Downstream service down |

## 5. Rate Limiting

| Endpoint Type | Limit |
|---------------|-------|
| Read endpoints | 100 req / min / user |
| Write endpoints | 30 req / min / user |
| Document upload | 20 req / min / user |
| Webhooks | 1000 req / min / vendor |
| Reports (heavy) | 10 req / hour / user |

**Headers:**
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1717240000
```

## 6. Versioning Strategy

- Current: v1
- Sunsetting: announce 6 months in advance
- New versions for breaking changes only
- Additive changes within v1 (new optional fields, new endpoints)

## 7. Webhook Specifications (Outbound)

For events published to internal systems (Kafka + webhooks):

**Event: `kyc.approved`**
```json
{
  "event_id": "uuid",
  "event_type": "kyc.approved",
  "occurred_at": "2026-06-01T11:30:00Z",
  "case": {
    "case_id": "uuid",
    "case_number": "KYC-2026-00042",
    "case_type": "NEW_CLIENT"
  },
  "client": {
    "client_id": "uuid",
    "crm_client_id": "003R000000Xx123"
  },
  "decision": {
    "approved_by": "uuid",
    "approved_at": "2026-06-01T11:30:00Z",
    "risk_rating": "MEDIUM"
  },
  "data": {
    // Full KYC payload for downstream consumption
  }
}
```

**Security:** HMAC signature in header `X-Signature: sha256=<hex>`.

---

*See [`openapi.yaml`](./openapi.yaml) for the full machine-readable OpenAPI spec (to be generated).*
