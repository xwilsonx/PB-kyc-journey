# KYC State Machine

This document describes the formal state machine for a KYC case.

## State Diagram

```mermaid
stateDiagram-v2
    [*] --> DRAFT : initiate (new client / periodic)

    DRAFT --> DRAFT : save
    DRAFT --> SUBMITTED : submit (RM)
    DRAFT --> [*] : cancel

    SUBMITTED --> IN_CLM_REVIEW : pickup (CLM)

    IN_CLM_REVIEW --> SCREENING_HIT : screening match found
    SCREENING_HIT --> IN_CLM_REVIEW : disposition match
    IN_CLM_REVIEW --> IN_CS_REVIEW : approve (CLM)
    IN_CLM_REVIEW --> RETURNED_TO_RM : return (CLM)
    IN_CLM_REVIEW --> ESCALATED_CLM : escalate (CLM)
    IN_CLM_REVIEW --> [*] : reject (CLM)

    ESCALATED_CLM --> IN_CS_REVIEW : approve (CLM Lead)
    ESCALATED_CLM --> RETURNED_TO_RM : return (CLM Lead)
    ESCALATED_CLM --> [*] : reject (CLM Lead)

    RETURNED_TO_RM --> IN_REMEDIATION : request more info
    RETURNED_TO_RM --> SUBMITTED : resubmit (RM)
    IN_REMEDIATION --> SUBMITTED : client info received

    IN_CS_REVIEW --> RETURNED_TO_CLM : return (CS)
    IN_CS_REVIEW --> [*] : reject (CS)
    IN_CS_REVIEW --> [*] : approve (CS) [FINAL]

    RETURNED_TO_CLM --> IN_CLM_REVIEW : resubmit (CLM)
    RETURNED_TO_CLM --> IN_REMEDIATION : request more info
```

## State Definitions

| State | Code | Description | Owner | SLA Running? |
|-------|------|-------------|-------|--------------|
| `DRAFT` | 10 | RM is collecting CDD data | RM | No |
| `SUBMITTED` | 20 | Awaiting CLM pickup | (queue) | Yes |
| `IN_CLM_REVIEW` | 30 | CLM actively reviewing | CLM | Yes |
| `SCREENING_HIT` | 31 | Awaiting match disposition | CLM | Yes |
| `ESCALATED_CLM` | 40 | At CLM Team Lead | CLM Lead | Yes |
| `RETURNED_TO_RM` | 50 | Awaiting RM rework | RM | Reset on resubmit |
| `IN_REMEDIATION` | 60 | Awaiting client info | RM | **Paused** |
| `IN_CS_REVIEW` | 70 | CS reviewing | CS | Yes |
| `RETURNED_TO_CLM` | 80 | Awaiting CLM re-review | CLM | Reset on resubmit |
| `APPROVED` | 90 | Final approved, onboarding | (system) | No (terminal) |
| `REJECTED` | 99 | Rejected, no onboarding | (system) | No (terminal) |

## Transition Events

| Event Code | Event Name | Allowed From | Allowed To | Actor |
|------------|-----------|--------------|------------|-------|
| E001 | `INITIATE` | (none) | DRAFT | RM |
| E002 | `SAVE` | DRAFT | DRAFT | RM |
| E003 | `SUBMIT` | DRAFT | SUBMITTED | RM |
| E004 | `CANCEL` | DRAFT | REJECTED | RM |
| E010 | `PICKUP` | SUBMITTED | IN_CLM_REVIEW | CLM |
| E020 | `SCREENING_MATCH` | IN_CLM_REVIEW | SCREENING_HIT | System |
| E021 | `DISPOSITION` | SCREENING_HIT | IN_CLM_REVIEW | CLM |
| E030 | `APPROVE_CLM` | IN_CLM_REVIEW | IN_CS_REVIEW | CLM |
| E031 | `RETURN_CLM` | IN_CLM_REVIEW | RETURNED_TO_RM | CLM |
| E032 | `REJECT_CLM` | IN_CLM_REVIEW | REJECTED | CLM |
| E033 | `ESCALATE` | IN_CLM_REVIEW | ESCALATED_CLM | CLM |
| E040 | `APPROVE_LEAD` | ESCALATED_CLM | IN_CS_REVIEW | CLM Lead |
| E041 | `RETURN_LEAD` | ESCALATED_CLM | RETURNED_TO_RM | CLM Lead |
| E042 | `REJECT_LEAD` | ESCALATED_CLM | REJECTED | CLM Lead |
| E050 | `REQUEST_INFO` | RETURNED_TO_RM | IN_REMEDIATION | RM |
| E051 | `RESUBMIT_RM` | RETURNED_TO_RM | SUBMITTED | RM |
| E060 | `CLIENT_INFO_RECEIVED` | IN_REMEDIATION | SUBMITTED | RM |
| E070 | `APPROVE_CS` | IN_CS_REVIEW | APPROVED | CS |
| E071 | `RETURN_CS` | IN_CS_REVIEW | RETURNED_TO_CLM | CS |
| E072 | `REJECT_CS` | IN_CS_REVIEW | REJECTED | CS |
| E080 | `RESUBMIT_CLM` | RETURNED_TO_CLM | IN_CLM_REVIEW | CLM |
| E081 | `REQUEST_INFO_CLM` | RETURNED_TO_CLM | IN_REMEDIATION | CLM |

## Invariants

The state machine enforces these invariants:

1. **Single ownership:** A case has exactly one owner at any time
2. **No skipping stages:** Cases must go through stages in order (no RM → CS direct)
3. **Mandatory reasons:** All `RETURN` and `REJECT` events require a reason
4. **Mandatory matches disposition:** Cannot `APPROVE_CLM` if any screening match is `UNRESOLVED`
5. **Terminal states:** `APPROVED` and `REJECTED` are terminal; only system can transition out (e.g., re-open via admin override, audited)
6. **SLA enforcement:** Transitions that breach SLA emit notification events

## Concurrent Action Prevention

- A case can only be **locked** to one user at a time within a stage
- Optimistic locking via version number prevents concurrent edits
- If user A has the case open and user B tries to act, B gets a `CASE_LOCKED` error
- Lock auto-releases after 30 minutes of inactivity

## Audit Trail Integration

Every transition logs:
- `case_id`
- `from_state`
- `to_state`
- `event_code`
- `actor_user_id`
- `actor_role`
- `timestamp`
- `reason` (if applicable)
- `metadata` (e.g., risk rating assigned, screening match decision)
- `client_ip`
- `user_agent`

This log is **immutable** and is the source of truth for case history.

---

*See [`../approval-flow.md`](../approval-flow.md) for narrative workflow description.*
