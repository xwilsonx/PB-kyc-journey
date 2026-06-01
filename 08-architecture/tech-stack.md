# Technology Stack — Detailed Analysis

This document expands on the recommended tech stack with rationale and alternatives considered.

## Frontend Stack

### React 18+ with TypeScript

**Why chosen:**
- Mature, huge ecosystem
- Strong TypeScript support
- Industry standard (easier hiring)
- Good for both small and large apps
- Excellent testing tools

**Alternatives considered:**
- **Vue 3** — also great, smaller community
- **Angular** — heavier, more opinionated
- **Svelte** — newer, less mature for enterprise

**Why React wins:** Enterprise readiness, team familiarity, ecosystem maturity.

### State Management: Zustand

**Why chosen:**
- Lightweight, no boilerplate
- TypeScript-first
- Works well with React Query
- Easy to test

**Alternatives:**
- **Redux Toolkit** — more boilerplate but proven
- **Recoil** — Facebook, less mature
- **Jotai** — atomic, less common

### UI Library: Ant Design

**Why chosen:**
- Enterprise-grade (data tables, forms, modals, drawers)
- Built-in accessibility (WCAG)
- Theming
- i18n support
- Common in financial services

**Alternatives:**
- **Material UI (MUI)** — beautiful, but more consumer-oriented
- **Chakra UI** — good, but smaller component set
- **Custom** — too much effort

### Forms: React Hook Form + Zod

**Why chosen:**
- Best-in-class performance
- Strong validation
- TypeScript inference
- Good for complex forms (CDD)

### API Client: TanStack Query (React Query)

**Why chosen:**
- Server state management
- Cache, retries, optimistic updates
- Pagination, infinite scroll
- DevTools

### Build Tool: Vite

**Why chosen:**
- Fast HMR
- ESM-native
- Simple config
- Replaces Webpack

### Testing

| Tool | Purpose |
|------|---------|
| Vitest | Unit tests (Vite-native) |
| React Testing Library | Component tests |
| Playwright | E2E tests |
| MSW (Mock Service Worker) | API mocking |
| Chromatic / Percy | Visual regression |

---

## Backend Stack

### Language: Java 21 (Spring Boot 3)

**Why chosen:**
- Strong typing, mature ecosystem
- Excellent for compliance-heavy, transactional systems
- Huge pool of Java developers in banking
- Spring Boot reduces boilerplate
- Spring Security for auth
- Spring Data for DB
- Strong async/threading support
- Hibernate/JPA for ORM

**Alternatives:**
- **Node.js (TypeScript)** — faster development, smaller team familiarity
- **Kotlin** — nicer syntax, same JVM
- **Go** — fast, but less mature for enterprise
- **Python (Django/FastAPI)** — slower, not as good for concurrency

**Why Java wins:** Long-term stability, compliance tooling, HSBC familiarity.

### Framework: Spring Boot 3

**Why chosen:**
- Production-ready out of the box
- Auto-configuration
- Actuator (health, metrics)
- Spring Security (auth, RBAC)
- Spring Data (DB)
- Spring Integration (messaging)
- Spring Cloud (optional, for microservices)

### Workflow Engine: Temporal.io

**Why chosen:**
- Durable execution (workflows survive crashes)
- Built-in retries, timeouts
- Versioning
- Visual workflow as code
- Audit trail out of the box

**Alternatives:**
- **Camunda 8** — BPMN-based, more enterprise-heavy
- **AWS Step Functions** — cloud-locked
- **In-house state machine** — too much work for MVP

**Decision: Evaluate Camunda vs. Temporal in spike. Default to Temporal for developer productivity.**

### Database: PostgreSQL 16+

**Why chosen:**
- ACID transactions (critical for case state)
- Strong consistency
- JSON support (rule packs, metadata)
- Mature, well-understood
- Excellent for OLTP
- Open source, no vendor lock-in
- pgcrypto for field-level encryption

**Alternatives:**
- **MySQL** — less feature-rich
- **Oracle** — enterprise but expensive, license lock-in
- **SQL Server** — vendor lock-in
- **MongoDB** — not ideal for transactional

### Cache: Redis 7+

**Why chosen:**
- Fast in-memory
- Multiple data structures
- Pub/Sub for real-time
- Session store
- Industry standard

### Search: OpenSearch 2.x

**Why chosen:**
- Full-text search
- Analytics
- Mature (forked from Elasticsearch 7.10)
- Open source, no licensing issues
- Audit log search

**Alternatives:**
- **Elasticsearch** — license changed
- **Algolia** — SaaS, expensive
- **PostgreSQL FTS** — too limited for our scale

### ORM: Spring Data JPA + Hibernate

**Why chosen:**
- Standard for Spring Boot
- Type-safe queries (with JPA Criteria)
- Migration tools (Flyway/Liquibase)
- Performance tuning available

### API Style: REST + OpenAPI 3.0

**Why chosen:**
- Industry standard
- Tooling (Swagger, Postman)
- Easy integration with external systems
- Caching friendly

**Alternatives:**
- **GraphQL** — overkill for our case
- **gRPC** — fast but harder to integrate with bank legacy
- **SOAP** — legacy, not for new builds

---

## Infrastructure Stack

### Cloud: AWS (Preferred)

**Why chosen:**
- HSBC uses AWS in some markets
- Mature services for banking
- Strong security & compliance (FedRAMP, ISO 27001)
- Good multi-region

**Alternatives:**
- **Azure** — also viable, Microsoft stack alignment
- **GCP** — strong in data, less banking adoption
- **HSBC Private Cloud** — slower, more controlled

**Decision: Cloud (AWS or Azure), with on-prem as fallback for specific markets with data residency requirements.**

### Containers: Docker + Kubernetes (EKS)

**Why chosen:**
- Industry standard
- Scalable
- Multi-cloud portable
- HSBC has K8s expertise

### Infrastructure as Code: Terraform

**Why chosen:**
- Multi-cloud
- Mature
- State management
- Module ecosystem

**Alternatives:**
- **Pulumi** — code-based, smaller community
- **CloudFormation** — AWS-only
- **ARM Templates** — Azure-only

### CI/CD: GitHub Actions

**Why chosen:**
- Tightly integrated with GitHub
- YAML-based
- Matrix builds
- Self-hosted runners possible

**Alternatives:**
- **GitLab CI** — if on GitLab
- **Jenkins** — older, more flexible but complex
- **CircleCI** — good but vendor

### Service Mesh: Istio

**Why chosen:**
- mTLS by default
- Traffic management
- Observability
- Sidecar pattern

**Alternatives:**
- **Linkerd** — lighter
- **Consul Connect** — HashiCorp stack

### API Gateway: Kong

**Why chosen:**
- Open source core
- Plugin ecosystem (auth, rate limit, transform)
- Cloud-native
- Multi-protocol

**Alternatives:**
- **Apigee** — Google, enterprise
- **AWS API Gateway** — AWS-only
- **Krakend** — open source alternative

### Secrets Management: HashiCorp Vault

**Why chosen:**
- Dynamic secrets
- Encryption as a service
- Audit log
- Multi-cloud

**Alternatives:**
- **AWS Secrets Manager** — AWS-only
- **Azure Key Vault** — Azure-only

---

## Observability Stack

### Logs: ELK Stack (Elasticsearch + Logstash + Kibana)

Or **Loki + Grafana** for cost efficiency.

### Metrics: Prometheus + Grafana

**Why chosen:**
- Open source
- Pull model (good for ephemeral containers)
- Powerful query (PromQL)
- Grafana for visualization

### Tracing: OpenTelemetry + Jaeger

**Why chosen:**
- Vendor-neutral instrumentation
- Jaeger for storage/UI
- Open source

### APM: Datadog or New Relic

Commercial, full-featured. Decision based on existing HSBC tooling.

### Error Tracking: Sentry

**Why chosen:**
- Best-in-class for error tracking
- Source map support
- Performance monitoring
- Reasonable pricing

---

## Security Stack

| Layer | Tool |
|-------|------|
| **SSO** | HSBC corporate IdP (SAML 2.0 / OIDC) |
| **MFA** | HSBC MFA (e.g., Symantec VIP, Okta MFA) |
| **WAF** | AWS WAF or Cloudflare |
| **DDoS** | AWS Shield or Cloudflare |
| **Secrets** | HashiCorp Vault |
| **SAST** | Checkmarx or SonarQube |
| **DAST** | OWASP ZAP or Burp Suite |
| **SCA** | Snyk or Dependabot |
| **Container Scan** | Trivy or Snyk |
| **Pen Test** | Annual + post-release |

---

## Why Not Microservices (For MVP)?

**Decision:** Modular monolith for MVP, with clear boundaries.

**Reasoning:**
- Faster time-to-market
- Simpler deployment
- Easier local dev
- Less operational complexity
- Can extract services later (screening is a candidate)

**Path to microservices:** As load grows, extract hot paths (screening, notifications) into separate services. The modular monolith design makes this easy — each module has clear API boundaries.

---

## Decision: Build vs. Buy

This is a major open question (OQ-1) for the steering committee. Key vendor options to consider:

| Vendor | Strengths | Weaknesses |
|--------|-----------|------------|
| **Pega KYC** | Mature, deep workflow, low-code | Expensive, vendor lock-in, slower customization |
| **Fenergo** | Strong in PB, regulatory updates | Expensive, less flexible UI |
| **Theta Lake** | Strong compliance | Smaller scale |
| **NICE Actimize** | Comprehensive | Heavy, complex |
| **In-house build** | Full control, HSBC-specific | Longer time, more risk |

**Recommendation:** Evaluate 2–3 vendors in parallel with a build approach. Decision based on:
- Time to value
- Total cost of ownership (5 years)
- Customization flexibility
- Vendor financial stability
- Implementation partner ecosystem

---

*See [`integrations.md`](./integrations.md) for integration specs.*
