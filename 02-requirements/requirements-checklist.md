# Requirements Checklist & Traceability Matrix

This document maps every functional requirement to:
- **User story** (in `06-user-stories/`)
- **Workflow state** (in `03-workflow/`)
- **Acceptance test** (in test plan)
- **Priority** (MoSCoW)

## Priority Legend
- **M** = Must have (MVP blocker)
- **S** = Should have (MVP if time)
- **C** = Could have (post-MVP)
- **W** = Won't have (this release)

## Traceability Matrix

| Req ID | Description | Priority | User Story | Workflow State | Test Coverage |
|--------|-------------|----------|-----------|----------------|---------------|
| FR-001 | RM can initiate new KYC case | M | US-RM-001 | INITIATED | UT, IT, E2E |
| FR-002 | Pull client master from Salesforce | M | US-RM-002 | INITIATED | IT |
| FR-003 | Apply jurisdiction rule pack | M | US-RM-003 | INITIATED | UT, IT |
| FR-004 | Complete dynamic CDD form | M | US-RM-004 | DATA_COLLECTION | UT, E2E |
| FR-005 | Upload required documents | M | US-RM-005 | DATA_COLLECTION | UT, E2E |
| FR-006 | Validate form completeness | M | US-RM-006 | VALIDATION | UT, E2E |
| FR-007 | Submit case to CLM | M | US-RM-007 | SUBMITTED | E2E |
| FR-010 | Periodic review queue | M | US-RM-010 | PERIODIC_REVIEW_DUE | UT, IT |
| FR-011 | Pre-fill known client data | M | US-RM-011 | PERIODIC_REVIEW_DUE | E2E |
| FR-012 | RM confirms/updates info | M | US-RM-012 | PERIODIC_REVIEW | E2E |
| FR-013 | Flag trigger events | S | US-RM-013 | PERIODIC_REVIEW | UT, IT |
| FR-020 | CLM worklist | M | US-CLM-001 | CLM_REVIEW | E2E |
| FR-021 | Auto-run screening | M | US-CLM-002 | SCREENING | IT |
| FR-022 | Display screening results | M | US-CLM-003 | SCREENING | E2E |
| FR-023 | Document verification (identity) | M | US-CLM-004 | CLM_REVIEW | IT |
| FR-024 | Risk rating assignment | M | US-CLM-005 | CLM_REVIEW | E2E |
| FR-025 | CLM actions (approve/return/reject/escalate) | M | US-CLM-006 | CLM_DECISION | E2E |
| FR-026 | Record CLM actions | M | US-CLM-007 | ALL CLM | UT, E2E |
| FR-030 | CS sees CLM-approved cases | M | US-CS-001 | CS_REVIEW | E2E |
| FR-031 | CS final compliance check | M | US-CS-002 | CS_REVIEW | E2E |
| FR-032 | CS actions (approve/return/reject) | M | US-CS-003 | CS_DECISION | E2E |
| FR-033 | Write KYC status to Salesforce | M | US-CS-004 | APPROVED | IT |
| FR-034 | Trigger downstream onboarding | M | US-CS-005 | APPROVED | IT |
| FR-040 | Return case with reason | M | US-COMMON-001 | RETURNED | E2E |
| FR-041 | See return reasons | M | US-COMMON-002 | RETURNED | E2E |
| FR-042 | Configurable escalation paths | S | US-COMMON-003 | ESCALATED | UT, IT |
| FR-043 | Bulk actions for CLM | S | US-CLM-008 | CLM_REVIEW | E2E |
| FR-050 | Drag-and-drop upload | M | US-RM-005 | DATA_COLLECTION | E2E |
| FR-051 | Supported file formats | M | US-RM-005 | DATA_COLLECTION | UT |
| FR-052 | Virus scan on upload | M | US-SEC-001 | DATA_COLLECTION | IT |
| FR-053 | Encrypted storage in DMS | M | US-SEC-002 | ALL | IT |
| FR-054 | Document expiry tracking | S | US-RM-005 | DATA_COLLECTION | UT, IT |
| FR-055 | Document version control | M | US-RM-005 | DATA_COLLECTION | UT, E2E |
| FR-056 | OCR on uploaded docs | C | US-RM-005 | DATA_COLLECTION | E2E |
| FR-060 | Screening API call | M | US-CLM-002 | SCREENING | IT |
| FR-061 | Sanctions/PEP/Adverse Media | M | US-CLM-002 | SCREENING | IT |
| FR-062 | Screening results display | M | US-CLM-003 | SCREENING | E2E |
| FR-063 | Disposition screening matches | M | US-CLM-009 | CLM_REVIEW | E2E |
| FR-064 | Audit match dispositions | M | US-CLM-009 | CLM_REVIEW | UT, IT |
| FR-070 | Email + in-app notifications | M | US-COMMON-004 | ALL | E2E |
| FR-071 | Daily digest for manager | S | US-MGR-001 | ALL | E2E |
| FR-072 | User notification preferences | C | US-COMMON-005 | ALL | E2E |
| FR-080 | RM dashboard | M | US-RM-020 | ALL | E2E |
| FR-081 | CLM dashboard | M | US-CLM-020 | ALL | E2E |
| FR-082 | CS dashboard | M | US-CS-020 | ALL | E2E |
| FR-083 | Manager dashboard | S | US-MGR-002 | ALL | E2E |
| FR-084 | Compliance dashboard | M | US-COMP-001 | ALL | E2E |
| FR-085 | Dashboard filters | M | US-COMMON-006 | ALL | E2E |
| FR-090 | Pre-built reports | M | US-COMP-002 | ALL | E2E |
| FR-091 | Ad-hoc report builder | C | US-COMP-003 | ALL | E2E |
| FR-092 | Export reports | M | US-COMP-002 | ALL | E2E |
| FR-093 | Scheduled reports | C | US-COMP-004 | ALL | E2E |
| FR-100 | Log all actions | M | US-SEC-003 | ALL | UT, IT |
| FR-101 | Log details | M | US-SEC-003 | ALL | UT, IT |
| FR-102 | Immutable logs (WORM) | M | US-SEC-003 | ALL | IT |
| FR-103 | 7-year retention | M | US-SEC-003 | ALL | IT |
| FR-104 | Audit search & timeline | M | US-SEC-004 | ALL | E2E |
| FR-110 | Rule pack per jurisdiction | M | US-COMP-005 | ALL | IT |
| FR-111 | Rule pack contents | M | US-COMP-005 | ALL | IT |
| FR-112 | Rule pack authoring UI | S | US-COMP-006 | ALL | E2E |

## Coverage Summary

| Priority | Count | % |
|----------|-------|---|
| Must (M) | 47 | 79% |
| Should (S) | 8 | 13% |
| Could (C) | 5 | 8% |
| Won't (W) | 0 | 0% |
| **Total** | **60** | **100%** |

## Non-Functional Requirements Coverage

| NFR ID | Verification Method |
|--------|---------------------|
| NFR-001 (page load) | Load test (k6 / JMeter) |
| NFR-002 (API latency) | API load test |
| NFR-003 (500 concurrent users) | Load test |
| NFR-004 (10k cases) | Capacity test |
| NFR-010 (99.9% uptime) | Production monitoring |
| NFR-011 (DR) | DR drill annually |
| NFR-020–NFR-027 (security) | Pen test, security review |
| NFR-030–NFR-034 (compliance) | DPO review, audit |
| NFR-040–NFR-042 (scalability) | Capacity test |
| NFR-050–NFR-053 (usability) | UX test, accessibility audit |
| NFR-060–NFR-064 (maintainability) | Code review, CI/CD metrics |
| NFR-070–NFR-073 (integration) | Contract tests |
