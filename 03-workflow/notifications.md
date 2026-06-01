# Notification Specification

Defines all notifications sent by the KYC workflow system.

## Channels

| Channel | Use Case | Latency |
|---------|----------|---------|
| **In-app** | Real-time updates when user is logged in | < 5 seconds |
| **Email** | Persistent record, out-of-app alerts | < 1 minute |
| **SMS** (optional) | SLA breach, urgent compliance issues | < 5 minutes |
| **Mobile push** (future) | On-the-go alerts for RMs | < 30 seconds |

## Notification Matrix

### Case Lifecycle Notifications

| Event | Trigger | Recipients | Subject / Title | Priority |
|-------|---------|------------|-----------------|----------|
| Case submitted to CLM | RM submits | CLM queue + assigned CLM officer | "New KYC case assigned: {ClientName}" | Normal |
| Case picked up by CLM | CLM opens case | RM (read receipt) | "Your case is being reviewed" | Low |
| Screening hit detected | Auto-screen returns match | CLM officer + CLM Lead | "Screening hit on case {CaseId}" | High |
| Case returned to RM | CLM/CS returns | RM + RM Manager | "Case returned: action required" | High |
| Case approved by CLM | CLM approves | CS queue + assigned CS officer | "KYC case ready for final approval" | Normal |
| Case returned to CLM | CS returns | CLM officer + CLM Lead | "Case returned by CS: {reason}" | High |
| Case approved (final) | CS approves | RM, client (via email) | "KYC complete — onboarding next steps" | Normal |
| Case rejected | CLM/CS rejects | RM + RM Manager + Compliance | "KYC case rejected: {reason}" | High |
| Case escalated | Escalation triggered | Escalated approver, current owner, Compliance | "Case escalated to you: {CaseId}" | High |
| Case moved to remediation | Pause for client info | RM, client (via email) | "Action needed from client: {CaseId}" | Normal |

### SLA Notifications

| Event | Trigger | Recipients | Subject / Title | Priority |
|-------|---------|------------|-----------------|----------|
| SLA at 50% | Time-based | Case owner | "SLA at 50% — case {CaseId}" | Low |
| SLA at 80% | Time-based | Case owner + manager | "SLA warning: 80% elapsed" | Normal |
| SLA at 100% (breach) | Time-based | Owner + manager + Compliance | "SLA breach: case {CaseId}" | High |
| SLA breached 3+ days | Time-based | Manager + Compliance Lead | "Critical: case {CaseId} breached 3+ days" | Critical |

### Periodic Review Notifications

| Event | Trigger | Recipients | Subject / Title | Priority |
|-------|---------|------------|-----------------|----------|
| Periodic review due in 90 days | Scheduler | RM | "Periodic review coming up: {ClientName}" | Low |
| Periodic review due in 60 days | Scheduler | RM + RM Manager | "Periodic review due in 60 days" | Normal |
| Periodic review due in 30 days | Scheduler | RM + RM Manager + CLM Lead | "Periodic review due in 30 days" | High |
| Periodic review due in 7 days | Scheduler | RM + RM Manager + CLM Lead + Compliance | "Periodic review due in 7 days — URGENT" | High |
| Periodic review OVERDUE | Scheduler | RM + RM Manager + CLM Lead + Compliance + Head of PB | "OVERDUE periodic review: {ClientName}" | Critical |
| Periodic review submitted | RM completes | CLM queue | "Periodic review ready for CLM" | Normal |

### System / Admin Notifications

| Event | Trigger | Recipients | Subject / Title | Priority |
|-------|---------|------------|-----------------|----------|
| Rule pack updated | Compliance publishes new pack | KYC Ops Manager, IT | "Rule pack updated: {Jurisdiction}" | Low |
| Integration failure | API call fails 3+ times | IT, Product Owner | "Integration alert: {System}" | Critical |
| Daily digest | 08:00 local | KYC Ops Manager, Compliance | "Daily KYC digest: {Date}" | Normal |
| Weekly SLA report | Monday 09:00 | All managers | "Weekly SLA report" | Low |

## Notification Templates

### Subject Line Convention
`[{Priority}] {Event Type} — {CaseId or Context}`

Examples:
- `[HIGH] Case returned: KYC-2026-00042`
- `[NORMAL] SLA warning: 80% elapsed — KYC-2026-00042`
- `[CRITICAL] OVERDUE periodic review: John Smith`

### Email Body Structure
1. **Header:** Logo, application name
2. **Title:** Event type
3. **Summary:** 1–2 line description
4. **Action button:** "View Case" (deep link)
5. **Case details:** Client name, case ID, current state, SLA status
6. **Footer:** Why am I receiving this? Unsubscribe link (for non-critical), privacy notice

### Localization
All notifications support the following languages at MVP:
- English (en)
- Traditional Chinese (zh-HK)
- Simplified Chinese (zh-CN)

## Notification Preferences

| Setting | Default | Description |
|---------|---------|-------------|
| Email enabled | Yes | All events |
| In-app enabled | Yes | All events |
| SMS enabled | No | Only Critical events |
| Digest mode | Off | Daily summary vs. instant |
| Quiet hours | 22:00–07:00 | Suppress non-critical notifications |
| Per-event opt-out | No | All users get all event types initially |

## Delivery Guarantees

- **Email:** At-least-once delivery, retried 3 times with exponential backoff
- **In-app:** Real-time via WebSocket / Server-Sent Events
- **Audit:** Every notification send is logged (recipient, event, timestamp, channel)
- **Failure handling:** Failed notifications are queued and retried; persistent failures alert IT

## Notification Center (In-App)

Users see a notification bell with unread count. Clicking opens:
- List of recent notifications
- Filter by type, priority, date
- Mark as read / mark all as read
- Quick action: "View case" button on each notification

---

*See [`approval-flow.md`](./approval-flow.md) for the workflow context.*
