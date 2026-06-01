# Exception Flows — Return, Reject, Escalate, Remediation

This document details the four exception paths in the KYC workflow.

## 1. Return Flow

**Purpose:** Send a case back to the previous stage for correction or additional information.

**Allowed From:** Any active stage (CLM, CS, CLM Lead)
**Goes To:** Previous stage owner
**Reversibility:** Fully reversible (resubmit returns the case to the workflow)

### Return Sub-Flow

```mermaid
flowchart LR
    Active[Active Stage] -->|Click Return| ReasonDialog[Return Reason Dialog]
    ReasonDialog --> Categorize{Choose Reason Code}
    Categorize --> FreeText[Add free-text explanation<br/>MANDATORY]
    FreeText --> Notify[Notify receiving party<br/>Email + In-app]
    Notify --> ResetSLA[Reset SLA for receiving stage]
    ResetSLA --> Await[Await resubmission]
    Await --> Resubmit[Receiver edits and resubmits]
    Resubmit --> Active
```

### Return Reason Codes (Standardized)

| Code | Category | Description | Common Examples |
|------|----------|-------------|-----------------|
| `INCOMPLETE_CDD` | Data | Required CDD field missing | Missing nationality, missing address |
| `MISSING_DOCUMENT` | Document | Required document not uploaded | No proof of address, missing bank reference |
| `DOCUMENT_QUALITY` | Document | Document uploaded but illegible / expired | Passport expired, photo blurry |
| `INSUFFICIENT_SOW` | Risk | Source of Wealth not adequately evidenced | Vague employment, no evidence |
| `INSUFFICIENT_SOF` | Risk | Source of Funds not adequately evidenced | Large deposit, no source |
| `SCREENING_HIT_UNRESOLVED` | Screening | Hit needs CLM Lead review | Possible PEP match |
| `ID_VERIFICATION_FAILED` | Verification | Identity could not be verified | Selfie mismatch, doc fraudulent |
| `RISK_RATING_DISAGREEMENT` | Risk | RM or CS disagrees with CLM's risk rating | High assigned but RM believes Low |
| `REGULATORY_FORM_MISSING` | Compliance | Required form not completed | Missing CRS self-cert, missing W-8BEN |
| `CRM_DATA_MISMATCH` | Data | Submitted data conflicts with CRM | Name spelled differently |
| `OTHER` | Other | Free text required | Catch-all |

### Return Rules
- ✅ **Mandatory reason code + free text** (min 20 characters for `OTHER`)
- ✅ **Attachments allowed** (e.g., annotated docs to show what's wrong)
- ❌ **Cannot return your own decision** (cannot return what you just approved)
- ✅ **Returns are auditable** (reason visible in audit trail)

## 2. Reject Flow

**Purpose:** Terminate a KYC case. Used when onboarding should not proceed.

**Allowed From:** CLM, CS, CLM Lead
**Goes To:** Terminal state `REJECTED`
**Reversibility:** Not reversible through normal flow (only admin override, audited)

### Reject Sub-Flow

```mermaid
flowchart LR
    Active[Active Stage] -->|Click Reject| ReasonDialog[Reject Reason Dialog<br/>+ Severity Confirmation]
    ReasonDialog --> Acknowledgment[User acknowledges<br/>rejection is final]
    Acknowledgment --> Notify[Notify RM + Compliance]
    Notify --> Audit[Compliance audit alert]
    Audit --> CRM[Update CRM: KYC Rejected]
    CRM --> Terminal([Terminal: REJECTED])
```

### Reject Reason Codes

| Code | Category | Severity | Triggers Compliance Alert |
|------|----------|----------|---------------------------|
| `SANCTIONS_HIT_CONFIRMED` | Sanctions | Critical | Yes — immediate |
| `PEP_HIT_CONFIRMED` | PEP | High | Yes |
| `ADVERSE_MEDIA_FATAL` | Adverse Media | High | Yes |
| `ID_FRAUD_SUSPECTED` | Fraud | Critical | Yes — escalate to FRU |
| `CLIENT_REFUSED_INFO` | Client | Medium | No |
| `CLIENT_DECLINED_ONBOARDING` | Client | Low | No |
| `FORGERY_DETECTED` | Fraud | Critical | Yes — escalate to FRU |
| `DORMANT_REACTIVATION_FAILED` | Periodic | Medium | No |
| `OTHER` | Other | Varies | Depends on text |

### Reject Rules
- ✅ **Mandatory reason code + free text**
- ✅ **High-severity rejections auto-notify Compliance Lead and Head of PB**
- ✅ **Fraud-related rejections create a Fraud Referral case (separate workflow)**
- ✅ **Client is informed by RM (out-of-band, the system just records the rejection)**
- ❌ **Cannot be undone by user** — only Compliance admin can re-open with reason

## 3. Escalation Flow

**Purpose:** Route a case to a higher authority for additional review or decision.

**Allowed From:** CLM → CLM Team Lead
**Triggers:**
- Risk rating = High
- Aggregate exposure > threshold (e.g., USD 10M)
- Confirmed PEP / Sanctions hit
- High-risk jurisdiction
- RM or system recommends higher review
- Threshold breaches in rule pack

### Escalation Sub-Flow

```mermaid
flowchart LR
    CLM[CLM Officer Review] -->|Click Escalate| Reason[Select Escalation Reason]
    Reason --> Notify[Notify CLM Team Lead]
    Notify --> Lead[CLM Team Lead Review]
    Lead --> Decision{Decision}
    Decision -- Approve --> CS[Forward to CS]
    Decision -- Return --> RM[Return to RM]
    Decision -- Reject --> Terminal([Terminal: REJECTED])
```

### Escalation Rules
- ✅ **Escalation reason mandatory**
- ✅ **Original CLM officer's notes and decision rationale included**
- ✅ **CLM Lead has full decision authority** (approve/return/reject)
- ✅ **SLA extends** (per SLA matrix)
- ✅ **If Lead also escalates further** (e.g., to Compliance), the system supports it but tracks as `ESCALATED_LEVEL_2`

## 4. Remediation Flow

**Purpose:** Pause a case while waiting for additional information from the client. SLA clock pauses.

**Allowed From:** Any stage (CLM, CS, RM after return)
**Goes To:** `IN_REMEDIATION`
**Resumes When:** Client provides requested information

### Remediation Sub-Flow

```mermaid
flowchart LR
    Active[Active Stage] -->|Request Info from Client| Specify[Specify what is needed<br/>checklist + due date]
    Specify --> PauseSLA[Pause SLA]
    PauseSLA --> NotifyClient[Notify client via RM<br/>email + portal letter]
    NotifyClient --> Followup[RM follows up<br/>with client]
    Followup --> Decision{Client<br/>responded?}
    Decision -- Yes within due date --> Resume[Resume workflow]
    Decision -- No, overdue --> EscalateRM[Escalate to RM Manager]
    Resume --> Active
    EscalateRM --> Decision
```

### Remediation Rules
- ✅ **Checklist of required items** must be provided
- ✅ **Due date** (default 14 days, configurable) must be set
- ✅ **SLA pauses** for the duration of remediation
- ✅ **RM is the only role that can mark remediation complete** (client info received)
- ✅ **If overdue, RM Manager is notified** and case flagged
- ✅ **If client cannot provide within 90 days, case may be auto-rejected** (configurable)

## Summary: Exception Path Comparison

| Aspect | Return | Reject | Escalate | Remediation |
|--------|--------|--------|----------|-------------|
| Reversible | Yes | No (admin only) | Yes (in flow) | Yes (in flow) |
| SLA Impact | Reset on receiver | Stop | Continue | Pause |
| Compliance Notified | No | Yes (high sev) | No | No |
| Affects CRM | No | Yes (status) | No | No |
| Goes To | Previous stage | Terminal | Higher authority | Awaiting client |
| Reason Required | Yes | Yes | Yes | Yes + checklist |
| Allowed From | CLM, CS, Lead | CLM, CS, Lead | CLM → Lead | All stages |

---

*See [`../approval-flow.md`](../approval-flow.md) for the main workflow definition.*
