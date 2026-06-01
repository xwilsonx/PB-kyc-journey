# SLA Matrix — KYC Workflow

This document defines the Service Level Agreements (SLAs) for each workflow stage, broken down by risk level and jurisdiction. SLAs are measured in **business hours** unless otherwise noted, and **pause** when a case is in `IN_REMEDIATION`.

## SLA Definitions

| Term | Definition |
|------|------------|
| **Business Day** | Monday–Friday, 09:00–18:00 local time, excluding public holidays |
| **SLA Clock Start** | When the case enters a stage (e.g., submitted to CLM) |
| **SLA Clock Pause** | When case moves to `IN_REMEDIATION` (awaiting client) |
| **SLA Clock Resume** | When case returns from `IN_REMEDIATION` |
| **SLA Breach** | Case exceeds SLA with no decision action |

## SLA Table (Default — Configurable per Jurisdiction)

### RM Stage (Initiation → Submission)

| Risk Profile | SLA (BD) | Reminder | Escalation |
|--------------|----------|----------|------------|
| All | 5 | Day 3 (RM) | Day 5 (RM Manager) |

### CLM Stage (Submission → Decision)

| Risk Profile | SLA (BD) | Reminder | Escalation |
|--------------|----------|----------|------------|
| Low | 3 | Day 2 (CLM Officer) | Day 3 (CLM Lead) |
| Medium | 5 | Day 3 (CLM Officer) | Day 5 (CLM Lead) |
| High | 7 | Day 5 (CLM Officer, CLM Lead) | Day 7 (CLM Lead, Compliance) |
| Escalated to CLM Lead | 10 | Day 7 | Day 10 (Compliance) |

### CS Stage (CLM Approval → Final Decision)

| Risk Profile | SLA (BD) | Reminder | Escalation |
|--------------|----------|----------|------------|
| Low | 2 | Day 1 (CS Officer) | Day 2 (CS Manager) |
| Medium | 2 | Day 1 (CS Officer) | Day 2 (CS Manager) |
| High | 5 | Day 3 (CS Officer, CS Manager) | Day 5 (CS Manager, Compliance) |

### End-to-End Target (RM Submission → Final Approval)

| Profile | Target (BD) |
|---------|-------------|
| Standard (Low/Medium) | 7–10 |
| High Risk | 15–20 |
| Complex / UHNW | 20–30 |

## Jurisdiction Overrides

Each jurisdiction can override the defaults. Example for **Hong Kong (HKMA)**:

| Stage | Standard | High Risk |
|-------|----------|-----------|
| RM | 5 | 5 |
| CLM | 3 | 7 |
| CLM Lead | 10 | 10 |
| CS | 2 | 5 |

Example for **Switzerland (FINMA)** — generally stricter:

| Stage | Standard | High Risk |
|-------|----------|-----------|
| RM | 4 | 4 |
| CLM | 4 | 8 |
| CLM Lead | 10 | 10 |
| CS | 3 | 5 |

## Periodic Review SLAs

| Trigger | SLA |
|---------|-----|
| Auto-creation of periodic review | 30 days before annual due date |
| RM completion | 14 days from trigger |
| CLM completion | 7 days from RM submission |
| CS completion | 3 days from CLM approval |
| **Total periodic review SLA** | **24 days from trigger to approval** |

## SLA Monitoring

- **Real-time:** SLA countdown shown on case detail and in queues
- **80% threshold:** Yellow warning banner
- **100% threshold:** Red banner, escalation triggered
- **Daily digest:** KYC Ops Manager and Compliance receive list of breached cases
- **Weekly report:** SLA compliance % per role, per jurisdiction

## Pause / Resume Rules

| State | SLA Clock |
|-------|-----------|
| DRAFT | Not started |
| SUBMITTED | Running |
| IN_CLM_REVIEW | Running |
| SCREENING_HIT | Running (still CLM's responsibility) |
| ESCALATED_CLM | Running |
| RETURNED_TO_RM | **Reset on return, run from resubmission** |
| IN_CS_REVIEW | Running |
| RETURNED_TO_CLM | **Reset on return, run from resubmission** |
| IN_REMEDIATION | **Paused** |
| APPROVED | Stopped (terminal) |
| REJECTED | Stopped (terminal) |

## Working Hours & Holidays

- Each jurisdiction has its own working hours and holiday calendar
- SLAs are calculated in **local business hours**
- Holiday calendars are configurable and managed by Compliance / IT

## SLA Breach Consequences

| Severity | Action |
|----------|--------|
| **Soft breach** (1–2 days over) | Manager visibility only |
| **Hard breach** (3+ days over) | Manager + Compliance notification, root cause required |
| **Repeated hard breach** (3+ in a quarter) | Performance review discussion |
| **Regulatory SLA miss** (e.g., periodic review overdue) | Compliance incident logged, regulator notification may be required |

## Dashboard SLA Metrics

| Metric | Definition |
|--------|------------|
| SLA Compliance % | % of cases completed within SLA |
| Avg Cycle Time | Mean business days from initiation to approval |
| P90 Cycle Time | 90th percentile cycle time |
| Breach Rate | % of cases that breached SLA |
| Aging WIP | Count of in-progress cases by age bucket (0–3, 4–7, 8–14, 15+ days) |

---

*See [`approval-flow.md`](./approval-flow.md) for the full workflow definition.*
