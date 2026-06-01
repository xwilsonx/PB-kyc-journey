# Feature Prioritization Rationale

This document explains *why* each priority level was assigned, using a simple value vs. effort framework.

## Prioritization Framework

Each feature is scored on three dimensions:
- **Value (V):** Business value (1–5)
- **Effort (E):** Implementation effort in person-weeks (1–13+)
- **Risk (R):** Compliance or operational risk if NOT delivered (1–5)

**Priority = (V × R) / E**

- **M (Must):** Score ≥ 5 OR V=5 AND R≥4
- **S (Should):** Score 2–5
- **C (Could):** Score 1–2
- **W (Won't):** Out of scope / explicitly deferred

---

## Top 10 Most Critical "Must Haves"

| Rank | Feature | Reason |
|------|---------|--------|
| 1 | 3-stage approval workflow (RM → CLM → CS) | Core product — without this, no KYC |
| 2 | Immutable audit log | Regulatory non-negotiable |
| 3 | CDD form + document upload | Without data capture, no KYC |
| 4 | Sanctions/PEP/Adverse Media screening | Compliance red line |
| 5 | Rule pack per jurisdiction | Multi-market regulator requirement |
| 6 | Screening match disposition | Compliance and audit |
| 7 | Return / Reject / Approve with reason | Core workflow primitives |
| 8 | Salesforce CRM integration | Source of client data |
| 9 | SSO + MFA | Security baseline |
| 10 | Encryption at rest and in transit | Data protection regulation |

## Why Some "Obvious" Features Are "Should" Not "Must"

| Feature | Priority | Reason it's not "Must" |
|---------|----------|----------------------|
| Mobile native app | W | Responsive web covers 90% need at MVP |
| AI risk scoring | C | Rules-based covers MVP, AI is enhancement |
| Client self-service portal | C | RM-mediated only at MVP |
| Ad-hoc report builder | C | Pre-built reports cover 80% needs |
| SMS notifications | C | Email + in-app covers MVP |
| Vacation delegation | S | Manual handoff works for MVP, automates later |
| Bulk approve for CLM | S | One-by-one is fine for MVP, optimize later |
| Auto-routing (fast-track) | S | Manual routing works for MVP |

## Defer Rationale for "Won't Have"

| Feature | Why deferred |
|---------|-------------|
| Mobile native app | Responsive web is sufficient; native adds 30% effort for marginal value |
| Peer comparison risk benchmarking | No clear business case; need product validation first |
| A/B testing framework | Not needed at MVP; can add when optimization phase begins |

## MVP "Definition of Done"

The MVP is considered complete when:

1. ✅ All "Must have" features (96) implemented and tested
2. ✅ Pilot run with 50 live cases in 1 market (HK)
3. ✅ UAT sign-off from RM, CLM, CS, Compliance leads
4. ✅ InfoSec pen test passed
5. ✅ DPO approval
6. ✅ Operations runbook completed
7. ✅ Training materials ready
8. ✅ Support model defined
9. ✅ Roll-back plan documented

## Roadmap Implications

| Phase | Includes | Target |
|-------|----------|--------|
| **MVP (v1.0)** | All Must Haves | Q4 2026 |
| **v1.1** | Should Haves prioritized by Ops feedback | Q2 2027 |
| **v2.0** | Could Haves + new markets + AI risk scoring | Q4 2027 |
| **v3.0** | Client portal, mobile app, advanced analytics | TBD |

---

*See [`feature-list.md`](./feature-list.md) for the full feature list.*
