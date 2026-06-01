# Feature Breakdown

This document lists all features in the KYC workflow application, prioritized using **MoSCoW** (Must / Should / Could / Won't).

## Priority Legend
- **M (Must have):** Non-negotiable for MVP. Without this, the product cannot launch.
- **S (Should have):** Important but MVP can launch without it. Target for v1.1.
- **C (Could have):** Nice to have. Target for v2.0+.
- **W (Won't have):** Explicitly out of scope for this product.

---

## 1. KYC Case Management

| ID | Feature | Priority | Notes |
|----|---------|----------|-------|
| F-CM-001 | Initiate new KYC case (from prospect or existing client) | M | |
| F-CM-002 | Initiate periodic KYC review | M | |
| F-CM-003 | Pre-fill CDD form from Salesforce CRM | M | |
| F-CM-004 | Dynamic CDD form (jurisdiction-aware fields) | M | |
| F-CM-005 | Document upload (drag-and-drop, multi-file) | M | |
| F-CM-006 | Document checklist (per jurisdiction, per risk) | M | |
| F-CM-007 | Save case as draft | M | |
| F-CM-008 | Submit case to next stage | M | |
| F-CM-009 | Cancel own draft (with reason) | M | |
| F-CM-010 | View case detail (single page) | M | |
| F-CM-011 | View case timeline (audit history) | M | |
| F-CM-012 | Re-open closed case (admin only) | S | |
| F-CM-013 | Duplicate case detection | S | When starting a new case for an existing client, warn |
| F-CM-014 | Linked cases (joint accounts, related entities) | S | |
| F-CM-015 | Bulk actions (e.g., bulk approve for CLM) | S | |
| F-CM-016 | Case comments / chat thread | C | Beyond basic notes |
| F-CM-017 | @mention in comments | C | |
| F-CM-018 | Client portal for self-service data entry | C | Phase 2 |
| F-CM-019 | Mobile native app | W | Responsive web only at MVP |

## 2. Approval Workflow

| ID | Feature | Priority | Notes |
|----|---------|----------|-------|
| F-AW-001 | 3-stage workflow (RM → CLM → CS) | M | |
| F-AW-002 | Return to previous stage (with reason) | M | |
| F-AW-003 | Reject case (terminal) | M | |
| F-AW-004 | Escalate to CLM Team Lead | M | |
| F-AW-005 | Approve at each stage | M | |
| F-AW-006 | Configurable workflow per jurisdiction | M | Rule pack driven |
| F-AW-007 | CLM Team Lead decision authority | M | |
| F-AW-008 | Auto-routing of simple cases (fast-track) | S | |
| F-AW-009 | Multi-level escalation (CLM Lead → Compliance → Head PB) | S | |
| F-AW-010 | Parallel approval (e.g., Compliance + CLM simultaneously) | C | |
| F-AW-011 | Conditional approvals (e.g., conditional on document refresh) | S | |
| F-AW-012 | Delegation (RM on leave, cases auto-reroute) | S | |
| F-AW-013 | Vacation/out-of-office handling | S | |
| F-AW-014 | Custom workflow builder (no-code) | C | Long term |

## 3. Risk Rating & Assessment

| ID | Feature | Priority | Notes |
|----|---------|----------|-------|
| F-RR-001 | Manual risk rating (Low / Medium / High) | M | |
| F-RR-002 | System-suggested risk rating (rules-based) | S | |
| F-RR-003 | Risk matrix editor (Compliance) | M | |
| F-RR-004 | Risk override (CLM Lead or Compliance only) | M | |
| F-RR-005 | Risk rationale mandatory | M | |
| F-RR-006 | Risk recalculation on profile change | S | |
| F-RR-007 | AI-driven risk scoring | C | Future scope |
| F-RR-008 | Peer comparison risk benchmarking | W | Out of scope |

## 4. Screening

| ID | Feature | Priority | Notes |
|----|---------|----------|-------|
| F-SC-001 | Auto-trigger screening on submission to CLM | M | |
| F-SC-002 | Sanctions screening (OFAC, UN, EU, etc.) | M | |
| F-SC-003 | PEP screening | M | |
| F-SC-004 | Adverse media screening | M | |
| F-SC-005 | Display screening results with match details | M | |
| F-SC-006 | Disposition each match (True/False) | M | |
| F-SC-007 | Re-screen on trigger event | M | |
| F-SC-008 | Re-screen on periodic review | M | |
| F-SC-009 | Bulk portfolio re-screen | S | |
| F-SC-010 | Match similarity scoring (fuzzy matching) | S | |
| F-SC-011 | Multi-vendor screening (parallel) | C | |
| F-SC-012 | Screening history per client | M | Audit |
| F-SC-013 | Vendor-agnostic screening adapter | M | Allows vendor swap |
| F-SC-014 | Manual screening (when API fails) | S | |

## 5. Document Management

| ID | Feature | Priority | Notes |
|----|---------|----------|-------|
| F-DM-001 | Drag-and-drop file upload | M | |
| F-DM-002 | Multi-file upload | M | |
| F-DM-003 | File size limit (25 MB) | M | |
| F-DM-004 | Supported formats (PDF, JPG, PNG, TIFF, DOCX) | M | |
| F-DM-005 | Virus scan on upload | M | |
| F-DM-006 | Encrypted storage | M | |
| F-DM-007 | Document classification (auto-detect doc type) | S | |
| F-DM-008 | OCR for ID documents | C | |
| F-DM-009 | Document expiry tracking | S | |
| F-DM-010 | Document version control | M | |
| F-DM-011 | Document download (with audit log) | M | |
| F-DM-012 | Document preview (PDF, image) | M | |
| F-DM-013 | Document annotations / markups | C | |
| F-DM-014 | DMS integration (OpenText / SharePoint) | M | |
| F-DM-015 | Watermarking sensitive docs | S | |

## 6. Identity Verification

| ID | Feature | Priority | Notes |
|----|---------|----------|-------|
| F-IV-001 | Manual ID verification (CLM checks) | M | |
| F-IV-002 | Vendor integration (Veriff / Onfido / Jumio) | S | |
| F-IV-003 | Liveness check | C | Phase 2 (client portal) |
| F-IV-004 | Biometric match | C | Phase 2 |
| F-IV-005 | Document authenticity check (vendor) | S | |

## 7. Notifications

| ID | Feature | Priority | Notes |
|----|---------|----------|-------|
| F-NT-001 | Email notifications | M | |
| F-NT-002 | In-app notifications | M | |
| F-NT-003 | Notification center (in-app bell) | M | |
| F-NT-004 | Notification preferences | S | |
| F-NT-005 | Daily digest email | S | |
| F-NT-006 | SMS notifications (critical only) | C | |
| F-NT-007 | Mobile push notifications | W | Phase 3 |
| F-NT-008 | Slack/Teams integration | C | |
| F-NT-009 | Localization (en, zh-HK, zh-CN) | M | |

## 8. Dashboards

| ID | Feature | Priority | Notes |
|----|---------|----------|-------|
| F-DB-001 | RM dashboard (my cases) | M | |
| F-DB-002 | CLM dashboard (queue, throughput) | M | |
| F-DB-003 | CS dashboard (pending approvals) | M | |
| F-DB-004 | Manager dashboard (team workload, SLA) | S | |
| F-DB-005 | Compliance dashboard (portfolio KYC risk) | M | |
| F-DB-006 | Head of PB dashboard (strategic) | S | |
| F-DB-007 | Dashboard filters (jurisdiction, RM, risk, date) | M | |
| F-DB-008 | Customizable dashboard widgets | C | |
| F-DB-009 | Real-time updates (WebSocket) | S | |
| F-DB-010 | SLA countdown timer on cases | M | |

## 9. Reporting & Analytics

| ID | Feature | Priority | Notes |
|----|---------|----------|-------|
| F-RP-001 | Pre-built SLA report | M | |
| F-RP-002 | Pre-built cycle time report | M | |
| F-RP-003 | Pre-built rework rate report | M | |
| F-RP-004 | Pre-built screening hit rate report | M | |
| F-RP-005 | Export to PDF, Excel, CSV | M | |
| F-RP-006 | Scheduled report delivery | C | |
| F-RP-007 | Ad-hoc report builder | C | |
| F-RP-008 | Risk distribution report | S | |
| F-RP-009 | Jurisdiction comparison report | S | |
| F-RP-010 | Audit evidence package export | M | |
| F-RP-011 | Drill-down from report to case | S | |
| F-RP-012 | Embedded BI (Power BI / Tableau) | C | |

## 10. Audit & Compliance

| ID | Feature | Priority | Notes |
|----|---------|----------|-------|
| F-AU-001 | Immutable audit log (all actions) | M | |
| F-AU-002 | Audit log retention (7 years) | M | |
| F-AU-003 | WORM storage for audit logs | M | |
| F-AU-004 | Audit log search | M | |
| F-AU-005 | Audit timeline visualization | M | |
| F-AU-006 | Audit evidence package (zip export) | M | |
| F-AU-007 | Regulatory exam workspace | S | |
| F-AU-008 | Quality control sampling tool | S | |
| F-AU-009 | Officer performance metrics | S | |
| F-AU-010 | Compliance override audit trail | M | |

## 11. Rule Pack Management

| ID | Feature | Priority | Notes |
|----|---------|----------|-------|
| F-RP-100 | Rule pack per jurisdiction (HK, SG, UK, CH) | M | |
| F-RP-101 | Required fields per stage | M | |
| F-RP-102 | Required documents per stage | M | |
| F-RP-103 | Risk matrix per jurisdiction | M | |
| F-RP-104 | Approval thresholds | M | |
| F-RP-105 | SLAs per stage and risk | M | |
| F-RP-106 | Escalation paths per jurisdiction | M | |
| F-RP-107 | Notification templates per jurisdiction | S | |
| F-RP-108 | Rule pack versioning | M | |
| F-RP-109 | Rule pack authoring UI (no-code) | S | |
| F-RP-110 | Effective dating of rule packs | M | |
| F-RP-111 | Rule pack test sandbox | C | |
| F-RP-112 | Compliance sign-off workflow | M | |

## 12. Integrations

| ID | Feature | Priority | Notes |
|----|---------|----------|-------|
| F-INT-001 | Salesforce CRM (read client, write KYC status) | M | |
| F-INT-002 | Screening vendor (Refinitiv / Dow Jones / ComplyAdvantage) | M | |
| F-INT-003 | Document Management System (DMS) | M | |
| F-INT-004 | HSBC corporate SSO (SAML/OIDC) | M | |
| F-INT-005 | Email (SMTP) | M | |
| F-INT-006 | Identity verification vendor | S | |
| F-INT-007 | Account opening system (downstream) | M | |
| F-INT-008 | HR / AD for user provisioning | M | |
| F-INT-009 | AML transaction monitoring (read trigger events) | S | |
| F-INT-010 | Regulatory reporting system | C | |
| F-INT-011 | Webhook out to other systems | S | |
| F-INT-012 | Real-time event stream (Kafka / SQS) | S | |

## 13. Administration

| ID | Feature | Priority | Notes |
|----|---------|----------|-------|
| F-AD-001 | User management (IT admin) | M | |
| F-AD-002 | Role assignment via AD groups | M | |
| F-AD-003 | System configuration UI | M | |
| F-AD-004 | Integration configuration | S | |
| F-AD-005 | Holiday calendar management | M | |
| F-AD-006 | Working hours per jurisdiction | M | |
| F-AD-007 | Audit log access (admin) | M | |
| F-AD-008 | Database backup / restore | M | Ops |
| F-AD-009 | Feature flags | S | |
| F-AD-010 | System health dashboard | M | Ops |
| F-AD-011 | Error log viewer | S | Ops |

## 14. Cross-Cutting

| ID | Feature | Priority | Notes |
|----|---------|----------|-------|
| F-CC-001 | Responsive web design (desktop, tablet) | M | |
| F-CC-002 | Accessibility (WCAG 2.1 AA) | M | |
| F-CC-003 | Multi-language (en, zh-HK, zh-CN) | M | |
| F-CC-004 | Time zone handling (per jurisdiction) | M | |
| F-CC-005 | Currency handling (for thresholds) | M | |
| F-CC-006 | Performance monitoring (APM) | M | |
| F-CC-007 | Error tracking (Sentry etc.) | M | |
| F-CC-008 | A/B testing framework | C | |
| F-CC-009 | In-app help / tooltips | S | |
| F-CC-010 | User onboarding tutorial | S | |
| F-CC-011 | Training mode (sandbox) | S | |
| F-CC-012 | Search (case, client, document) | M | |

---

## MVP Feature Summary

| Category | Total | M | S | C | W |
|----------|-------|---|---|---|---|
| Case Management | 19 | 12 | 4 | 2 | 1 |
| Approval Workflow | 14 | 7 | 6 | 1 | 0 |
| Risk Rating | 8 | 4 | 2 | 1 | 1 |
| Screening | 14 | 8 | 4 | 1 | 0 |
| Document Management | 15 | 9 | 4 | 1 | 0 |
| Identity Verification | 5 | 1 | 2 | 2 | 0 |
| Notifications | 9 | 3 | 2 | 3 | 1 |
| Dashboards | 10 | 5 | 3 | 1 | 0 |
| Reporting | 12 | 5 | 3 | 3 | 0 |
| Audit & Compliance | 10 | 6 | 3 | 0 | 0 |
| Rule Pack Mgmt | 12 | 8 | 3 | 1 | 0 |
| Integrations | 12 | 6 | 3 | 1 | 0 |
| Administration | 11 | 7 | 3 | 0 | 0 |
| Cross-Cutting | 12 | 5 | 4 | 1 | 0 |
| **Total** | **181** | **96** | **51** | **18** | **3** |

**MVP (Must Have):** 96 features
**Target v1.1 (Should Have):** 51 features
**Future (Could Have):** 18 features

---

*See [`feature-prioritization.md`](./feature-prioritization.md) for the prioritization rationale.*
