# System Architecture

This document describes the high-level architecture for the KYC workflow application.

## 1. Architecture Overview

A **cloud-native, modular monolith** architecture (with a clear path to microservices for hot paths like screening). Optimized for:
- Fast time-to-market (MVP in 9 months)
- Regulatory compliance (data residency, encryption, audit)
- Integration with HSBC legacy systems
- Multi-jurisdiction deployment

### Architecture Diagram

```mermaid
flowchart TB
    subgraph Client[Client Layer]
        Browser[Web Browser<br/>React SPA]
    end

    subgraph Edge[Edge / Gateway Layer]
        WAF[WAF + DDoS]
        CDN[CDN<br/>Static Assets]
        APIGW[API Gateway<br/>Kong / Apigee]
    end

    subgraph App[Application Layer - Kubernetes]
        BFF[BFF Service<br/>Backend for Frontend]
        API[Core API Service<br/>Spring Boot / Node]
        WF[Workflow Engine]
        NOTIF[Notification Service]
        SCREEN[Screening Service]
        REPORT[Reporting Service]
        AUDIT[Audit Service]
    end

    subgraph Workers[Async Workers]
        QUEUE[Message Queue<br/>Kafka / SQS]
        W1[Screening Worker]
        W2[Notification Worker]
        W3[Report Generator]
        W4[Re-screen Scheduler]
    end

    subgraph Data[Data Layer]
        PG[(PostgreSQL<br/>Primary OLTP)]
        PG_RO[(PostgreSQL<br/>Read Replica)]
        REDIS[(Redis<br/>Cache + Session)]
        SEARCH[(OpenSearch<br/>Full-text Search)]
        S3[(Object Storage<br/>Encrypted)]
        AUDITDB[(WORM Audit Log<br/>S3 Object Lock)]
    end

    subgraph External[External Systems]
        CRM[Salesforce CRM]
        DOWJONES[Screening Vendor<br/>Refinitiv / Dow Jones]
        DMS[Document Mgmt<br/>OpenText / SharePoint]
        ACCT[Account Opening]
        IAM[HSBC SSO / AD]
        SMTP[Email / SMS Gateway]
    end

    Browser --> WAF
    WAF --> APIGW
    CDN --> Browser
    APIGW --> BFF
    BFF --> API
    API --> WF
    API --> NOTIF
    API --> SCREEN
    API --> REPORT
    API --> AUDIT

    API --> PG
    API --> REDIS
    API --> SEARCH
    BFF --> S3

    SCREEN --> QUEUE
    NOTIF --> QUEUE
    QUEUE --> W1
    QUEUE --> W2
    QUEUE --> W3
    W4 --> QUEUE

    W1 --> DOWJONES
    NOTIF --> SMTP
    API --> CRM
    API --> DMS
    API --> ACCT
    API --> IAM

    AUDIT --> AUDITDB
    API --> PG_RO
```

## 2. Component Description

### 2.1 Client Layer

**Web SPA (React + TypeScript)**
- Modern responsive web application
- WCAG 2.1 AA accessibility
- Multi-language (en, zh-HK, zh-CN)
- Server-Sent Events (SSE) for real-time updates
- Optimistic UI with rollback

### 2.2 Edge / Gateway Layer

**Web Application Firewall (WAF)**
- OWASP Top 10 protection
- DDoS mitigation
- Bot detection

**CDN**
- Static asset caching (JS, CSS, images)
- Edge security headers

**API Gateway**
- Centralized auth/authz enforcement
- Rate limiting
- Request/response transformation
- API versioning
- OpenAPI spec exposure
- Circuit breaking for downstream
- Kong or Apigee recommended

### 2.3 Application Layer (Kubernetes)

All services deployed on Kubernetes (EKS / AKS / GKE or HSBC's private K8s).

**BFF (Backend for Frontend)**
- Tailors API responses to UI needs
- Aggregates multiple backend calls
- Handles auth token exchange with SSO
- Per-client optimization

**Core API Service**
- Domain logic (cases, clients, decisions)
- REST + JSON
- Stateless, horizontally scalable
- Spring Boot (Java) or Node.js (TypeScript)

**Workflow Engine**
- State machine for KYC cases
- Drives transitions based on events
- Configurable per rule pack
- Could be: Camunda, Temporal, or in-house

**Notification Service**
- Templates per jurisdiction/language
- Multi-channel (in-app, email, SMS)
- Quiet hours, preferences
- Batching / digests

**Screening Service**
- Vendor integration adapter (Refinitiv, Dow Jones, ComplyAdvantage)
- Async submission + webhook callback
- Caching of results (30 days)
- Match normalization

**Reporting Service**
- Pre-built reports
- Ad-hoc query support
- Export to PDF, Excel, CSV
- Scheduled delivery

**Audit Service**
- Tamper-evident logging
- WORM storage integration
- Hash chaining
- Query interface

### 2.4 Async Workers

**Message Queue (Kafka or AWS SQS)**
- Decouples API from long-running tasks
- Reliable delivery
- Replay capability (audit)

**Screening Worker**
- Async screening API calls
- Result parsing
- Match creation
- Retry with exponential backoff

**Notification Worker**
- Email/SMS dispatch
- Retry on failure
- Delivery tracking

**Report Generator**
- Heavy report computation
- Export to files
- Upload to S3

**Re-screen Scheduler**
- Daily re-screens (e.g., new sanctions)
- Periodic review triggers
- SLA escalation

### 2.5 Data Layer

**PostgreSQL (Primary + Replica)**
- OLTP workload
- ACID transactions
- Strong consistency for case state
- Read replicas for reporting

**Redis**
- Session store
- API response cache
- Rate limit counters
- Real-time queues

**OpenSearch (Elasticsearch)**
- Full-text search across cases, clients, documents
- Audit log search
- Dashboards (alternative to Grafana for user-facing)

**Object Storage (S3) — Encrypted**
- Static assets
- Large documents
- Export files
- Server-side encryption (SSE-S3 + KMS)
- Versioning enabled

**WORM Audit Log Storage**
- S3 Object Lock in compliance mode
- 7–10 year retention
- Tamper-evident
- Separate from primary DB

## 3. Technology Stack (Recommended)

### 3.1 Frontend
| Component | Technology | Rationale |
|-----------|-----------|-----------|
| Framework | React 18+ with TypeScript | Industry standard, strong typing |
| State | Zustand or Redux Toolkit | Lightweight, scalable |
| UI Library | Ant Design or MUI | Enterprise-grade, accessible |
| Forms | React Hook Form + Zod | Performance, validation |
| API Client | TanStack Query | Cache, retries, optimistic |
| Build | Vite | Fast HMR |
| Testing | Vitest + Playwright | Unit + E2E |
| i18n | react-i18next | Multi-language |

### 3.2 Backend
| Component | Technology | Rationale |
|-----------|-----------|-----------|
| Language | Java 21 (Spring Boot 3) or Node.js (TypeScript) | Both suitable; Java stronger for compliance-heavy backends |
| API Style | REST (OpenAPI 3.0) | Industry standard |
| Workflow Engine | Temporal.io or Camunda 8 | Proven, auditable |
| Messaging | Apache Kafka or AWS SQS | Reliable, scalable |
| Database | PostgreSQL 16+ | ACID, JSON support, mature |
| Cache | Redis 7+ | Fast, versatile |
| Search | OpenSearch 2.x | Mature, open source |
| ORM | Hibernate (Java) or Prisma (Node) | Type-safe, productive |

### 3.3 Infrastructure
| Component | Technology | Rationale |
|-----------|-----------|-----------|
| Containers | Docker | Standard |
| Orchestration | Kubernetes (EKS preferred) | Scalable, mature |
| IaC | Terraform | Standard, reproducible |
| CI/CD | GitHub Actions or GitLab CI | Standard |
| Service Mesh | Istio or Linkerd | mTLS, observability |
| API Gateway | Kong or Apigee | Feature-rich |
| Secrets | HashiCorp Vault or AWS Secrets Manager | Secure |
| Monitoring | Prometheus + Grafana | Open source |
| Logging | ELK Stack (Elasticsearch + Logstash + Kibana) | Mature |
| Tracing | OpenTelemetry + Jaeger | Standard |
| APM | Datadog or New Relic | Commercial, full-featured |
| Error Tracking | Sentry | Developer-friendly |
| WAF | AWS WAF or Cloudflare | Cloud-native |

### 3.4 Security Stack
| Component | Technology | Rationale |
|-----------|-----------|-----------|
| Auth | HSBC corporate SSO (SAML 2.0 / OIDC) | Required |
| MFA | HSBC MFA solution (e.g., Symantec VIP) | Required |
| Encryption at rest | AES-256 (KMS-managed keys) | Standard |
| Encryption in transit | TLS 1.3 | Standard |
| Field-level encryption | pgcrypto or app-layer | For PII |
| Secrets | HashiCorp Vault | Standard |
| SAST | Checkmarx or SonarQube | Code scanning |
| DAST | OWASP ZAP or Burp | Runtime scanning |
| Pen test | Annual + per major release | Compliance |

## 4. Deployment Architecture

### 4.1 Multi-Region

```
Global (US-East, EU-West, APAC-HK, APAC-SG)
├── APAC-HK (primary for HK clients)
│   ├── EKS cluster (3 AZs)
│   ├── RDS PostgreSQL (Multi-AZ)
│   ├── ElastiCache Redis
│   └── S3 with HK data residency
├── APAC-SG (primary for SG clients)
├── EU-West (London) (primary for UK clients)
└── EU-Central (Zurich) (primary for CH clients)
```

### 4.2 Data Residency
- KYC data for HK clients **must** stay in APAC-HK
- Implemented via regional isolation (separate clusters or tenant separation)
- Cross-region access blocked at network layer

### 4.3 High Availability
- Multi-AZ within region
- Active-active for read
- Active-passive for write
- DR: cross-region read replica + automated failover (RPO 1hr, RTO 4hr)

### 4.4 CI/CD Pipeline

```mermaid
flowchart LR
    Dev[Developer] --> Push[Git Push]
    Push --> CI[CI Pipeline]
    CI --> Tests[Unit + Integration Tests]
    Tests --> SAST[SAST Scan]
    SAST --> Build[Build Image]
    Build --> Scan[Container Scan]
    Scan --> Stage[Deploy to Staging]
    Stage --> E2E[E2E Tests]
    E2E --> Approval{Manual Approval}
    Approval -- Yes --> Prod[Deploy to Production]
    Approval -- No --> Rollback[Stop]
    Prod --> Monitor[Monitor]
    Monitor --> RollbackAuto{Auto Rollback?}
    RollbackAuto -- Yes --> Rollback
    RollbackAuto -- No --> Done([Done])
```

## 5. Integration Architecture

### 5.1 Integration Patterns

| Integration | Pattern | Notes |
|-------------|---------|-------|
| **HSBC SSO** | OIDC / SAML | Federation |
| **Salesforce CRM** | REST + Outbound Message | Bidirectional |
| **Screening Vendor** | Async (webhook) + Sync fallback | Vendor-specific |
| **DMS (OpenText/SharePoint)** | REST | Document storage |
| **Email** | SMTP | Via gateway |
| **SMS** | HTTPS to provider | Critical events only |
| **Downstream Onboarding** | Kafka event + REST webhook | Reliable delivery |

### 5.2 Anti-Corruption Layer
All external integrations go through an **Anti-Corruption Layer (ACL)** that:
- Translates external data models to internal
- Handles retries, timeouts
- Logs integration events
- Allows vendor swap with minimal change

### 5.3 Event-Driven Design
Domain events published to Kafka:
- `CaseSubmitted`
- `CaseApproved`
- `CaseRejected`
- `ScreeningCompleted`
- `SLAWarning`
- `SLABreached`

Downstream consumers:
- Notification Service
- Reporting
- Downstream onboarding
- AML monitoring (read-only)

## 6. Cross-Cutting Concerns

### 6.1 Observability
- **Logs:** Structured JSON, shipped to ELK
- **Metrics:** Prometheus + Grafana dashboards
- **Traces:** OpenTelemetry, sampled at 10%
- **APM:** Datadog for business metrics
- **Alerts:** PagerDuty for critical, email for warning

### 6.2 Resilience
- Circuit breakers (Hystrix / Resilience4j)
- Retry with exponential backoff
- Bulkheads for downstream
- Graceful degradation (e.g., screening vendor down → manual fallback)
- Health checks (liveness, readiness)

### 6.3 Multi-Tenancy
Single-tenant per market (regulatory simplicity), with shared services for efficiency. Each market has its own:
- Database schema (or separate cluster)
- Encryption keys (KMS)
- S3 bucket
- Configuration

### 6.4 Disaster Recovery

| Metric | Target |
|--------|--------|
| RPO (Recovery Point Objective) | 1 hour |
| RTO (Recovery Time Objective) | 4 hours |
| Backup frequency | Continuous WAL + daily snapshot |
| Backup retention | 30 days operational, 7 years for compliance data |
| DR drill | Quarterly |

## 7. Security Architecture

### 7.1 Defense in Depth

```
[Browser] → [WAF] → [CDN] → [API Gateway + Auth] → [Service Mesh mTLS] → [App] → [Encrypted DB]
   │           │         │            │                      │              │           │
 HTTPS      OWASP    TLS 1.3      JWT + RBAC             mTLS         Field-level   AES-256
 MFA        DDoS                  + MFA                  + Authz      encryption
```

### 7.2 Data Protection
- Encryption at rest: AES-256 (KMS)
- Encryption in transit: TLS 1.3
- Field-level encryption: PII fields (passport, DOB, address)
- Tokenization: External IDs
- Key rotation: Annual + on personnel change

### 7.3 Identity & Access
- SSO via HSBC corporate IDP
- MFA mandatory
- RBAC with least privilege
- Just-in-time (JIT) elevation for sensitive ops
- Quarterly access review
- Privileged access management (PAM) for admin

### 7.4 Audit & Monitoring
- Every action logged
- Anomaly detection (unusual access, large exports, off-hours)
- SIEM integration (Splunk)
- Quarterly security review
- Annual pen test

## 8. Architecture Decision Records (ADRs)

| ADR | Decision | Status |
|-----|----------|--------|
| ADR-001 | Modular monolith for MVP | Pending |
| ADR-002 | React + TypeScript for frontend | Pending |
| ADR-003 | Java Spring Boot for backend | Pending |
| ADR-004 | PostgreSQL as primary DB | Pending |
| ADR-005 | Cloud (AWS preferred) for MVP | Pending |
| ADR-006 | Single-tenant per market | Pending |
| ADR-007 | OpenSearch for search | Pending |
| ADR-008 | Kafka for messaging | Pending |
| ADR-009 | Temporal for workflow | Pending |
| ADR-010 | Build vs. Buy (vendor) | Pending |

---

*See [`tech-stack.md`](./tech-stack.md) for detailed tech stack analysis, and [`integrations.md`](./integrations.md) for integration specs.*
