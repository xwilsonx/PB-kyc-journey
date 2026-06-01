# Project Overview

## Vision

> *"Make HSBC Private Bank's KYC process the fastest, most compliant, and most trusted in private banking — by 2028."*

## Mission

Deliver a unified, role-based KYC workflow platform that enables Relationship Managers, Client Lifecycle Management, and Client Service teams to onboard and review HNW/UHNW clients with **speed, accuracy, and full regulatory compliance**.

---

## Problem Statement

HSBC Private Bank's KYC process is a critical control for AML/CTF compliance and a major client-experience touchpoint. However, the current state is characterized by:

### 1. Fragmented Process
- KYC cases tracked in **email threads, Excel trackers, and shared drives**
- No single system of record
- Frequent lost cases and missed hand-offs

### 2. Long Cycle Times
- New HNW client onboarding takes **14–28 days** end-to-end
- Periodic reviews often delayed by **3–6 months**
- UHNW complex cases can stretch to **60+ days**

### 3. Compliance Risk
- Inconsistent CDD/EDD depth across markets
- Periodic KYC review backlog (15–20% of book overdue in some markets)
- Manual evidence gathering for audit takes weeks
- Recent regulatory fines in the industry ($1B+) highlight exposure

### 4. Poor Visibility
- RMs do not know where their case is in the pipeline
- Compliance cannot see portfolio-level KYC risk
- Management has no real-time SLA tracking

### 5. Inefficient Rework
- 30% of cases are returned at CLM stage for missing docs or weak SoW
- No guided data capture → RMs submit incomplete applications

---

## Goals & Non-Goals

### Goals
| # | Goal | Measure |
|---|------|---------|
| G1 | Reduce onboarding cycle time | 14–28 days → 5–7 days |
| G2 | Reduce rework rate | 30% → < 5% |
| G3 | Improve periodic review on-time rate | 60% → 95% |
| G4 | Provide real-time case visibility | 100% of cases in dashboard |
| G5 | Achieve zero critical audit findings on KYC | Zero P1 findings in internal audit |
| G6 | Improve RM and client experience | RM NPS > 50, Client NPS > 70 |
| G7 | Enable jurisdiction-specific KYC rules | 4 markets at MVP, 10+ by year 2 |

### Non-Goals (MVP)
- ❌ Replacing the CRM (Salesforce) — integration only
- ❌ Replacing the core banking system
- ❌ Replacing AML transaction monitoring
- ❌ Building a client-facing portal
- ❌ Tax reporting (FATCA/CRS) — separate workflow
- ❌ AI-driven risk scoring (future scope)

---

## Target Users

### Primary
1. **Relationship Manager (RM)** — Initiates and tracks KYC cases
2. **Client Lifecycle Management (CLM) Officer** — Reviews, verifies, risk-rates
3. **Client Service (CS) Officer** — Final approval and onboarding coordination
4. **Compliance Officer** — Oversight, escalation, audit support
5. **Team Lead / Approver** — Approval authority above individual contributor (e.g., CLM Team Lead for high-risk cases)

### Secondary
6. **Head of Private Banking** — Strategic dashboards
7. **Internal Audit** — Read-only audit trail access
8. **IT / Engineering** — System administration
9. **KYC Operations Manager** — Workload balancing, SLA monitoring

---

## Success Criteria

The project is considered **successful** when, 12 months post-launch:

- ✅ 95% of KYC cases processed within target SLA
- ✅ 80% of periodic reviews completed on time
- ✅ < 5% rework rate
- ✅ Zero P1 audit findings related to KYC traceability
- ✅ RMs self-serve case status 80% of the time (no email/phone chasing)
- ✅ All 4 pilot markets live with jurisdiction-specific rule packs
- ✅ Positive ROI vs. status quo (measured by reduced ops cost + reduced regulatory exposure)

---

## Assumptions

1. HSBC will provide SSO integration with existing employee directory
2. Salesforce CRM is the source of truth for client master data
3. Screening vendor (Refinitiv/Dow Jones/ComplyAdvantage) contract is in place or obtainable
4. Document storage (e.g., OpenText, SharePoint) exists and can be integrated
5. Cloud or on-prem deployment decision made by CIO/CISO
6. Dedicated Compliance SME available part-time for rule pack authoring
7. Pilot markets (HK, SG, UK, CH) have stable KYC rules for 12 months post-launch

---

## Constraints

1. **Regulatory:** Must comply with HKMA, MAS, FCA, FINMA, FATF, Wolfsberg
2. **Data residency:** KYC data must be stored in-region (e.g., HK clients → HK data center)
3. **Audit:** All actions must be logged immutably for minimum 7 years
4. **Security:** PII encryption at rest (AES-256) and in transit (TLS 1.3)
5. **Access:** RBAC with quarterly access reviews
6. **Legacy:** Must integrate with existing CRM, core banking, screening, and document management
7. **Budget:** TBD — subject to steering committee approval
8. **Timeline:** MVP in 9 months from kickoff

---

*See [`executive-summary.md`](./executive-summary.md) for the executive one-pager.*
