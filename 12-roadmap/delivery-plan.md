# Delivery Plan & Roadmap

This document defines the delivery plan for the KYC workflow application — from project kickoff to full rollout.

## 1. Timeline Overview

**Total Duration:** ~15 months (kickoff to full rollout)
- Phase 0: Discovery & Setup — 1 month
- Phase 1: Foundation — 3 months
- Phase 2: MVP Build — 5 months
- Phase 3: Pilot (1 market) — 2 months
- Phase 4: Expansion (3 more markets) — 4 months

```
2026        2027
Q2  Q3  Q4  Q1  Q2
├───┼───┼───┼───┼───┤
│P0 │P1      │P2    │P3 │P4       │
   Discovery  Build  Pilot Expansion
```

## 2. Phase Detail

### Phase 0: Discovery & Setup (Month 1)

**Duration:** 4 weeks
**Goal:** Lock foundational decisions, assemble team, validate approach

**Activities:**
| Week | Activity | Owner |
|------|---------|-------|
| 1 | Project kickoff, team onboarding | PM |
| 1 | Detailed requirements workshops | Product |
| 1-2 | Vendor evaluation (RFI) | Procurement |
| 2 | Cloud vs. on-prem decision | CIO + CISO |
| 2 | Build vs. buy decision | Steering |
| 2-3 | Architecture spike (PoC) | Engineering |
| 3 | Pilot market confirmation | Head of PB |
| 3-4 | Compliance rule pack drafting (HK) | Compliance |
| 4 | Phase 1 plan sign-off | Steering |

**Deliverables:**
- ✅ Signed-off PRD (this document)
- ✅ Architecture decision record (ADR-001 to 010)
- ✅ Build vs. buy decision
- ✅ Cloud/on-prem decision
- ✅ Pilot market selection
- ✅ Project plan
- ✅ Team assembled

**Exit Criteria:**
- All foundational decisions made
- Risks R-01, R-02, R-10 mitigated

---

### Phase 1: Foundation (Months 2–4)

**Duration:** 12 weeks
**Goal:** Build the technical foundation and integrate with key external systems

**Activities:**

**Month 2:**
- Set up infrastructure (cloud, K8s, CI/CD)
- Set up SSO integration
- Set up database (PostgreSQL, Redis, OpenSearch)
- Set up logging/monitoring
- Begin Salesforce CRM integration

**Month 3:**
- Begin screening vendor integration
- Begin DMS integration
- Build core data model
- Build user management
- Build role/permission system

**Month 4:**
- Complete Salesforce integration (read + write)
- Complete screening vendor integration
- Complete DMS integration
- Build workflow engine
- Begin UI design system
- Begin rule pack framework (compliance)

**Deliverables:**
- ✅ Infrastructure ready
- ✅ SSO, database, monitoring in place
- ✅ Salesforce integration working
- ✅ Screening integration working
- ✅ DMS integration working
- ✅ Workflow engine functional
- ✅ Rule pack framework functional
- ✅ UI design system complete

**Exit Criteria:**
- All foundational systems operational
- Tech stack validated with PoC
- Ready to build features

---

### Phase 2: MVP Build (Months 5–9)

**Duration:** 20 weeks
**Goal:** Build all 96 Must-Have features

**Sprint Plan (2-week sprints, 10 sprints):**

| Sprint | Focus | Features |
|--------|-------|----------|
| S1 (Month 5) | Case initiation, CDD form | F-CM-001 to F-CM-005 |
| S2 (Month 5) | Document upload, checklist | F-CM-005, F-DM-001 to F-DM-006 |
| S3 (Month 6) | CLM review, screening | F-CM-010, F-SC-001 to F-SC-004 |
| S4 (Month 6) | Screening disposition, risk rating | F-SC-006, F-RR-001 to F-RR-005 |
| S5 (Month 7) | Approval workflow (approve/return/reject) | F-AW-001 to F-AW-005 |
| S6 (Month 7) | Escalation, CLM Lead, remediation | F-AW-007, exception flows |
| S7 (Month 8) | CS final approval, downstream trigger | F-AW-005 (CS), integration |
| S8 (Month 8) | Dashboards, notifications | F-DB-001 to F-DB-006, F-NT-001 to F-NT-005 |
| S9 (Month 9) | Audit trail, reports, security | F-AU-001 to F-AU-006, F-RP-001 to F-RP-005 |
| S10 (Month 9) | Bug fixes, performance, accessibility, i18n | All remaining M features |

**Parallel Workstreams:**
- Compliance rule pack authoring (HK, SG, UK, CH)
- Test data and test scripts
- Documentation (user guides, runbooks)
- Training materials
- Operational readiness (runbooks, support model)

**Deliverables:**
- ✅ All 96 Must-Have features complete
- ✅ All 4 jurisdictions rule packs ready
- ✅ Test coverage > 80%
- ✅ Performance tested (load test passed)
- ✅ Security tested (pen test passed)
- ✅ Accessibility tested (WCAG AA passed)
- ✅ UAT completed (RM, CLM, CS, Compliance, Audit)
- ✅ Operations runbook complete
- ✅ Training materials ready
- ✅ Support model in place
- ✅ DPO sign-off

**Exit Criteria:**
- UAT sign-off
- All P1/P2 bugs resolved
- Compliance sign-off
- InfoSec sign-off
- DPO sign-off
- Operations ready

---

### Phase 3: Pilot (Months 10–11)

**Duration:** 8 weeks
**Goal:** Validate MVP in 1 market with real users and real cases

**Pilot Market:** Hong Kong (HKMA jurisdiction)

**Pilot Scope:**
- 50 live KYC cases (mix of new + periodic)
- All HK RMs, CLM team, CS team participate
- Real-time monitoring and feedback
- Hyper-care support (dedicated team)

**Activities:**

| Week | Activity |
|------|----------|
| 1-2 | Pilot onboarding, training, accounts setup |
| 2-6 | Run pilot cases, daily stand-ups, issue triage |
| 6-7 | User feedback, NPS survey, root cause analysis |
| 7-8 | Pilot retrospective, go/no-go decision |

**Daily Stand-ups:** Issues, bugs, feedback captured in real time

**Hyper-care Team:**
- 1 Product Owner
- 1 Engineering Lead
- 2 Engineers (on-call rotation)
- 1 Compliance SME
- 1 IT support

**Success Criteria:**
- All 50 cases processed
- SLA compliance > 90%
- Rework rate < 10%
- No critical defects
- User NPS > 30
- Zero P1 audit findings

**Go / No-Go Decision (Steering Committee):**
- **Go:** Expand to next market
- **Conditional Go:** Fix issues, then expand
- **No-Go:** Major rework needed, re-pilot

**Rollback Criteria:**
- Critical security or data integrity issue
- > 3 P1 defects in pilot
- User NPS < 0
- Compliance veto

**Deliverables:**
- ✅ 50 cases processed successfully
- ✅ Pilot retrospective report
- ✅ Go/no-go decision
- ✅ Lessons learned applied to expansion

---

### Phase 4: Expansion (Months 12–15)

**Duration:** 16 weeks
**Goal:** Expand to 3 more markets and reach full rollout

**Expansion Sequence:**
| Months | Markets | Reason for Order |
|--------|---------|------------------|
| 12-13 | Singapore (MAS) | APAC, similar to HK, fastest learning |
| 14 | United Kingdom (FCA) | Different regulator, English language, GDPR/UK GDPR |
| 15 | Switzerland (FINMA) | Strictest, data residency, banking secrecy |

**Per-Market Activities (4 weeks each):**
- Week 1: Local config (rule pack, holidays, language)
- Week 1: Local user provisioning
- Week 2: Training (local market)
- Week 2-4: Soft launch (parallel with old system)
- Week 4: Cutover (full switch)
- Week 4+: Hyper-care (2 weeks)

**Per-Market Deliverables:**
- Rule pack signed off (local compliance)
- User training complete
- Local integration tested (e.g., local screening vendor if different)
- Soft launch successful
- Cutover complete
- Post-cutover review

**Full Rollout Deliverables (end of Month 15):**
- ✅ All 4 markets live
- ✅ All users onboarded (500+ RMs, 100+ CLM, 80+ CS)
- ✅ All existing cases in new system
- ✅ All periodic review backlog cleared
- ✅ Hyper-care ended
- ✅ BAU operations handed over to KYC Ops Manager

---

## 3. Resource Plan

### Team Composition (Peak)

| Role | Count | Phase |
|------|-------|-------|
| Product Owner | 1 | All |
| Engineering Lead | 1 | All |
| Senior Engineers (backend) | 3-4 | P1-P4 |
| Senior Engineers (frontend) | 2-3 | P1-P4 |
| DevOps / SRE | 1-2 | P1-P4 |
| QA Engineers | 2 | P2-P4 |
| UX Designer | 1 | P1-P2 |
| Compliance SME | 1-2 | All |
| Security / InfoSec | 0.5 FTE | P1-P4 |
| Project Manager | 1 | All |
| **Total** | **~15** | |

Plus:
- IT support (CRM, IAM, DMS) — 0.5 FTE each
- Implementation partner — variable, augmenting team

### Budget Estimate (TBD)

| Category | Estimate (USD) | Notes |
|----------|----------------|-------|
| Personnel (15 FTE × 15 months × avg cost) | $3.5M | |
| Cloud infrastructure | $300K | Annual run rate |
| Vendor licenses (screening, monitoring) | $500K | Annual |
| Implementation partner | $1M | Risk-dependent |
| Training & change management | $200K | |
| Contingency (15%) | $800K | |
| **Total (estimate)** | **~$6.3M** | |

**ROI:** Estimated annual benefit of $4M (reduced ops, reduced regulatory risk, faster onboarding) → 18-month payback.

## 4. Milestones & Gate Reviews

| # | Milestone | Date (Target) | Gate Review |
|---|-----------|---------------|-------------|
| M1 | Phase 0 complete | End Month 1 | Foundational decisions |
| M2 | Phase 1 complete (foundation) | End Month 4 | Technical readiness |
| M3 | MVP feature complete | End Month 9 | Feature readiness |
| M4 | UAT sign-off | Month 9.5 | Quality readiness |
| M5 | Pilot launch | Month 10 | Go-live readiness |
| M6 | Pilot complete | Month 11 | Pilot learnings |
| M7 | SG live | End Month 13 | First expansion |
| M8 | UK live | End Month 14 | Second expansion |
| M9 | CH live | End Month 15 | Full rollout |
| M10 | BAU handover | End Month 15 | Project closure |

**Steering Committee Reviews:** Monthly

## 5. Critical Path

The critical path items (longest dependencies):
1. Build vs. buy decision → vendor selection (R-01, R-02)
2. Cloud/on-prem decision → infra setup (R-10)
3. SSO integration → all auth-dependent features
4. Salesforce integration → client data features
5. Screening vendor integration → CLM review
6. Rule pack authoring → jurisdiction launch
7. Pilot → lessons learned → expansion

**Implication:** If any of these slip, MVP launch slips.

## 6. Dependencies

| Dependency | Provider | Required By |
|------------|----------|-------------|
| Salesforce API access | IT CRM | Month 1 |
| Screening vendor PoC | Vendor | Month 3 |
| Screening vendor contract | Vendor + Legal | Month 5 |
| DMS API access | IT DMS | Month 2 |
| SSO integration | IT IAM | Month 2 |
| Cloud account | Cloud team | Month 2 |
| Compliance rule pack sign-off (HK) | Compliance | Month 4 |
| Compliance rule pack sign-off (SG/UK/CH) | Compliance | Months 8-10 |
| Pen test | InfoSec | Month 9 |
| DPO review | DPO | Month 9 |

## 7. Post-Launch Roadmap

After full rollout (Month 16+):

### v1.1 (Months 16-19)
- Should-Have features (51 features)
- Vacation delegation
- Bulk approval
- More reports
- Performance optimization based on real usage

### v2.0 (Months 20-24)
- Entity KYC (corporate, trust, fund)
- AI-assisted risk scoring
- Ad-hoc report builder
- Identity verification vendor integration

### v3.0 (Months 25+)
- Client-facing portal
- Mobile native apps
- Advanced analytics
- Real-time event streaming for downstream

---

*See [`mvp-scope.md`](../05-features/mvp-scope.md) for MVP scope and [`../../13-metrics/kpis.md`](../../13-metrics/kpis.md) for success metrics.*
