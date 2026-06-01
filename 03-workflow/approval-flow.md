# KYC Approval Flow — Detailed Design

## Purpose
Define the end-to-end approval workflow for a KYC case, including states, transitions, actors, SLAs, and exception paths.

---

## 1. Process Overview

A KYC case moves through **three primary approval stages**, each owned by a distinct role:

| Stage | Role | Acronym | Core Action |
|-------|------|---------|-------------|
| 1 | Relationship Manager | **RM** | Initiate, collect, submit |
| 2 | Client Lifecycle Management | **CLM** | Verify, screen, risk-rate, decide |
| 3 | Client Service | **CS** | Final approval, onboard |

Each stage has well-defined entry/exit criteria, SLAs, and exception paths (return, reject, escalate).

---

## 2. High-Level Flow (Mermaid)

```mermaid
flowchart TD
    Start([New Client / Periodic Review Trigger]) --> Init[RM: Initiate KYC]
    Init --> Collect[RM: Collect CDD + Documents]
    Collect --> Validate{Form Complete?}
    Validate -- No --> Collect
    Validate -- Yes --> Submit[RM: Submit to CLM]
    Submit --> CLMQueue[CLM Worklist]

    CLMQueue --> Screen[CLM: Auto-Screen<br/>Sanctions/PEP/Media]
    Screen --> ScreenResult{Screening<br/>Match?}
    ScreenResult -- Hit --> Disposition[CLM: Disposition Match]
    Disposition --> DispositionResult{True<br/>Match?}
    DispositionResult -- Yes --> EscalateCLM[Escalate to<br/>CLM Team Lead]
    EscalateCLM --> RiskRate[CLM: Risk Rating]
    DispositionResult -- No --> RiskRate
    ScreenResult -- No Match --> RiskRate

    RiskRate --> CLMReview[CLM: Review Documents<br/>+ Verify Identity]
    CLMReview --> CLMDecision{CLM Decision}
    CLMDecision -- Approve --> CSQueue[CS Worklist]
    CLMDecision -- Return --> ReturnCLM[Return to RM<br/>with Reason]
    CLMDecision -- Reject --> Rejected[Rejected]
    CLMDecision -- Escalate --> CLMLead[CLM Team Lead<br/>Decision]

    ReturnCLM --> Collect

    CSQueue --> CSReview[CS: Final Compliance Check]
    CSReview --> CSDecision{CS Decision}
    CSDecision -- Approve --> Approved([Approved & Onboarded])
    CSDecision -- Return --> ReturnCS[Return to CLM<br/>with Reason]
    CSDecision -- Reject --> Rejected

    ReturnCS --> CLMReview

    Approved --> CRMUpdate[Update Salesforce CRM]
    CRMUpdate --> Downstream[Trigger Account Opening]

    classDef stage1 fill:#cce5ff,stroke:#0066cc,stroke-width:2px,color:#003366
    classDef stage2 fill:#fff4cc,stroke:#cc9900,stroke-width:2px,color:#664400
    classDef stage3 fill:#d4edda,stroke:#28a745,stroke-width:2px,color:#155724
    classDef terminal fill:#f8d7da,stroke:#dc3545,stroke-width:2px,color:#721c24

    class Init,Collect,Submit stage1
    class CLMQueue,Screen,RiskRate,CLMReview,CLMDecision stage2
    class CSQueue,CSReview,CSDecision stage3
    class Rejected,Approved terminal
```

---

## 3. State Machine

A KYC case can be in exactly **one** of the following states at any time.

### 3.1 States

| State | Code | Owner | Description |
|-------|------|-------|-------------|
| `DRAFT` | D | RM | RM is collecting data, not yet submitted |
| `SUBMITTED` | S | CLM | Submitted to CLM queue, awaiting pickup |
| `IN_CLM_REVIEW` | IR | CLM | CLM is actively reviewing |
| `SCREENING_HIT` | SH | CLM | Screening match requires disposition |
| `ESCALATED_CLM` | EC | CLM Lead | Escalated within CLM |
| `RETURNED_TO_RM` | RR | RM | Returned by CLM for correction |
| `IN_CS_REVIEW` | IS | CS | Approved by CLM, CS reviewing |
| `RETURNED_TO_CLM` | RC | CLM | Returned by CS for re-review |
| `APPROVED` | A | — | Final approval, onboarding |
| `REJECTED` | X | — | Terminated (no onboarding) |
| `PERIODIC_DUE` | PD | RM | Periodic review required |
| `IN_REMEDIATION` | RM | — | Awaiting additional info from client |

### 3.2 Transition Matrix

| From State | Event | To State | Actor |
|------------|-------|----------|-------|
| (new) | `INITIATE` | DRAFT | RM |
| DRAFT | `SUBMIT` | SUBMITTED | RM |
| DRAFT | `SAVE` (no transition) | DRAFT | RM |
| SUBMITTED | `PICKUP` | IN_CLM_REVIEW | CLM |
| IN_CLM_REVIEW | `SCREENING_HIT` | SCREENING_HIT | System |
| SCREENING_HIT | `DISPOSITION` | IN_CLM_REVIEW | CLM |
| IN_CLM_REVIEW | `APPROVE` | IN_CS_REVIEW | CLM |
| IN_CLM_REVIEW | `RETURN` | RETURNED_TO_RM | CLM |
| IN_CLM_REVIEW | `REJECT` | REJECTED | CLM |
| IN_CLM_REVIEW | `ESCALATE` | ESCALATED_CLM | CLM |
| ESCALATED_CLM | `APPROVE` | IN_CS_REVIEW | CLM Lead |
| ESCALATED_CLM | `RETURN` | RETURNED_TO_RM | CLM Lead |
| ESCALATED_CLM | `REJECT` | REJECTED | CLM Lead |
| RETURNED_TO_RM | `RESUBMIT` | SUBMITTED | RM |
| IN_CS_REVIEW | `APPROVE` | APPROVED | CS |
| IN_CS_REVIEW | `RETURN` | RETURNED_TO_CLM | CS |
| IN_CS_REVIEW | `REJECT` | REJECTED | CS |
| RETURNED_TO_CLM | `RESUBMIT` | IN_CLM_REVIEW | CLM |
| APPROVED | (downstream trigger) | (terminal) | System |
| REJECTED | (terminal) | (terminal) | — |
| PERIODIC_DUE | `START_REVIEW` | DRAFT | RM |

---

## 4. Stage Details

### Stage 1: RM (Relationship Manager)

**Goal:** Collect complete and accurate CDD information and submit to CLM.

**Entry Criteria:**
- New client (no KYC on file) OR periodic review triggered

**Activities:**
1. Initiate case (new client or periodic review)
2. Complete CDD form (personal info, ID, address, employment, SoW, SoF, tax residency)
3. Upload required documents (passport, proof of address, bank reference, etc.)
4. Self-declare PEP status and risk indicators
5. Submit with note

**Exit Criteria:**
- All mandatory fields filled
- All mandatory documents uploaded
- Form passes validation
- Submission comment added

**SLA:** 5 business days from initiation to submission

**Possible Actions:**
- ✅ **Submit** → moves to CLM
- 💾 **Save Draft** → stays with RM
- ❌ **Cancel** (only in DRAFT, with reason) → REJECTED

---

### Stage 2: CLM (Client Lifecycle Management)

**Goal:** Verify identity, perform screening, assign risk rating, decide.

**Entry Criteria:**
- Case submitted by RM with all required artifacts

**Activities:**
1. Pickup case from queue (auto-assigned or manual)
2. Review CDD data for completeness
3. Auto-trigger screening (Sanctions / PEP / Adverse Media)
4. Review screening results, disposition any matches
5. Verify identity documents (manual or via identity verification vendor)
6. Validate SoW/SoF evidence
7. Assign risk rating (Low / Medium / High) — system suggests, CLM confirms
8. Apply jurisdiction-specific rule pack checks (e.g., HKMA EDD triggers)
9. Decide: Approve / Return / Reject / Escalate

**Exit Criteria:**
- All screening matches dispositioned
- Risk rating assigned and justified
- Decision recorded with note

**SLA:**
- Standard (Low risk): 3 business days
- Medium risk: 5 business days
- High risk: 7 business days
- Escalated: 10 business days

**Possible Actions:**
- ✅ **Approve** → CS queue
- ↩️ **Return to RM** → with mandatory reason (e.g., "Incomplete SoW", "ID document illegible")
- ❌ **Reject** → terminal, with mandatory reason
- ⬆️ **Escalate** → CLM Team Lead (e.g., High risk, threshold breaches)

---

### Stage 2.5: CLM Team Lead (Escalation Layer)

**Goal:** Provide second-line review for high-risk or threshold cases.

**Trigger Conditions:**
- Risk rating = High
- Aggregate exposure > USD 10M (configurable)
- PEP / Sanctions hit confirmed
- High-risk jurisdiction client
- RM override of system-recommended risk rating

**Activities:**
- Independent review of CLM officer's work
- May request additional EDD documents
- Final CLM-level decision

**SLA:** 10 business days

---

### Stage 3: CS (Client Service)

**Goal:** Final compliance attestation and onboarding trigger.

**Entry Criteria:**
- Approved by CLM (or CLM Lead) with all required fields complete

**Activities:**
1. Pickup case from queue
2. Final compliance check (completeness, regulatory attestation, documentation)
3. Verify regulatory forms (e.g., W-8BEN, CRS self-cert) are complete
4. Confirm CRM data accuracy
5. Decide: Approve / Return / Reject

**Exit Criteria:**
- Final decision recorded with note
- On approval: trigger downstream onboarding

**SLA:**
- Standard: 2 business days
- High risk / complex: 5 business days

**Possible Actions:**
- ✅ **Approve** → APPROVED, triggers account opening
- ↩️ **Return to CLM** → with reason (e.g., "Missing CRS form")
- ❌ **Reject** → terminal, with reason

---

## 5. Exception Flows

### 5.1 Return Path
Any stage can return a case to the previous stage with a **mandatory reason** (free text + categorized reason code). The receiving party is notified, and the case SLA restarts.

**Return Reason Codes:**
- `INCOMPLETE_DATA`
- `MISSING_DOCUMENT`
- `INSUFFICIENT_SOW`
- `SCREENING_HIT_UNRESOLVED`
- `ID_VERIFICATION_FAILED`
- `RISK_RATING_DISAGREEMENT`
- `REGULATORY_FORM_MISSING`
- `OTHER` (with text)

### 5.2 Reject Path
A terminal state. Rejection requires a reason and cannot be reversed. The client is not onboarded (or offboarded in the case of periodic review).

**Reject Reason Codes:**
- `SANCTIONS_HIT_CONFIRMED`
- `PEP_HIT_CONFIRMED`
- `ADVERSE_MEDIA_FATAL`
- `CLIENT_REFUSED`
- `FRAUD_SUSPECTED`
- `OTHER` (with text)

### 5.3 Escalation Path
CLM officer can escalate to CLM Team Lead. Lead has additional review powers and is the only one who can override certain risk thresholds.

### 5.4 Remediation Path
When additional client information is needed (e.g., client needs to provide more docs), the case can move to `IN_REMEDIATION` with a target date. RM is notified to follow up with the client.

---

## 6. SLA Matrix

| Stage | Risk | SLA (Business Days) | Escalation Trigger |
|-------|------|--------------------|--------------------|
| RM (submission) | All | 5 | Auto-reminder at day 3, escalation to RM Manager at day 5 |
| CLM (decision) | Low | 3 | Reminder day 2, escalation to CLM Lead day 3 |
| CLM | Medium | 5 | Reminder day 3, escalation day 5 |
| CLM | High | 7 | Reminder day 5, escalation day 7 |
| CLM Team Lead | All | 10 | Reminder day 7, escalation to Compliance day 10 |
| CS | Low/Medium | 2 | Reminder day 1, escalation day 2 |
| CS | High | 5 | Reminder day 3, escalation day 5 |

**SLA Pause:** When case is `IN_REMEDIATION` (awaiting client), SLA clock pauses.

---

## 7. Notifications

| Event | Recipients | Channels |
|-------|-----------|----------|
| Case submitted to CLM | CLM team (queue) | Email, in-app |
| Case assigned to specific CLM officer | CLM officer | Email, in-app |
| Screening hit detected | CLM officer, CLM Lead | In-app banner |
| Return to RM | RM, RM Manager | Email, in-app, SMS (optional) |
| Approval by CLM | CS team (queue) | Email, in-app |
| Return to CLM (by CS) | CLM officer, CLM Lead | Email, in-app |
| Final approval | RM, client (via email) | Email |
| Rejection | RM, Compliance | Email, in-app |
| SLA at 80% | Case owner, manager | Email |
| SLA breached | Owner, manager, Compliance | Email, in-app alert |
| Periodic review due in 90 days | RM | Email digest |
| Periodic review due in 30 days | RM, RM Manager | Email, in-app |
| Periodic review overdue | RM, RM Manager, Compliance | Email, daily digest |

---

## 8. Edge Cases & Special Scenarios

| Scenario | Behavior |
|----------|----------|
| **Joint account** | Single KYC case with multiple client entities linked; both must be approved |
| **Minor (under 18)** | Requires guardian KYC attached; guardian is primary |
| **Trust / corporate client** | KYC for settlors, beneficiaries, controllers (UBO); separate entity KYC workflow (Phase 2) |
| **Existing client, new product** | Lightweight KYC (confirm existing data + product-specific risks) |
| **Client relocation** | Re-apply new jurisdiction rule pack; case may be reassigned to new market CLM |
| **Sanctions hit post-approval** | Trigger immediate re-review; potential offboarding |
| **RM leaves the bank** | All open cases reassigned to RM Manager; ownership transfer logged |
| **Dormant client reactivation** | KYC refresh required before account activity resumes |
| **Court order / regulatory freeze** | Block all transitions; flag in audit trail |

---

## 9. Configuration

The workflow is **configurable per jurisdiction** through rule packs:

- Required fields per stage
- Required documents per stage
- Risk matrix (e.g., what makes a case "High")
- Approval thresholds (e.g., when CLM Lead approval is required)
- SLA per stage and risk level
- Escalation paths and recipients
- Notification templates

This configuration is exposed via a **Rule Pack Authoring UI** for Compliance (no code change needed).

---

*See [`sla-matrix.md`](./sla-matrix.md) for the detailed SLA table, and [`notifications.md`](./notifications.md) for full notification specs.*
