# Executive Summary

## Project: HSBC Private Bank — KYC Approval Workflow

**Sponsor:** Head of Private Banking Onboarding
**Target Go-Live:** Q4 2026 (pilot: Hong Kong)
**Estimated Budget:** Confidential — pending vendor/engineering scoping

---

## The Opportunity

HSBC Private Bank onboards High-Net-Worth (HNW) and Ultra-High-Net-Worth (UHNW) clients across 10+ jurisdictions. Each onboarding or periodic review requires a **KYC (Know Your Customer)** cycle that involves:

- Identity & address verification
- Source of Wealth (SoW) and Source of Funds (SoF) validation
- Sanctions, PEP (Politically Exposed Persons), and adverse media screening
- Risk-based Customer Due Diligence (CDD / EDD)
- Multi-level approval

Today, this process is **fragmented across email, Excel trackers, shared drives, and PDFs**, leading to:

- ⏱️ Average onboarding cycle of **14–28 days** (industry benchmark: 5–7 days)
- 📉 30% of cases require re-work due to missing/incomplete information
- ⚠️ Periodic review backlog (some clients overdue by 12+ months)
- 💸 Regulatory exposure: multi-million dollar AML fines have hit the industry in recent years

---

## The Solution

A **role-based workflow platform** that:

1. **Standardizes** KYC data capture with intelligent, jurisdiction-aware forms
2. **Routes** cases through a configurable, gated approval pipeline (RM → CLM → CS)
3. **Automates** screening (sanctions, PEP, adverse media) via 3rd-party APIs
4. **Tracks** every action in an immutable audit trail
5. **Measures** SLAs, escalates breaches, and provides real-time dashboards
6. **Integrates** with downstream account opening, CRM (Salesforce), and core banking

---

## Business Outcomes (12-Month Targets)

| Metric | Today | Target |
|--------|-------|--------|
| Onboarding cycle time | 14–28 days | 5–7 days |
| Rework rate | 30% | < 5% |
| Periodic review on-time completion | 60% | 95% |
| Audit evidence collection time | 2 weeks | < 1 hour |
| Client NPS at onboarding | 45 | 70+ |
| Regulatory findings (KYC/AML) | Baseline | -80% |

---

## Scope

### In Scope (MVP)
- KYC initiation (new client + periodic review)
- CDD + EDD data capture with dynamic forms
- Document upload & verification
- Sanctions/PEP/Adverse Media screening integration
- 3-stage approval workflow (RM → CLM → CS) with configurable rejection/return paths
- Role-based dashboards, notifications, and SLA tracking
- Immutable audit trail
- Reporting & analytics
- Multi-jurisdiction rule packs (HK, SG, UK, CH initially)

### Out of Scope (MVP)
- Account opening beyond KYC stage
- AML transaction monitoring (handled by existing TM system)
- Tax reporting (FATCA/CRS) — separate workflow
- Client-facing portal (internal tool only)
- Mobile native apps (responsive web only)

---

## Key Risks (Top 3)

1. **Regulatory change** — KYC rules vary by jurisdiction and change frequently. *Mitigation:* rule pack abstraction, quarterly compliance review.
2. **Integration complexity** — HSBC has 20+ legacy systems. *Mitigation:* phased integration, well-defined APIs, middleware layer.
3. **Data privacy** — KYC data is highly sensitive PII. *Mitigation:* encryption at rest/transit, RBAC, data residency controls, DPO sign-off.

---

## Decision Required

| Question | Owner | Decision Date |
|----------|-------|---------------|
| Build vs. Buy? | Head of PB + CIO | TBD |
| Pilot market | Head of PB | TBD |
| Vendor for screening (Refinitiv / Dow Jones / ComplyAdvantage) | Compliance | TBD |
| Tech stack preference (cloud / on-prem) | CIO + CISO | TBD |

---

*See [`../02-requirements/prd.md`](../02-requirements/prd.md) for full Product Requirements Document.*
