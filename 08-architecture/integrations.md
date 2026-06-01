# Integration Architecture

This document details how the KYC application integrates with external systems.

## 1. Integration Map

```mermaid
flowchart LR
    KYC[KYC Application]
    
    KYC -->|OIDC / SAML| SSO[HSBC SSO / AD]
    KYC -->|REST + Outbound| CRM[Salesforce CRM]
    KYC -->|Async webhook| SCREEN[Screening Vendor]
    KYC -->|REST| DMS[Document Mgmt<br/>OpenText/SharePoint]
    KYC -->|REST| IDV[Identity Verification<br/>Veriff/Onfido]
    KYC -->|Kafka event| DOWN[Downstream Onboarding]
    KYC -->|Read events| AML[AML Monitoring]
    KYC -->|SMTP| EMAIL[Email Gateway]
    KYC -->|HTTPS| SMS[SMS Gateway]
    KYC -->|S3| BACKUP[Backup Storage]
    KYC -->|OpenAPI| INTGW[Internal API Gateway]
```

## 2. Integration Details

### 2.1 HSBC Corporate SSO (Authentication)

**Protocol:** OIDC (preferred) or SAML 2.0

**Flow:**
```
User → KYC Login Page → Redirect to IdP → User authenticates + MFA
   → IdP returns auth code → KYC exchanges for tokens → JWT used for API calls
```

**Tokens:**
- ID Token (OIDC) — user identity
- Access Token (JWT) — for API auth, 15 min expiry
- Refresh Token (rotated) — for renewal, 8 hours

**Claims used:**
- `sub` — user ID
- `email` — email
- `name` — full name
- `groups` — AD groups → mapped to roles
- `employee_id`
- `jurisdiction` — primary jurisdiction

**Logout:** OIDC front-channel logout (or back-channel for SP-initiated)

**Library:** Spring Security OIDC / passport.js / MSAL

### 2.2 Salesforce CRM (Client Master)

**Direction:** Bidirectional

**KYC reads from CRM:**
- Client master data (name, DOB, nationality, address)
- Existing relationships (other accounts, RM)
- KYC status (current)
- Risk rating (current)
- Last KYC date

**KYC writes to CRM:**
- KYC status updates (Submitted, Approved, Rejected)
- Risk rating updates
- KYC expiry / next review date
- KYC case reference number

**Integration pattern:**
- **Read:** Salesforce REST API (composite requests for efficiency)
- **Write:** Salesforce REST API (PATCH on Account object)
- **Events:** Salesforce Platform Events (Outbound Message) for client changes

**Custom objects in Salesforce:**
- `KYC_Case__c` — links Account to KYC case
- `KYC_Status_History__c` — history of status changes
- `Periodic_Review__c` — schedule

**Field mapping:** Maintained in integration config (not hardcoded).

**Rate limits:** Salesforce API limits — 100 calls per org per day (free) or higher with licensing. Use bulk APIs and cache.

### 2.3 Screening Vendor (Sanctions / PEP / Adverse Media)

**Direction:** KYC → Vendor (request), Vendor → KYC (response)

**Vendor candidates:**
- **Refinitiv World-Check** (LSEG)
- **Dow Jones Risk & Compliance**
- **ComplyAdvantage**
- **Accuity**

**Integration pattern (async):**
```
CLM submits case → Screening Service queues → Worker calls vendor API
   → Vendor returns request ID → Worker polls OR vendor webhook
   → Results parsed → Matches stored in DB
```

**Webhook:** Vendor calls back to `/api/webhooks/screening/{vendor}` with results.

**Polling fallback:** Every 30 seconds for 5 minutes if no webhook.

**Caching:** Results cached for 30 days. Same client re-screened → use cache.

**Match normalization:** Vendor-specific format → internal schema.

**Vendor adapter pattern:** Abstract vendor behind interface — easy to swap.

```java
public interface ScreeningVendor {
    ScreeningRequest submit(ClientData client) throws ScreeningException;
    ScreeningResult query(String requestId) throws ScreeningException;
    void registerWebhook(WebhookHandler handler);
}
```

### 2.4 Document Management System (DMS)

**System:** OpenText (preferred for HSBC) or SharePoint

**Direction:** Bidirectional

**KYC writes to DMS:**
- Uploaded documents
- Metadata (case ID, doc type, upload date)
- Version history

**KYC reads from DMS:**
- Document content (for download)
- Metadata
- Audit trail of access

**Integration:** REST API (OpenText Content Server) or SharePoint REST API

**Storage:**
- Documents stored in DMS, not in KYC DB
- KYC DB stores metadata + DMS reference
- Encryption: DMS-side (transparent) + field-level for sensitive metadata

**Versioning:** New upload creates new version in DMS, old version retained.

**Retention:** DMS enforces 7-year retention, then auto-purge.

### 2.5 Identity Verification Vendor

**Optional (Phase 1.1+)**

**Vendors:** Veriff, Onfido, Jumio

**Flow:**
- RM sends client a link
- Client takes selfie + ID photo
- Vendor verifies, returns result
- Result stored in KYC, used in CLM review

**Integration:** REST API

**Privacy:** Vendor returns only pass/fail + score, not full biometric data.

### 2.6 Downstream Account Opening

**Direction:** KYC → Account Opening (event)

**Trigger:** Case moves to APPROVED state

**Pattern:** Kafka event + REST webhook (dual delivery)

**Event payload:**
```json
{
  "event_type": "kyc.approved",
  "case_id": "uuid",
  "case_number": "KYC-2026-00042",
  "client_id": "uuid",
  "client_data": {...},
  "approved_at": "2026-06-01T10:30:00Z",
  "approved_by": "uuid",
  "risk_rating": "medium"
}
```

**Reliability:** Kafka with at-least-once delivery + idempotency keys

**Failure handling:** Failed events queued for retry + IT alert

### 2.7 AML Transaction Monitoring (Read-Only)

**Direction:** AML → KYC (events)

**Purpose:** When AML detects unusual activity on an existing client, trigger KYC periodic review.

**Event:** `aml.trigger_review` with client ID and trigger reason.

**Action:** KYC creates a periodic review case with the AML trigger as the reason.

### 2.8 Email Gateway

**Protocol:** SMTP (relay via corporate SMTP)

**Provider:** Internal SMTP relay (e.g., Sendmail, Postfix) or SMTP service (e.g., AWS SES)

**Templates:** Stored in KYC, locale-aware

**From address:** `kyc-noreply@hsbc.com` (configurable per market)

**DKIM/SPF/DMARC:** Configured for deliverability

### 2.9 SMS Gateway

**Provider:** Twilio or internal SMSC

**Use:** Critical alerts only (SLA breach, sanctions hit confirmed)

**Templates:** Pre-approved, short

### 2.10 Internal API Gateway (For Internal Service Consumers)

**Pattern:** Expose select KYC APIs for internal services (e.g., reporting, dashboards)

**Auth:** Service-to-service OAuth2 (client credentials)

**Rate limits:** Per consumer

**OpenAPI spec:** Published internally for consumers

## 3. Anti-Corruption Layer (ACL)

All external integrations go through ACL to protect domain model from external changes.

```java
// ACL example for screening
@Service
public class ScreeningVendorAdapter {
    
    private final RefinitivClient refinitivClient;
    private final ScreeningResultRepository repository;
    private final ObjectMapper mapper;
    
    public ScreeningResult submitAndPoll(ClientData client) {
        // Translate to vendor format
        RefinitivSearchRequest req = mapper.toVendor(client);
        
        // Submit
        String requestId = refinitivClient.submit(req);
        
        // Poll
        RefinitivRawResponse raw = refinitivClient.poll(requestId);
        
        // Translate to internal format
        return mapper.toInternal(raw);
    }
}
```

## 4. Error Handling & Resilience

| Error Type | Handling |
|-----------|----------|
| Vendor timeout | Retry 3x with backoff, then mark for manual |
| Vendor 5xx | Retry with circuit breaker, fallback |
| Vendor 4xx | Log, alert IT, manual processing |
| Network partition | Queue locally, retry on recovery |
| Auth failure | Re-auth, retry once, then alert |
| Data validation | Don't submit, return error to caller |
| Rate limit | Back off, queue, retry |

**Circuit Breaker:** Resilience4j with config:
- Failure threshold: 50% in 10 calls
- Wait in open: 30 seconds
- Half-open: 5 trial calls

## 5. Integration Monitoring

| Metric | Purpose |
|--------|---------|
| API call volume per integration | Capacity planning |
| Latency p50/p95/p99 | SLA |
| Error rate | Alerting |
| Circuit breaker state | Visibility |
| Queue depth | Backlog |
| Vendor uptime | Vendor scorecards |

**Alerts:**
- Error rate > 5% over 5 min
- Latency p95 > 5 sec
- Circuit breaker open
- Queue depth > 1000
- Vendor maintenance notifications

## 6. Data Flow Examples

### 6.1 New KYC Submission

```
1. RM logs in via SSO → JWT with user claims
2. RM opens "New KYC" → API GET /clients/{crmId} (from Salesforce cache)
3. RM fills CDD form → POST /cases (DRAFT)
4. RM uploads docs → POST /cases/{id}/documents → DMS
5. RM submits → POST /cases/{id}/submit
   → Workflow service: state = SUBMITTED
   → Screening service: enqueue screening job
   → Notification: notify CLM queue
6. Async: Worker calls screening vendor
   → Vendor webhook → result stored
   → Matches in DB, awaiting CLM disposition
7. CLM logs in → sees case in worklist
8. CLM reviews → API calls
9. CLM approves → state = IN_CS_REVIEW
   → Notification: notify CS queue
10. CS approves → state = APPROVED
    → Kafka event: kyc.approved
    → Salesforce: update KYC status
    → Downstream: trigger onboarding
    → Notification: RM + client
```

### 6.2 Periodic Review Trigger

```
1. Scheduler runs daily → finds clients with next_review_date <= today
2. For each client → POST /cases (type=PERIODIC_REVIEW, parent=last_case)
   → Notification: RM to start review
3. RM completes (lighter flow)
4. ... continues through CLM, CS
```

---

*See [`../09-api-design/endpoints.md`](../../09-api-design/endpoints.md) for API contracts.*
