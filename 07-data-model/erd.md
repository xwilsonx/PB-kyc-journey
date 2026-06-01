# Data Model — Entity Relationship Diagram

This document defines the core data entities for the KYC workflow application. The model supports:

- Case lifecycle (DRAFT → SUBMITTED → CLM → CS → APPROVED/REJECTED)
- Multi-jurisdiction rule packs
- Role-based access
- Screening integration
- Document management
- Audit trail
- Periodic reviews

## ERD Overview (Mermaid)

```mermaid
erDiagram
    CLIENT ||--o{ KYC_CASE : "is subject of"
    CLIENT ||--o{ DOCUMENT : "owns"
    CLIENT ||--o{ SCREENING_RESULT : "screened by"
    KYC_CASE ||--|| WORKFLOW_STATE : "currently in"
    KYC_CASE ||--o{ CASE_EVENT : "has history"
    KYC_CASE ||--o{ CASE_DECISION : "has decisions"
    KYC_CASE ||--o{ DOCUMENT : "uploads"
    KYC_CASE ||--o{ SCREENING_RESULT : "produces"
    KYC_CASE ||--o{ NOTE : "has"
    KYC_CASE ||--o{ RETURN_REASON : "may have"
    USER ||--o{ CASE_EVENT : "performs"
    USER ||--o{ CASE_DECISION : "makes"
    USER ||--o{ NOTE : "authors"
    USER }o--o{ ROLE : "has"
    TEAM ||--o{ USER : "contains"
    JURISDICTION ||--|| RULE_PACK : "has"
    RULE_PACK ||--o{ RULE_PACK_VERSION : "versioned as"
    KYC_CASE }o--|| JURISDICTION : "governed by"
    KYC_CASE }o--|| RULE_PACK_VERSION : "uses"
    SCREENING_RESULT ||--o{ SCREENING_MATCH : "contains"
    SCREENING_MATCH ||--|| MATCH_DISPOSITION : "dispositioned by"
    KYC_CASE ||--o{ RISK_RATING : "assigned"
    DOCUMENT ||--o{ DOCUMENT_VERSION : "versioned"
    DOCUMENT ||--|| DOCUMENT_TYPE : "typed as"
    AUDIT_LOG ||--|| USER : "actor"
    AUDIT_LOG ||--o{ KYC_CASE : "relates to"
```

## Core Entities

### 1. CLIENT

The natural person (or entity, post-MVP) being onboarded or reviewed.

| Field | Type | Description |
|-------|------|-------------|
| `client_id` | UUID | Primary key |
| `crm_client_id` | string | External ID from Salesforce |
| `first_name` | string | Encrypted at rest |
| `last_name` | string | Encrypted at rest |
| `middle_name` | string | Optional, encrypted |
| `date_of_birth` | date | Encrypted at rest |
| `nationality` | string (ISO 3166-1) | |
| `residency_country` | string (ISO 3166-1) | Jurisdiction for rule pack |
| `gender` | enum | M / F / Other / Prefer not to say |
| `tax_residency_countries` | array<string> | For CRS |
| `occupation` | string | |
| `employer` | string | |
| `source_of_wealth_category` | enum | employment / business / inheritance / investment / other |
| `source_of_wealth_detail` | text | Free text |
| `is_pep` | boolean | Self-declared by RM |
| `pep_details` | text | If PEP, details |
| `risk_rating` | enum | low / medium / high |
| `risk_rating_date` | timestamp | |
| `kyc_status` | enum | not_started / in_progress / approved / rejected / periodic_due |
| `last_kyc_approval_date` | timestamp | |
| `next_periodic_review_date` | date | |
| `created_at` | timestamp | |
| `updated_at` | timestamp | |
| `created_by` | UUID (USER) | |
| `is_deleted` | boolean | Soft delete |

### 2. KYC_CASE

A single instance of a KYC review (new client or periodic).

| Field | Type | Description |
|-------|------|-------------|
| `case_id` | UUID | Primary key |
| `case_number` | string | Human-readable (e.g., KYC-2026-00042) |
| `case_type` | enum | new_client / periodic_review / event_driven |
| `client_id` | UUID (CLIENT) | The subject |
| `current_state` | enum (WORKFLOW_STATE) | DRAFT, SUBMITTED, etc. |
| `current_owner_id` | UUID (USER) | Currently working on it |
| `jurisdiction_id` | UUID (JURISDICTION) | Rule pack jurisdiction |
| `rule_pack_version_id` | UUID (RULE_PACK_VERSION) | Applicable rules |
| `risk_rating` | enum | low / medium / high / null (not yet rated) |
| `submitted_at` | timestamp | When RM submitted |
| `clm_pickup_at` | timestamp | When CLM picked up |
| `clm_decision_at` | timestamp | When CLM decided |
| `cs_pickup_at` | timestamp | |
| `cs_decision_at` | timestamp | |
| `approved_at` | timestamp | Final approval |
| `rejected_at` | timestamp | |
| `sla_due_at` | timestamp | Current stage SLA due |
| `sla_paused_at` | timestamp | When SLA paused (remediation) |
| `sla_remaining_hours` | number | Computed |
| `is_linked` | boolean | Part of a joint account / group |
| `parent_case_id` | UUID (KYC_CASE) | For linked cases |
| `priority` | enum | low / normal / high / urgent |
| `created_at` | timestamp | |
| `updated_at` | timestamp | |
| `created_by` | UUID (USER) | RM who initiated |
| `is_deleted` | boolean | |

### 3. CASE_EVENT (Audit Trail Entry)

Every state transition and significant action.

| Field | Type | Description |
|-------|------|-------------|
| `event_id` | UUID | Primary key |
| `case_id` | UUID (KYC_CASE) | |
| `event_type` | enum | state_change / decision / return / reject / escalate / upload / download / note / override / re_screen |
| `from_state` | enum (WORKFLOW_STATE) | |
| `to_state` | enum (WORKFLOW_STATE) | |
| `actor_user_id` | UUID (USER) | Who did it |
| `actor_role` | enum (ROLE) | RM / CLM / CS / etc. |
| `reason_code` | string | Categorized reason |
| `reason_text` | text | Free text |
| `metadata` | JSONB | Event-specific data (e.g., risk rating, screening results) |
| `ip_address` | string | For security |
| `user_agent` | string | |
| `created_at` | timestamp | Immutable |
| `hash_chain_prev` | string | Hash of previous event (tamper-evident) |
| `hash_chain_curr` | string | Hash of this event |

### 4. CASE_DECISION

A formal decision (approve/return/reject/escalate) — separate from raw events for clearer reporting.

| Field | Type | Description |
|-------|------|-------------|
| `decision_id` | UUID | Primary key |
| `case_id` | UUID (KYC_CASE) | |
| `decision_type` | enum | approve / return / reject / escalate |
| `decision_made_by` | UUID (USER) | |
| `decision_role` | enum (ROLE) | |
| `reason_code` | string | |
| `reason_text` | text | |
| `sla_at_decision` | number | Hours remaining when decided |
| `sla_breached` | boolean | |
| `created_at` | timestamp | |

### 5. DOCUMENT

Uploaded KYC documents.

| Field | Type | Description |
|-------|------|-------------|
| `document_id` | UUID | Primary key |
| `case_id` | UUID (KYC_CASE) | |
| `client_id` | UUID (CLIENT) | |
| `document_type_id` | UUID (DOCUMENT_TYPE) | |
| `current_version_id` | UUID (DOCUMENT_VERSION) | |
| `uploaded_by` | UUID (USER) | |
| `uploaded_at` | timestamp | |
| `expires_at` | date | If applicable (e.g., passport) |
| `is_expired` | boolean | Computed |
| `verification_status` | enum | pending / verified / suspicious / rejected |
| `verified_by` | UUID (USER) | |
| `verified_at` | timestamp | |
| `dms_reference` | string | External DMS ID |
| `is_deleted` | boolean | |

### 6. DOCUMENT_VERSION

| Field | Type | Description |
|-------|------|-------------|
| `version_id` | UUID | Primary key |
| `document_id` | UUID (DOCUMENT) | |
| `version_number` | int | Starts at 1 |
| `file_name` | string | |
| `file_size_bytes` | bigint | |
| `mime_type` | string | |
| `storage_path` | string | Encrypted storage location |
| `checksum_sha256` | string | Integrity check |
| `virus_scan_status` | enum | pending / clean / infected |
| `virus_scan_at` | timestamp | |
| `ocr_extracted_data` | JSONB | If OCR run |
| `uploaded_by` | UUID (USER) | |
| `uploaded_at` | timestamp | |

### 7. DOCUMENT_TYPE

| Field | Type | Description |
|-------|------|-------------|
| `document_type_id` | UUID | |
| `code` | string | PASSPORT, PROOF_ADDRESS, BANK_REF, etc. |
| `name` | string | Display name |
| `description` | text | |
| `is_mandatory_for_jurisdiction` | JSONB | Map of jurisdiction → mandatory |
| `requires_expiry` | boolean | |
| `max_age_days` | int | Max age of doc (e.g., 90 days for proof of address) |

### 8. SCREENING_RESULT

| Field | Type | Description |
|-------|------|-------------|
| `screening_id` | UUID | |
| `case_id` | UUID (KYC_CASE) | |
| `client_id` | UUID (CLIENT) | |
| `screening_type` | enum | sanctions / pep / adverse_media |
| `vendor_name` | string | Refinitiv, Dow Jones, etc. |
| `vendor_request_id` | string | For audit / re-query |
| `requested_at` | timestamp | |
| `completed_at` | timestamp | |
| `total_matches` | int | |
| `request_payload` | JSONB | What was searched |
| `response_payload` | JSONB | Full vendor response |
| `triggered_by` | enum | submission / periodic / event / manual |
| `triggered_by_user` | UUID (USER) | |

### 9. SCREENING_MATCH

| Field | Type | Description |
|-------|------|-------------|
| `match_id` | UUID | |
| `screening_id` | UUID (SCREENING_RESULT) | |
| `match_score` | decimal | 0.0–1.0 (vendor similarity) |
| `matched_name` | string | From list |
| `matched_aliases` | array<string> | |
| `list_source` | string | OFAC SDN, UN, etc. |
| `list_category` | string | e.g., "Politically Exposed Person" |
| `match_attributes` | JSONB | DOB, nationality, etc. matched |
| `disposition` | enum | true_match / false_positive / inconclusive / pending |
| `dispositioned_by` | UUID (USER) | |
| `dispositioned_at` | timestamp | |
| `disposition_reason_code` | string | |
| `disposition_reason_text` | text | |
| `linked_kyc_risk_impact` | enum | null / high / critical |

### 10. RISK_RATING

| Field | Type | Description |
|-------|------|-------------|
| `risk_rating_id` | UUID | |
| `case_id` | UUID (KYC_CASE) | |
| `client_id` | UUID (CLIENT) | |
| `rating` | enum | low / medium / high |
| `rationale` | text | |
| `factors` | JSONB | Specific risk factors |
| `system_suggested_rating` | enum | What system suggested |
| `assigned_by` | UUID (USER) | |
| `is_override` | boolean | If override of suggestion |
| `override_reason` | text | |
| `created_at` | timestamp | |

### 11. NOTE

| Field | Type | Description |
|-------|------|-------------|
| `note_id` | UUID | |
| `case_id` | UUID (KYC_CASE) | |
| `author_user_id` | UUID (USER) | |
| `note_type` | enum | general / rm_note / clm_internal / cs_handoff / compliance |
| `visibility` | enum | all / internal_clm / compliance_only / private |
| `body` | text | Max 5000 chars |
| `created_at` | timestamp | |
| `is_edited` | boolean | |
| `edited_at` | timestamp | |

### 12. RETURN_REASON

| Field | Type | Description |
|-------|------|-------------|
| `return_id` | UUID | |
| `case_id` | UUID (KYC_CASE) | |
| `from_state` | enum | |
| `to_state` | enum | |
| `reason_code` | string | Categorized |
| `reason_text` | text | |
| `flagged_fields` | array<string> | Specific fields |
| `flagged_documents` | array<UUID> | Specific docs |
| `returned_by` | UUID (USER) | |
| `returned_at` | timestamp | |
| `resolved_at` | timestamp | When RM/CLM resubmitted |

### 13. USER

| Field | Type | Description |
|-------|------|-------------|
| `user_id` | UUID | |
| `employee_id` | string | From HR |
| `email` | string | |
| `full_name` | string | |
| `team_id` | UUID (TEAM) | |
| `jurisdiction_id` | UUID (JURISDICTION) | Primary jurisdiction |
| `roles` | array<enum> | RM, CLM_OFFICER, CLM_LEAD, CS_OFFICER, etc. |
| `manager_user_id` | UUID (USER) | |
| `is_active` | boolean | |
| `start_date` | date | |
| `end_date` | date | If applicable |
| `last_login_at` | timestamp | |
| `language_preference` | enum | en / zh-HK / zh-CN |
| `notification_preferences` | JSONB | |

### 14. ROLE

| Field | Type | Description |
|-------|------|-------------|
| `role_id` | UUID | |
| `role_code` | enum | RM, CLM_OFFICER, CLM_LEAD, CS_OFFICER, COMPLIANCE_OFFICER, COMPLIANCE_LEAD, OPS_MANAGER, HEAD_PB, AUDITOR, ADMIN, DPO |
| `role_name` | string | |
| `permissions` | JSONB | Permission map |
| `description` | text | |

### 15. TEAM

| Field | Type | Description |
|-------|------|-------------|
| `team_id` | UUID | |
| `team_name` | string | e.g., "HK PB CLM Team" |
| `team_type` | enum | rm / clm / cs / compliance |
| `manager_user_id` | UUID (USER) | |
| `jurisdiction_id` | UUID (JURISDICTION) | |

### 16. JURISDICTION

| Field | Type | Description |
|-------|------|-------------|
| `jurisdiction_id` | UUID | |
| `country_code` | string (ISO 3166-1) | |
| `jurisdiction_name` | string | e.g., "Hong Kong" |
| `regulator_code` | string | HKMA, MAS, FCA, FINMA |
| `regulator_name` | string | |
| `working_hours` | JSONB | Per day |
| `holidays` | JSONB | Date list |
| `data_residency_region` | string | e.g., "APAC-HK" |
| `default_language` | enum | en / zh-HK / zh-CN |

### 17. RULE_PACK & RULE_PACK_VERSION

| Field | Type | Description |
|-------|------|-------------|
| `rule_pack_id` | UUID | |
| `jurisdiction_id` | UUID (JURISDICTION) | |
| `current_version_id` | UUID (RULE_PACK_VERSION) | |

| Field (version) | Type | Description |
|-------|------|-------------|
| `version_id` | UUID | |
| `rule_pack_id` | UUID (RULE_PACK) | |
| `version_number` | int | |
| `effective_date` | date | |
| `expiry_date` | date | Optional |
| `rules` | JSONB | The actual rules |
| `created_by` | UUID (USER) | |
| `approved_by` | UUID (USER) | |
| `approved_at` | timestamp | |
| `change_summary` | text | |

**`rules` JSONB example:**
```json
{
  "required_cdd_fields": ["first_name", "last_name", "dob", "nationality", "address", "occupation", "tax_id"],
  "required_documents": ["PASSPORT", "PROOF_ADDRESS", "BANK_REF"],
  "risk_factors": {
    "high_risk_countries": ["IR", "KP", "SY"],
    "pep_indicators": ["is_pep", "family_pep"],
    "wealth_thresholds": {"high": 10000000}
  },
  "approval_thresholds": {
    "high_risk_requires_lead": true,
    "amount_above_requires_lead": 10000000
  },
  "slas": {
    "rm_submission_bd": 5,
    "clm_low_bd": 3,
    "clm_high_bd": 7,
    "cs_bd": 2
  },
  "escalation_paths": {
    "high_risk": "CLM_LEAD",
    "amount_threshold": "CLM_LEAD"
  }
}
```

### 18. NOTIFICATION

| Field | Type | Description |
|-------|------|-------------|
| `notification_id` | UUID | |
| `recipient_user_id` | UUID (USER) | |
| `case_id` | UUID (KYC_CASE) | |
| `event_type` | enum | case_submitted, sla_warning, etc. |
| `channel` | enum | in_app / email / sms |
| `priority` | enum | low / normal / high / critical |
| `subject` | string | |
| `body` | text | |
| `sent_at` | timestamp | |
| `read_at` | timestamp | |
| `is_read` | boolean | |
| `delivery_status` | enum | sent / failed / bounced |
| `retry_count` | int | |

### 19. AUDIT_LOG (immutable, separate store)

Separate WORM storage. Each entry is hash-chained for tamper evidence.

| Field | Type | Description |
|-------|------|-------------|
| `audit_id` | UUID | |
| `timestamp` | timestamp (high precision) | |
| `actor_user_id` | UUID (USER) | |
| `actor_role` | enum | |
| `action` | string | e.g., "case.approve" |
| `entity_type` | string | e.g., "KYC_CASE" |
| `entity_id` | UUID | |
| `before_state` | JSONB | |
| `after_state` | JSONB | |
| `metadata` | JSONB | |
| `ip_address` | string | |
| `user_agent` | string | |
| `hash_prev` | string | Previous entry hash |
| `hash_curr` | string | This entry hash |

## Relationships Summary

| From | To | Cardinality | Description |
|------|----|-----------|-------------|
| CLIENT | KYC_CASE | 1:N | A client has many cases (new + periodic) |
| KYC_CASE | CASE_EVENT | 1:N | Every action is an event |
| KYC_CASE | CASE_DECISION | 1:N | Decisions are special events |
| KYC_CASE | DOCUMENT | 1:N | Case has many documents |
| DOCUMENT | DOCUMENT_VERSION | 1:N | Multiple versions |
| KYC_CASE | SCREENING_RESULT | 1:N | One per screening run |
| SCREENING_RESULT | SCREENING_MATCH | 1:N | One or more matches |
| KYC_CASE | NOTE | 1:N | |
| KYC_CASE | RETURN_REASON | 1:N | |
| KYC_CASE | RISK_RATING | 1:N | Can be re-rated |
| KYC_CASE | KYC_CASE | 1:N (parent-child) | Linked cases |
| USER | CASE_EVENT | 1:N | User performs events |
| USER | ROLE | M:N | Many roles possible |
| TEAM | USER | 1:N | |
| JURISDICTION | RULE_PACK | 1:1 | |
| RULE_PACK | RULE_PACK_VERSION | 1:N | Versioned |

## Data Retention Policy

| Entity | Retention | Reason |
|--------|-----------|--------|
| KYC_CASE (and related) | 7 years after closure | Regulatory minimum |
| AUDIT_LOG | 10 years (WORM) | Compliance and legal |
| SCREENING_RESULT | 7 years | Audit |
| DOCUMENT | 7 years after client relationship ends | Regulatory |
| NOTIFICATION (delivery log) | 2 years | Operational |
| USER (deactivated) | Account data 7 years, PII redacted after | HR / audit |

## Data Encryption

| Field Category | Encryption |
|----------------|------------|
| Passport number, national ID, tax ID | Field-level (AES-256) |
| Date of birth | Field-level |
| Address | Field-level |
| Full name | At rest in DB (transparent) |
| Documents in DMS | At rest (DMS-controlled) + field-level for sensitive metadata |
| Phone, email | At rest in DB |
| All PII in transit | TLS 1.3 |

## Indexes (Key)

| Table | Index | Reason |
|-------|-------|--------|
| KYC_CASE | (case_number) UNIQUE | Lookup |
| KYC_CASE | (client_id, current_state) | Client's cases |
| KYC_CASE | (current_state, sla_due_at) | SLA queries |
| KYC_CASE | (current_owner_id, current_state) | My queue |
| KYC_CASE | (jurisdiction_id, current_state) | Jurisdiction views |
| KYC_CASE | (risk_rating) | Risk views |
| CASE_EVENT | (case_id, created_at) | Timeline |
| CASE_EVENT | (actor_user_id, created_at) | User activity |
| SCREENING_MATCH | (screening_id, disposition) | Pending dispositions |
| DOCUMENT | (case_id, document_type_id) | Doc checklist |
| NOTIFICATION | (recipient_user_id, is_read) | Unread count |
| AUDIT_LOG | (entity_type, entity_id) | Audit search |

---

*See [`schema-sql.md`](./schema-sql.md) for SQL DDL and [`../08-architecture/`](../../08-architecture/) for storage architecture.*
