# SQL DDL — Core Schema (PostgreSQL)

PostgreSQL is the primary OLTP database. This DDL is a representative subset — the full schema would be generated via a migration tool (Flyway / Liquibase / Alembic).

> **Note:** This is a design reference. Final DDL will go through DB review and may differ slightly.

## Extensions

```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "citext";  -- case-insensitive text
```

## Enums

```sql
-- Workflow state
CREATE TYPE workflow_state AS ENUM (
    'DRAFT', 'SUBMITTED', 'IN_CLM_REVIEW', 'SCREENING_HIT',
    'ESCALATED_CLM', 'RETURNED_TO_RM', 'IN_REMEDIATION',
    'IN_CS_REVIEW', 'RETURNED_TO_CLM', 'APPROVED', 'REJECTED',
    'PERIODIC_DUE'
);

-- Case type
CREATE TYPE case_type AS ENUM (
    'NEW_CLIENT', 'PERIODIC_REVIEW', 'EVENT_DRIVEN'
);

-- Risk rating
CREATE TYPE risk_rating AS ENUM ('LOW', 'MEDIUM', 'HIGH');

-- Role
CREATE TYPE role_code AS ENUM (
    'RM', 'CLM_OFFICER', 'CLM_LEAD', 'CS_OFFICER',
    'COMPLIANCE_OFFICER', 'COMPLIANCE_LEAD', 'OPS_MANAGER',
    'HEAD_PB', 'AUDITOR', 'ADMIN', 'DPO'
);

-- Screening type
CREATE TYPE screening_type AS ENUM ('SANCTIONS', 'PEP', 'ADVERSE_MEDIA');

-- Disposition
CREATE TYPE match_disposition AS ENUM (
    'PENDING', 'TRUE_MATCH', 'FALSE_POSITIVE', 'INCONCLUSIVE'
);

-- Document verification
CREATE TYPE verification_status AS ENUM (
    'PENDING', 'VERIFIED', 'SUSPICIOUS', 'REJECTED'
);

-- Note visibility
CREATE TYPE note_visibility AS ENUM (
    'ALL', 'INTERNAL_CLM', 'COMPLIANCE_ONLY', 'PRIVATE'
);

-- Decision type
CREATE TYPE decision_type AS ENUM (
    'APPROVE', 'RETURN', 'REJECT', 'ESCALATE'
);

-- Notification channel
CREATE TYPE notif_channel AS ENUM ('IN_APP', 'EMAIL', 'SMS');

-- Notification priority
CREATE TYPE notif_priority AS ENUM ('LOW', 'NORMAL', 'HIGH', 'CRITICAL');
```

## Core Tables

### jurisdiction

```sql
CREATE TABLE jurisdiction (
    jurisdiction_id        UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    country_code           CHAR(2) NOT NULL UNIQUE,
    jurisdiction_name      VARCHAR(100) NOT NULL,
    regulator_code         VARCHAR(20),
    regulator_name         VARCHAR(200),
    working_hours          JSONB NOT NULL DEFAULT '{}',
    holidays               JSONB NOT NULL DEFAULT '[]',
    data_residency_region  VARCHAR(50) NOT NULL,
    default_language       VARCHAR(10) DEFAULT 'en',
    created_at             TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at             TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

### team

```sql
CREATE TABLE team (
    team_id        UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    team_name      VARCHAR(200) NOT NULL,
    team_type      VARCHAR(50) NOT NULL,  -- rm / clm / cs / compliance
    manager_user_id UUID,  -- circular ref handled by deferred
    jurisdiction_id UUID NOT NULL REFERENCES jurisdiction(jurisdiction_id),
    created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

### "user"

```sql
CREATE TABLE app_user (
    user_id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    employee_id              VARCHAR(50) UNIQUE NOT NULL,
    email                    CITEXT UNIQUE NOT NULL,
    full_name                VARCHAR(200) NOT NULL,
    team_id                  UUID REFERENCES team(team_id),
    primary_jurisdiction_id  UUID REFERENCES jurisdiction(jurisdiction_id),
    is_active                BOOLEAN NOT NULL DEFAULT true,
    start_date               DATE,
    end_date                 DATE,
    manager_user_id          UUID REFERENCES app_user(user_id),
    language_preference      VARCHAR(10) DEFAULT 'en',
    notification_preferences JSONB DEFAULT '{}',
    last_login_at            TIMESTAMPTZ,
    created_at               TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at               TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_user_team ON app_user(team_id) WHERE is_active;
CREATE INDEX idx_user_email ON app_user(email);
```

### user_role

```sql
CREATE TABLE user_role (
    user_role_id  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id       UUID NOT NULL REFERENCES app_user(user_id),
    role          role_code NOT NULL,
    granted_by    UUID REFERENCES app_user(user_id),
    granted_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
    revoked_at    TIMESTAMPTZ,
    UNIQUE (user_id, role)
);

CREATE INDEX idx_user_role_user ON user_role(user_id) WHERE revoked_at IS NULL;
```

### client

```sql
CREATE TABLE client (
    client_id                    UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    crm_client_id                VARCHAR(50) UNIQUE,  -- Salesforce ID
    first_name_encrypted         BYTEA NOT NULL,  -- encrypted via pgcrypto
    last_name_encrypted          BYTEA NOT NULL,
    middle_name_encrypted        BYTEA,
    date_of_birth_encrypted      BYTEA NOT NULL,
    nationality                  CHAR(2),
    residency_country            CHAR(2) NOT NULL,
    gender                       VARCHAR(20),
    tax_residency_countries      CHAR(2)[],
    occupation                   VARCHAR(200),
    employer                     VARCHAR(200),
    source_of_wealth_category    VARCHAR(50),
    source_of_wealth_detail      TEXT,
    is_pep                       BOOLEAN DEFAULT false,
    pep_details                  TEXT,
    current_risk_rating          risk_rating,
    current_risk_rating_date     TIMESTAMPTZ,
    kyc_status                   VARCHAR(50) NOT NULL DEFAULT 'NOT_STARTED',
    last_kyc_approval_date       TIMESTAMPTZ,
    next_periodic_review_date    DATE,
    created_at                   TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at                   TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by                   UUID REFERENCES app_user(user_id),
    is_deleted                   BOOLEAN NOT NULL DEFAULT false
);

CREATE INDEX idx_client_crm ON client(crm_client_id);
CREATE INDEX idx_client_residency ON client(residency_country) WHERE NOT is_deleted;
CREATE INDEX idx_client_next_review ON client(next_periodic_review_date)
    WHERE kyc_status IN ('APPROVED', 'PERIODIC_DUE');
```

### rule_pack & version

```sql
CREATE TABLE rule_pack (
    rule_pack_id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    jurisdiction_id       UUID NOT NULL REFERENCES jurisdiction(jurisdiction_id),
    current_version_id    UUID,  -- FK to version, set after creation
    created_at            TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (jurisdiction_id)
);

CREATE TABLE rule_pack_version (
    version_id        UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    rule_pack_id      UUID NOT NULL REFERENCES rule_pack(rule_pack_id),
    version_number    INT NOT NULL,
    effective_date    DATE NOT NULL,
    expiry_date       DATE,
    rules             JSONB NOT NULL,
    change_summary    TEXT,
    created_by        UUID NOT NULL REFERENCES app_user(user_id),
    approved_by       UUID REFERENCES app_user(user_id),
    approved_at       TIMESTAMPTZ,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (rule_pack_id, version_number)
);

ALTER TABLE rule_pack ADD CONSTRAINT fk_rule_pack_current_version
    FOREIGN KEY (current_version_id) REFERENCES rule_pack_version(version_id);
```

### kyc_case

```sql
CREATE TABLE kyc_case (
    case_id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    case_number              VARCHAR(30) UNIQUE NOT NULL,  -- e.g., KYC-2026-00042
    case_type                case_type NOT NULL,
    client_id                UUID NOT NULL REFERENCES client(client_id),
    current_state            workflow_state NOT NULL DEFAULT 'DRAFT',
    current_owner_id         UUID REFERENCES app_user(user_id),
    jurisdiction_id          UUID NOT NULL REFERENCES jurisdiction(jurisdiction_id),
    rule_pack_version_id     UUID NOT NULL REFERENCES rule_pack_version(version_id),
    risk_rating              risk_rating,
    is_linked                BOOLEAN NOT NULL DEFAULT false,
    parent_case_id           UUID REFERENCES kyc_case(case_id),
    priority                 VARCHAR(20) NOT NULL DEFAULT 'NORMAL',

    -- timestamps
    created_at               TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at               TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by               UUID NOT NULL REFERENCES app_user(user_id),
    submitted_at             TIMESTAMPTZ,
    clm_pickup_at            TIMESTAMPTZ,
    clm_decision_at          TIMESTAMPTZ,
    cs_pickup_at             TIMESTAMPTZ,
    cs_decision_at           TIMESTAMPTZ,
    approved_at              TIMESTAMPTZ,
    rejected_at              TIMESTAMPTZ,
    last_state_change_at     TIMESTAMPTZ,

    -- SLA
    sla_due_at               TIMESTAMPTZ,
    sla_paused_at            TIMESTAMPTZ,
    sla_total_paused_seconds INT NOT NULL DEFAULT 0,

    is_deleted               BOOLEAN NOT NULL DEFAULT false
);

CREATE INDEX idx_case_client ON kyc_case(client_id) WHERE NOT is_deleted;
CREATE INDEX idx_case_state_sla ON kyc_case(current_state, sla_due_at)
    WHERE NOT is_deleted AND current_state NOT IN ('APPROVED', 'REJECTED');
CREATE INDEX idx_case_owner ON kyc_case(current_owner_id, current_state);
CREATE INDEX idx_case_jurisdiction ON kyc_case(jurisdiction_id, current_state);
CREATE INDEX idx_case_risk ON kyc_case(risk_rating) WHERE risk_rating IS NOT NULL;
CREATE INDEX idx_case_number ON kyc_case(case_number);
```

### case_event

```sql
CREATE TABLE case_event (
    event_id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    case_id           UUID NOT NULL REFERENCES kyc_case(case_id),
    event_type        VARCHAR(50) NOT NULL,
    from_state        workflow_state,
    to_state          workflow_state,
    actor_user_id     UUID NOT NULL REFERENCES app_user(user_id),
    actor_role        role_code NOT NULL,
    reason_code       VARCHAR(50),
    reason_text       TEXT,
    metadata          JSONB,
    ip_address        INET,
    user_agent        TEXT,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_event_case ON case_event(case_id, created_at);
CREATE INDEX idx_event_actor ON case_event(actor_user_id, created_at);
CREATE INDEX idx_event_type ON case_event(event_type, created_at);

-- Note: this table is append-only — no UPDATE / DELETE allowed at app level.
-- Hash chaining is enforced via trigger.
```

### case_decision

```sql
CREATE TABLE case_decision (
    decision_id        UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    case_id            UUID NOT NULL REFERENCES kyc_case(case_id),
    decision_type      decision_type NOT NULL,
    decision_made_by   UUID NOT NULL REFERENCES app_user(user_id),
    decision_role      role_code NOT NULL,
    reason_code        VARCHAR(50),
    reason_text        TEXT,
    sla_at_decision_hours NUMERIC(10,2),
    sla_breached       BOOLEAN DEFAULT false,
    created_at         TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_decision_case ON case_decision(case_id, created_at);
```

### risk_rating

```sql
CREATE TABLE risk_rating (
    risk_rating_id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    case_id                    UUID NOT NULL REFERENCES kyc_case(case_id),
    client_id                  UUID NOT NULL REFERENCES client(client_id),
    rating                     risk_rating NOT NULL,
    rationale                  TEXT NOT NULL,
    factors                    JSONB,
    system_suggested_rating    risk_rating,
    assigned_by                UUID NOT NULL REFERENCES app_user(user_id),
    is_override                BOOLEAN NOT NULL DEFAULT false,
    override_reason            TEXT,
    created_at                 TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_risk_case ON risk_rating(case_id, created_at);
CREATE INDEX idx_risk_client ON risk_rating(client_id, created_at);
```

### screening_result & match

```sql
CREATE TABLE screening_result (
    screening_id        UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    case_id             UUID NOT NULL REFERENCES kyc_case(case_id),
    client_id           UUID NOT NULL REFERENCES client(client_id),
    screening_type      screening_type NOT NULL,
    vendor_name         VARCHAR(100) NOT NULL,
    vendor_request_id   VARCHAR(200),
    requested_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
    completed_at        TIMESTAMPTZ,
    total_matches       INT NOT NULL DEFAULT 0,
    request_payload     JSONB,
    response_payload    JSONB,
    triggered_by        VARCHAR(50) NOT NULL,  -- submission / periodic / event / manual
    triggered_by_user   UUID REFERENCES app_user(user_id)
);

CREATE INDEX idx_screening_case ON screening_result(case_id, requested_at);
CREATE INDEX idx_screening_client ON screening_result(client_id, requested_at);

CREATE TABLE screening_match (
    match_id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    screening_id              UUID NOT NULL REFERENCES screening_result(screening_id),
    match_score               DECIMAL(4,3) NOT NULL,
    matched_name              VARCHAR(500) NOT NULL,
    matched_aliases           TEXT[],
    list_source               VARCHAR(200) NOT NULL,
    list_category             VARCHAR(200),
    match_attributes          JSONB,
    disposition               match_disposition NOT NULL DEFAULT 'PENDING',
    dispositioned_by          UUID REFERENCES app_user(user_id),
    dispositioned_at          TIMESTAMPTZ,
    disposition_reason_code   VARCHAR(50),
    disposition_reason_text   TEXT,
    linked_risk_impact        risk_rating,
    created_at                TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_match_screening ON screening_match(screening_id, disposition);
CREATE INDEX idx_match_pending ON screening_match(disposition)
    WHERE disposition = 'PENDING';
```

### document

```sql
CREATE TABLE document_type (
    document_type_id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code                      VARCHAR(50) UNIQUE NOT NULL,
    name                      VARCHAR(200) NOT NULL,
    description               TEXT,
    is_mandatory_for_jurisdiction JSONB DEFAULT '{}',
    requires_expiry           BOOLEAN DEFAULT false,
    max_age_days              INT
);

CREATE TABLE document (
    document_id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    case_id                UUID NOT NULL REFERENCES kyc_case(case_id),
    client_id              UUID NOT NULL REFERENCES client(client_id),
    document_type_id       UUID NOT NULL REFERENCES document_type(document_type_id),
    current_version_id     UUID,
    uploaded_by            UUID NOT NULL REFERENCES app_user(user_id),
    uploaded_at            TIMESTAMPTZ NOT NULL DEFAULT now(),
    expires_at             DATE,
    verification_status    verification_status NOT NULL DEFAULT 'PENDING',
    verified_by            UUID REFERENCES app_user(user_id),
    verified_at            TIMESTAMPTZ,
    dms_reference          VARCHAR(500),
    is_deleted             BOOLEAN NOT NULL DEFAULT false
);

CREATE INDEX idx_doc_case ON document(case_id) WHERE NOT is_deleted;
CREATE INDEX idx_doc_client ON document(client_id) WHERE NOT is_deleted;
CREATE INDEX idx_doc_expiry ON document(expires_at)
    WHERE expires_at IS NOT NULL AND NOT is_deleted;

CREATE TABLE document_version (
    version_id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    document_id            UUID NOT NULL REFERENCES document(document_id),
    version_number         INT NOT NULL,
    file_name              VARCHAR(500) NOT NULL,
    file_size_bytes        BIGINT NOT NULL,
    mime_type              VARCHAR(100) NOT NULL,
    storage_path           VARCHAR(1000) NOT NULL,
    checksum_sha256        VARCHAR(64) NOT NULL,
    virus_scan_status      VARCHAR(20) DEFAULT 'PENDING',
    virus_scan_at          TIMESTAMPTZ,
    ocr_extracted_data     JSONB,
    uploaded_by            UUID NOT NULL REFERENCES app_user(user_id),
    uploaded_at            TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (document_id, version_number)
);

ALTER TABLE document ADD CONSTRAINT fk_doc_current_version
    FOREIGN KEY (current_version_id) REFERENCES document_version(version_id);
```

### note

```sql
CREATE TABLE note (
    note_id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    case_id           UUID NOT NULL REFERENCES kyc_case(case_id),
    author_user_id    UUID NOT NULL REFERENCES app_user(user_id),
    note_type         VARCHAR(50) NOT NULL,
    visibility        note_visibility NOT NULL DEFAULT 'ALL',
    body              TEXT NOT NULL,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
    is_edited         BOOLEAN NOT NULL DEFAULT false,
    edited_at         TIMESTAMPTZ
);

CREATE INDEX idx_note_case ON note(case_id, created_at);
```

### return_reason

```sql
CREATE TABLE return_reason (
    return_id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    case_id             UUID NOT NULL REFERENCES kyc_case(case_id),
    from_state          workflow_state NOT NULL,
    to_state            workflow_state NOT NULL,
    reason_code         VARCHAR(50) NOT NULL,
    reason_text         TEXT NOT NULL,
    flagged_fields      TEXT[],
    flagged_documents   UUID[],
    returned_by         UUID NOT NULL REFERENCES app_user(user_id),
    returned_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
    resolved_at         TIMESTAMPTZ,
    resolved_by         UUID REFERENCES app_user(user_id)
);

CREATE INDEX idx_return_case ON return_reason(case_id, returned_at);
```

### notification

```sql
CREATE TABLE notification (
    notification_id     UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    recipient_user_id   UUID NOT NULL REFERENCES app_user(user_id),
    case_id             UUID REFERENCES kyc_case(case_id),
    event_type          VARCHAR(100) NOT NULL,
    channel             notif_channel NOT NULL,
    priority            notif_priority NOT NULL DEFAULT 'NORMAL',
    subject             VARCHAR(500),
    body                TEXT,
    sent_at             TIMESTAMPTZ NOT NULL DEFAULT now(),
    read_at             TIMESTAMPTZ,
    is_read             BOOLEAN NOT NULL DEFAULT false,
    delivery_status     VARCHAR(20) NOT NULL DEFAULT 'SENT',
    retry_count         INT NOT NULL DEFAULT 0,
    last_error          TEXT
);

CREATE INDEX idx_notif_recipient ON notification(recipient_user_id, is_read, sent_at DESC);
CREATE INDEX idx_notif_case ON notification(case_id);
```

## Triggers

### Updated_at trigger (reusable)

```sql
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_client_updated_at
    BEFORE UPDATE ON client
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER trg_case_updated_at
    BEFORE UPDATE ON kyc_case
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();
-- (apply to all tables with updated_at)
```

### Audit immutability trigger

```sql
CREATE OR REPLACE FUNCTION prevent_audit_mutation()
RETURNS TRIGGER AS $$
BEGIN
    RAISE EXCEPTION 'Audit log is immutable';
END;
$$ LANGUAGE plpgsql;

-- Applied to audit log table
CREATE TRIGGER trg_audit_immutable_update
    BEFORE UPDATE ON case_event
    FOR EACH ROW EXECUTE FUNCTION prevent_audit_mutation();

CREATE TRIGGER trg_audit_immutable_delete
    BEFORE DELETE ON case_event
    FOR EACH ROW EXECUTE FUNCTION prevent_audit_mutation();
```

## Sample Queries

### My Worklist (CLM Officer)

```sql
SELECT
    c.case_id,
    c.case_number,
    c.current_state,
    cl.first_name_encrypted,  -- decrypt at app layer
    cl.last_name_encrypted,
    c.risk_rating,
    c.sla_due_at,
    EXTRACT(EPOCH FROM (c.sla_due_at - now())) / 3600 AS hours_to_sla
FROM kyc_case c
JOIN client cl ON c.client_id = cl.client_id
WHERE c.current_state IN ('SUBMITTED', 'IN_CLM_REVIEW', 'SCREENING_HIT', 'ESCALATED_CLM')
  AND c.current_owner_id = $1
  AND NOT c.is_deleted
ORDER BY
    c.sla_due_at ASC NULLS LAST,
    CASE c.risk_rating WHEN 'HIGH' THEN 1 WHEN 'MEDIUM' THEN 2 WHEN 'LOW' THEN 3 ELSE 4 END;
```

### Compliance Dashboard — Portfolio Risk

```sql
SELECT
    j.jurisdiction_name,
    c.risk_rating,
    COUNT(*) AS case_count,
    AVG(EXTRACT(EPOCH FROM (now() - c.last_state_change_at)) / 86400) AS avg_age_days
FROM kyc_case c
JOIN jurisdiction j ON c.jurisdiction_id = j.jurisdiction_id
WHERE c.current_state NOT IN ('APPROVED', 'REJECTED')
  AND NOT c.is_deleted
GROUP BY j.jurisdiction_name, c.risk_rating
ORDER BY j.jurisdiction_name, c.risk_rating;
```

### SLA Breach Report

```sql
SELECT
    c.case_number,
    cl.last_name_encrypted,
    c.current_state,
    c.sla_due_at,
    EXTRACT(EPOCH FROM (now() - c.sla_due_at)) / 3600 AS hours_overdue
FROM kyc_case c
JOIN client cl ON c.client_id = cl.client_id
WHERE c.sla_due_at < now()
  AND c.current_state NOT IN ('APPROVED', 'REJECTED')
  AND NOT c.is_deleted
ORDER BY c.sla_due_at ASC;
```

---

*See [`erd.md`](./erd.md) for entity descriptions and relationships.*
