# HSBC Private Bank — KYC Approval Workflow

> **Codename:** `kyc-flow-pb`
> **Domain:** Private Banking / Onboarding & Client Lifecycle
> **Document Status:** v0.1 — Draft for Stakeholder Review
> **Last Updated:** 2026-06-01

---

## 1. What is this?

A web-based KYC (Know Your Customer) workflow application for **HSBC Private Bank** that digitizes and orchestrates the end-to-end client onboarding and periodic KYC review process. The application routes a KYC case through a structured, role-based approval pipeline:

```
Relationship Manager (RM)
        ↓
Client Lifecycle Management (CLM)
        ↓
Client Service (CS)
        ↓
[ Onboarded / Periodic Review Complete ]
```

The platform replaces fragmented email/Excel/manual handoffs with a single auditable system of record that satisfies HSBC's internal governance, the **Wolfsberg Group KYC standards**, **FATF recommendations**, and jurisdiction-specific regulations (HKMA, MAS, FCA, FINMA, etc.).

---

## 2. The Problem

| # | Pain Point | Impact |
|---|-----------|--------|
| 1 | KYC cases tracked across email, Excel, shared drives | Lost cases, no single source of truth |
| 2 | Manual handoffs between RM → CLM → CS | Long onboarding cycle (avg. 14–28 days for HNW clients) |
| 3 | No real-time visibility into case status | RM chasing CLM/CS for updates |
| 4 | Inconsistent document collection and risk scoring | Compliance gaps, audit findings |
| 5 | Weak audit trail for regulator reviews | Manual evidence collection, regulatory risk |
| 6 | Periodic KYC reviews (annually) missed | Regulatory exposure and fines |

---

## 3. The Solution

A **role-based workflow platform** that:

- Standardizes KYC data capture (CDD + EDD)
- Routes cases through configurable, role-gated approval stages
- Performs automated screening (sanctions, PEP, adverse media)
- Provides a complete immutable audit trail
- Notifies stakeholders via email/in-app at every stage transition
- Tracks SLAs and escalations
- Integrates with downstream onboarding systems

---

## 4. Folder Structure

| Folder | Purpose |
|--------|---------|
| `01-overview/` | Executive summary, problem, goals, success criteria |
| `02-requirements/` | Product Requirements Document, functional & non-functional requirements |
| `03-workflow/` | Detailed workflow diagrams, state machine, SLA matrix |
| `04-user-roles/` | RM / CLM / CS personas, permissions matrix, RACI |
| `05-features/` | Feature breakdown, MoSCoW prioritization |
| `06-user-stories/` | User stories per role, acceptance criteria |
| `07-data-model/` | Domain entities, ERD, database schema |
| `08-architecture/` | System architecture, tech stack, integration points |
| `09-api-design/` | REST API endpoints, contracts |
| `10-compliance/` | Regulatory mapping, KYC/CDD/EDD rules, data retention |
| `11-risks/` | Risk register and mitigations |
| `12-roadmap/` | Delivery phases, milestones, release plan |
| `13-metrics/` | KPIs, OKRs, success measurement |
| `14-future-scope/` | Future enhancements and out-of-scope items |

---

## 5. High-Level Workflow (At a Glance)

```
[NEW CLIENT]                      [PERIODIC REVIEW]
       │                                  │
       ▼                                  ▼
┌─────────────────┐                ┌─────────────────┐
│  RM: Initiate   │                │  RM: Trigger    │
│  KYC + CDD      │                │  Review         │
└────────┬────────┘                └────────┬────────┘
         │                                  │
         └──────────────┬───────────────────┘
                        ▼
              ┌─────────────────────┐
              │  CLM: Verify Docs   │
              │  + Risk Rating      │
              │  + Sanctions/PEP    │
              └──────────┬──────────┘
                         ▼
              ┌─────────────────────┐
              │  CS: Final Approval │
              │  + Onboard Account  │
              └──────────┬──────────┘
                         ▼
                  [APPROVED / REJECTED]
                         │
                  (with full audit trail)
```

---

## 6. Key Stakeholders

| Role | Responsibility |
|------|---------------|
| **Product Owner** | Defines vision, prioritizes backlog, accepts releases |
| **Business Sponsor** | Head of Private Banking Onboarding |
| **Compliance Lead** | Validates KYC/AML rules, sign-off on regulatory mapping |
| **Engineering Lead** | Architecture, delivery, integrations |
| **UX Designer** | Internal tool design for RM/CLM/CS users |
| **RM, CLM, CS** | End users — daily case workers |
| **Internal Audit** | Reviews audit trail and control evidence |
| **InfoSec / DPO** | Security, data privacy, access controls |

---

## 7. Quick Links

- 📄 [Executive Summary](./01-overview/executive-summary.md)
- 📋 [Product Requirements](./02-requirements/prd.md)
- 🔁 [Workflow Design](./03-workflow/approval-flow.md)
- 👥 [User Roles & Permissions](./04-user-roles/roles-and-permissions.md)
- 🧩 [Feature Breakdown](./05-features/feature-list.md)
- 📖 [User Stories](./06-user-stories/)
- 🗄️ [Data Model](./07-data-model/erd.md)
- 🏗️ [Architecture](./08-architecture/system-architecture.md)
- 🔌 [API Design](./09-api-design/endpoints.md)
- ⚖️ [Compliance Mapping](./10-compliance/regulatory-mapping.md)
- ⚠️ [Risk Register](./11-risks/risk-register.md)
- 🛣️ [Roadmap](./12-roadmap/delivery-plan.md)
- 📊 [Success Metrics](./13-metrics/kpis.md)
- 🚀 [Future Scope](./14-future-scope/enhancements.md)

---

## 8. Status

| Phase | Status |
|-------|--------|
| Discovery & Requirements | 🟡 In Progress |
| Architecture & Data Model | ⚪ Not Started |
| UI/UX Design | ⚪ Not Started |
| MVP Build | ⚪ Not Started |
| Pilot (1 market) | ⚪ Not Started |
| Rollout | ⚪ Not Started |

---

*This product folder is a living document. Contributions from all stakeholders are welcome. Please follow the established numbering and naming conventions when adding new files.*
