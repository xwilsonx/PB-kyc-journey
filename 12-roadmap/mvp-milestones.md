# MVP Milestone Plan

Detailed month-by-month plan for the MVP build (Phase 2: Months 5–9).

## Sprint Cadence

- **Sprint length:** 2 weeks
- **Total sprints in MVP:** 10
- **Sprint planning:** First Monday of sprint
- **Sprint review:** Last Friday of sprint
- **Sprint retrospective:** Last Friday of sprint
- **Daily standup:** 09:00

## Sprint 1 (Month 5, Week 1-2)

**Theme:** Case Initiation & Data Capture

**Features (Story Points: 28):**
| Story | Points | Owner |
|-------|--------|-------|
| US-RM-001 Initiate new KYC | 3 | Backend + Frontend |
| US-RM-002 Complete CDD form | 5 | Frontend |
| US-RM-004 Save as draft | 2 | Frontend |
| US-RM-005 Submit to CLM | 3 | Backend |
| US-CLM-002 Review case | 3 | Frontend |
| Setup: data model, basic UI shell | 8 | All |

**Definition of Done:**
- RM can create a case, fill CDD form, save draft
- RM can submit case
- Case appears in basic CLM queue
- Unit tests passing (> 80%)
- Deployed to dev environment

**Risks:** None expected.

---

## Sprint 2 (Month 5, Week 3-4)

**Theme:** Document Management

**Features (Story Points: 32):**
| Story | Points | Owner |
|-------|--------|-------|
| US-RM-003 Upload documents | 3 | Backend + Frontend |
| US-RM-015 Add doc annotations | 2 | Frontend |
| F-DM-001 to F-DM-006 (core doc features) | 13 | Backend |
| F-DM-010 Version control | 3 | Backend |
| F-DM-012 Preview | 3 | Frontend |
| DMS integration (OpenText/SharePoint) | 8 | Backend |

**Definition of Done:**
- RM can upload documents
- Documents stored in DMS (not local)
- Virus scan works
- Documents previewable
- Version control functional

**Risks:** DMS integration complexity (R-07).

---

## Sprint 3 (Month 6, Week 5-6)

**Theme:** CLM Review + Screening

**Features (Story Points: 34):**
| Story | Points | Owner |
|-------|--------|-------|
| US-CLM-001 Worklist | 3 | Frontend |
| US-CLM-002 Review case (continued) | 3 | Frontend |
| US-CLM-003 View screening results | 3 | Frontend |
| F-SC-001 to F-SC-004 (screening) | 13 | Backend |
| F-SC-005 Display results | 3 | Frontend |
| Screening vendor integration | 8 | Backend |

**Definition of Done:**
- CLM can pick up cases
- Screening runs automatically on submission
- Results displayed
- Async processing works

**Risks:** Vendor integration issues (R-02). Testing with sandbox vendor.

---

## Sprint 4 (Month 6, Week 7-8)

**Theme:** Screening Disposition + Risk Rating

**Features (Story Points: 30):**
| Story | Points | Owner |
|-------|--------|-------|
| US-CLM-004 Dispose match | 3 | Frontend |
| US-CLM-005 Assign risk rating | 3 | Frontend |
| F-SC-006 to F-SC-008 | 8 | Backend |
| F-RR-001 to F-RR-005 | 13 | Backend |
| F-RR-004 Override | 3 | Frontend |

**Definition of Done:**
- CLM can dispose each match
- Risk rating assignable with rationale
- Override requires reason, logged
- True Match auto-escalates to High

**Risks:** None expected.

---

## Sprint 5 (Month 7, Week 9-10)

**Theme:** Approval Workflow (Part 1)

**Features (Story Points: 31):**
| Story | Points | Owner |
|-------|--------|-------|
| US-CLM-006 Approve | 3 | Frontend |
| US-CLM-007 Return to RM | 2 | Frontend |
| US-CLM-008 Reject | 2 | Frontend |
| US-RM-007 Receive return notification | 2 | Backend |
| US-RM-008 Edit returned case | 3 | Frontend |
| F-AW-001 to F-AW-005 | 13 | Backend |
| State machine | 6 | Backend |

**Definition of Done:**
- CLM can approve, return, reject
- RM can edit returned case
- State transitions work
- Notifications fire

**Risks:** State machine edge cases (technical debt risk).

---

## Sprint 6 (Month 7, Week 11-12)

**Theme:** Escalation, Lead, Remediation

**Features (Story Points: 33):**
| Story | Points | Owner |
|-------|--------|-------|
| US-CLM-009 Escalate to Lead | 3 | Frontend |
| US-CLM-LEAD-001 to 003 | 9 | Frontend |
| US-CLM-013 Remediation | 2 | Backend |
| F-AW-007 to F-AW-009 | 13 | Backend |
| Exception flows | 6 | Backend |

**Definition of Done:**
- CLM can escalate
- CLM Lead can review and decide
- Remediation state works
- SLA pause/resume works

**Risks:** None expected.

---

## Sprint 7 (Month 8, Week 13-14)

**Theme:** CS Final Approval

**Features (Story Points: 30):**
| Story | Points | Owner |
|-------|--------|-------|
| US-CS-001 to US-CS-005 | 12 | Frontend |
| US-CS-007 Verify regulatory forms | 3 | Frontend |
| US-CS-010 Trigger downstream | 3 | Backend |
| Salesforce write-back | 8 | Backend |
| Kafka event for downstream | 4 | Backend |

**Definition of Done:**
- CS can approve, return, reject
- Salesforce updated on final approval
- Kafka event published
- Downstream onboarding triggered

**Risks:** Salesforce integration edge cases (R-03).

---

## Sprint 8 (Month 8, Week 15-16)

**Theme:** Dashboards + Notifications

**Features (Story Points: 32):**
| Story | Points | Owner |
|-------|--------|-------|
| F-DB-001 to F-DB-006 | 13 | Frontend |
| F-NT-001 to F-NT-005 | 8 | Backend |
| F-NT-009 Localization | 3 | Frontend |
| Notification templates (en, zh-HK, zh-CN) | 5 | Backend |
| SLA calculation engine | 3 | Backend |

**Definition of Done:**
- All role dashboards working
- Notifications sent on events
- SLA calculated correctly
- Multi-language for HK

**Risks:** Performance with 1000s of cases (R-11).

---

## Sprint 9 (Month 9, Week 17-18)

**Theme:** Audit + Reports + Security

**Features (Story Points: 35):**
| Story | Points | Owner |
|-------|--------|-------|
| F-AU-001 to F-AU-006 | 13 | Backend |
| F-RP-001 to F-RP-005 | 8 | Backend |
| F-RP-010 Audit evidence export | 5 | Backend |
| WORM storage integration | 5 | Backend |
| Security hardening (encryption, RBAC) | 4 | Backend |

**Definition of Done:**
- Audit log immutable, queryable
- Reports generate correctly
- Audit evidence export works
- WORM storage active
- All NFR security items in place

**Risks:** None expected.

---

## Sprint 10 (Month 9, Week 19-20)

**Theme:** Polish, Performance, Accessibility, UAT Readiness

**Activities (Story Points: 26):**
| Activity | Points | Owner |
|----------|--------|-------|
| Performance optimization | 8 | Backend |
| Accessibility audit + fixes | 5 | Frontend |
| Multi-language completion | 3 | Frontend |
| Bug bash (P1/P2) | 5 | All |
| UAT prep (test data, scripts) | 5 | QA |

**Definition of Done:**
- Page load < 2s p95
- API response < 500ms p95
- WCAG 2.1 AA compliant
- 3 languages working
- 0 P1 bugs, < 5 P2 bugs
- UAT environment ready with test data

**Risks:** Performance under load (R-11). Schedule pressure (R-15).

---

## UAT Period (Month 9.5)

**Duration:** 2 weeks

**Activities:**
- UAT environment freeze
- UAT test execution (RM, CLM, CS, Compliance, Audit)
- Bug fixing
- UAT sign-off

**Exit Criteria:**
- All UAT scripts passed
- All P1/P2 bugs resolved
- Sign-off from each role

---

## Summary Statistics

| Sprint | Features | Story Points | Theme |
|--------|----------|--------------|-------|
| S1 | 6 | 28 | Case Initiation |
| S2 | 7 | 32 | Documents |
| S3 | 6 | 34 | CLM Review + Screening |
| S4 | 7 | 30 | Disposition + Risk |
| S5 | 7 | 31 | Approval Workflow 1 |
| S6 | 7 | 33 | Escalation + Lead |
| S7 | 7 | 30 | CS Final Approval |
| S8 | 6 | 32 | Dashboards + Notifications |
| S9 | 5 | 35 | Audit + Reports + Security |
| S10 | Polish | 26 | Performance + UAT |
| **Total** | **~58** | **311** | |

Note: 96 Must-Have features are delivered across these sprints. The discrepancy is because many stories span multiple features, and some features are configuration / non-story work.

---

*See [`../delivery-plan.md`](../delivery-plan.md) for the overall roadmap.*
