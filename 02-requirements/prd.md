# Product Requirements Document (PRD)

**Document ID:** PRD-KYC-PB-001
**Version:** 0.1 (Draft)
**Status:** For Stakeholder Review
**Owner:** Product Owner — Private Banking Onboarding

---

## 1. Background

HSBC Private Bank requires a modern, role-based KYC workflow application to replace its current fragmented KYC process. This PRD defines the functional and non-functional requirements for the MVP.

## 2. Scope

### 2.1 In Scope
- New client KYC initiation
- Periodic KYC review (annual / event-driven)
- CDD and EDD data capture
- Document upload, classification, and verification
- Sanctions / PEP / Adverse Media screening integration
- 3-stage approval workflow: RM → CLM → CS
- Reject / Return / Escalation paths
- Role-based dashboards, SLA tracking, and notifications
- Immutable audit trail
- Multi-jurisdiction rule packs (HK, SG, UK, CH)
- Reporting and analytics
- Salesforce CRM integration (read client data, write KYC status)
- Document Management System (DMS) integration

### 2.2 Out of Scope (MVP)
- AML transaction monitoring
- Account opening
- Tax reporting (FATCA/CRS)
- Client-facing onboarding portal
- Mobile native apps
- AI-driven risk scoring
- KYC for entity clients beyond simple structures (complex trusts/corporate structures — Phase 2)

## 3. Personas

| Persona | Goal | Frustration |
|---------|------|-------------|
| **RM** | Onboard clients quickly, track case status | Doesn't know where case is, rework, chasing CLM |
| **CLM Officer** | Review cases efficiently, ensure quality | Inconsistent RM submissions, manual screening |
| **CS Officer** | Final approval, seamless client handoff | Late CLM approvals, missing info |
| **Compliance Lead** | Monitor portfolio KYC risk, ensure SLA | No real-time visibility, audit pain |
| **KYC Ops Manager** | Balance workload, hit SLAs | Manual tracking, no dashboards |

## 4. Functional Requirements

### 4.1 KYC Initiation
- **FR-001:** RM can initiate a new KYC case for a prospect or existing client
- **FR-002:** System pulls client master data from Salesforce CRM
- **FR-003:** System applies jurisdiction-specific rule pack based on client's residency
- **FR-004:** RM completes dynamic CDD form (personal info, ID, address, employment, SoW, SoF)
- **FR-005:** RM uploads required documents (passport, proof of address, bank reference, etc.)
- **FR-006:** System validates form completeness and document checklist before allowing submission
- **FR-007:** RM submits case to CLM with a comment/note

### 4.2 Periodic Review
- **FR-010:** System generates a periodic review queue 90 / 60 / 30 / 7 days before due date
- **FR-011:** System pre-fills known client data (re-confirmation flow, not re-onboarding)
- **FR-012:** RM confirms or updates information, attaches new documents if any
- **FR-013:** System flags any "trigger events" (e.g., large transaction spike, address change) requiring enhanced review

### 4.3 CLM Review
- **FR-020:** CLM officer sees assigned cases in a worklist
- **FR-021:** System auto-runs screening (sanctions, PEP, adverse media) on submission to CLM
- **FR-022:** Screening results are displayed with hit/miss indicators and source links
- **FR-023:** CLM officer reviews documents, verifies identity (e.g., via Veriff/Onfido integration)
- **FR-024:** CLM officer assigns a risk rating (Low / Medium / High) — system may suggest but CLM confirms
- **FR-025:** CLM officer can: ✅ Approve → forward to CS, ↩️ Return to RM (with reason), ❌ Reject (terminate case), ⬆️ Escalate to CLM Team Lead (for High risk or threshold cases)
- **FR-026:** All CLM actions are recorded with timestamp, user, reason, and attachments

### 4.4 CS Final Approval
- **FR-030:** CS officer sees cases approved by CLM
- **FR-031:** CS officer performs final compliance check (sanity check, completeness, regulatory attestation)
- **FR-032:** CS officer can: ✅ Approve (onboard), ↩️ Return to CLM (with reason), ❌ Reject
- **FR-033:** On approval, system writes KYC status back to Salesforce CRM
- **FR-034:** System triggers downstream onboarding tasks (e.g., account opening request via existing workflow)

### 4.5 Reject / Return / Escalate
- **FR-040:** Any stage can return the case to the previous stage with mandatory reason
- **FR-041:** RM/CLM/CS sees return reasons in their queue
- **FR-042:** Escalation paths configurable per jurisdiction (e.g., High risk → Team Lead → Compliance)
- **FR-043:** Bulk actions supported for CLM (e.g., approve 10 similar low-risk renewals)

### 4.6 Document Management
- **FR-050:** Drag-and-drop upload, multi-file, max 25 MB per file
- **FR-051:** Supported formats: PDF, JPG, PNG, TIFF, DOCX
- **FR-052:** Virus scan on upload (ClamAV or equivalent)
- **FR-053:** Documents stored encrypted in DMS, with metadata (uploader, case, doc type, expiry)
- **FR-054:** Document expiry tracking (e.g., passport expiry triggers periodic review)
- **FR-055:** Version control — re-uploads create new versions, old versions retained
- **FR-056:** OCR on uploaded documents to auto-extract ID data (e.g., passport number, DOB)

### 4.7 Screening
- **FR-060:** On case submission, system calls screening API (vendor TBD)
- **FR-061:** Screening includes: Sanctions (OFAC, UN, EU, HMT), PEP (global lists), Adverse Media
- **FR-062:** Screening results include match score, list source, date, and recommendation
- **FR-063:** CLM officer must disposition each match (True Match / False Positive) before proceeding
- **FR-064:** All match dispositions are auditable

### 4.8 Notifications
- **FR-070:** Email + in-app notification on case assignment, return, approval, rejection
- **FR-071:** Daily digest for KYC Ops Manager (overdue cases, SLA breaches)
- **FR-072:** Configurable per-user notification preferences

### 4.9 Dashboards
- **FR-080:** RM dashboard: my cases, status, pending actions, SLA countdown
- **FR-081:** CLM dashboard: assigned cases, screening hits, queue depth, throughput
- **FR-082:** CS dashboard: cases awaiting final approval, recent decisions
- **FR-083:** Manager dashboard: team workload, SLA compliance, bottleneck analysis
- **FR-084:** Compliance dashboard: portfolio KYC status, overdue reviews, risk distribution
- **FR-085:** All dashboards support filtering by jurisdiction, RM, risk rating, date

### 4.10 Reporting
- **FR-090:** Pre-built reports: SLA compliance, cycle time, rework rate, screening hit rate
- **FR-091:** Ad-hoc report builder for compliance analysts
- **FR-092:** Export to PDF, Excel, CSV
- **FR-093:** Scheduled report delivery via email

### 4.11 Audit Trail
- **FR-100:** Every action (view, edit, approve, return, upload, download) is logged
- **FR-101:** Log includes: user, timestamp, action, entity, before/after values
- **FR-102:** Logs are immutable (append-only, WORM storage)
- **FR-103:** Logs retained for minimum 7 years (jurisdiction-dependent)
- **FR-104:** Audit search and case timeline visualization

### 4.12 Multi-jurisdiction
- **FR-110:** Rule pack per jurisdiction (HK, SG, UK, CH at MVP)
- **FR-111:** Rule pack includes: required fields, required documents, risk matrix, approval thresholds, SLAs
- **FR-112:** Rule pack authoring UI for compliance team (no code change needed)

## 5. Non-Functional Requirements

### 5.1 Performance
- **NFR-001:** Page load < 2 seconds (p95)
- **NFR-002:** API response < 500 ms (p95)
- **NFR-003:** Support 500 concurrent users
- **NFR-004:** Handle 10,000 active KYC cases

### 5.2 Availability
- **NFR-010:** 99.9% uptime (8.76 hours/year downtime max)
- **NFR-011:** Disaster Recovery: RPO 1 hour, RTO 4 hours
- **NFR-012:** Multi-AZ deployment

### 5.3 Security
- **NFR-020:** SSO via HSBC corporate identity (SAML / OIDC)
- **NFR-021:** MFA mandatory for all users
- **NFR-022:** RBAC with least-privilege principle
- **NFR-023:** Encryption at rest (AES-256) and in transit (TLS 1.3)
- **NFR-024:** Field-level encryption for PII (national ID, passport, DOB)
- **NFR-025:** Quarterly access review
- **NFR-026:** Pen test annually + after major releases
- **NFR-027:** All access logged

### 5.4 Compliance
- **NFR-030:** GDPR / PDPA compliant (consent, right to erasure where applicable, DPO appointed)
- **NFR-031:** Data residency per jurisdiction (HK clients → HK, EU clients → EU)
- **NFR-032:** Audit trail retention: 7 years minimum
- **NFR-033:** WORM storage for audit logs
- **NFR-034:** Right to audit support

### 5.5 Scalability
- **NFR-040:** Horizontally scalable (stateless app tier)
- **NFR-041:** Database sharding strategy defined for 1M+ cases
- **NFR-042:** Async processing for screening (don't block UI)

### 5.6 Usability
- **NFR-050:** Responsive web (desktop primary, tablet supported)
- **NFR-051:** WCAG 2.1 AA accessibility
- **NFR-052:** Multi-language support (English, Traditional Chinese, Simplified Chinese at MVP)
- **NFR-053:** Maximum 3 clicks to perform common actions

### 5.7 Maintainability
- **NFR-060:** Modular monolith or microservices (architectural decision pending)
- **NFR-061:** Infrastructure as Code (Terraform)
- **NFR-062:** CI/CD with automated tests (unit, integration, e2e)
- **NFR-063:** Code coverage > 80%
- **NFR-064:** Open API spec published internally

### 5.8 Integration
- **NFR-070:** REST APIs (OpenAPI 3.0)
- **NFR-071:** Async messaging (Kafka / SQS / Service Bus) for event-driven flows
- **NFR-072:** Webhooks for downstream systems
- **NFR-073:** Idempotency keys for all write APIs

## 6. Acceptance Criteria

The MVP is considered complete when:
1. ✅ All FRs in scope implemented and tested
2. ✅ All NFRs verified via performance / security / accessibility testing
3. ✅ 4 jurisdictions live with their respective rule packs
4. ✅ Pilot run with 50 live cases across 2 markets
5. ✅ UAT sign-off from RM, CLM, CS, Compliance leads
6. ✅ Internal audit walkthrough passed
7. ✅ InfoSec pen test passed with no critical findings
8. ✅ DPO approval obtained

## 7. Dependencies

| Dependency | Owner | Required Date |
|-----------|-------|---------------|
| Salesforce CRM API access | IT CRM Team | Month 1 |
| Screening vendor contract | Procurement | Month 1 |
| DMS access (OpenText/SharePoint) | IT DMS Team | Month 2 |
| SSO integration | IT IAM Team | Month 2 |
| Compliance rule pack sign-off | Compliance | Month 3 |
| Cloud/on-prem decision | CIO | Month 1 |

## 8. Open Questions

| # | Question | Owner |
|---|---------|-------|
| OQ-1 | Build vs. Buy (consider vendors: Pega, Fenergo, Theta Lake) | Steering Committee |
| OQ-2 | Single multi-tenant or per-market deployment? | Architecture |
| OQ-3 | Onboard entity clients in MVP? (corporate, trust, fund) | Product / Compliance |
| OQ-4 | Integrate with HSBC Group KYC platform or stand-alone? | Group CTO |
| OQ-5 | Voice/chatbot support for RMs? | UX / Product |

---

*See [`requirements-checklist.md`](./requirements-checklist.md) for the traceability matrix.*
