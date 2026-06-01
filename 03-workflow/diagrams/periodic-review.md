# Periodic Review Flow

Periodic KYC reviews (also called "refresh" or "re-KYC") are required at regular intervals (typically annually) and on trigger events.

## Triggers

### Scheduled (Time-Based)
- **Annual review:** 12 months from last KYC approval (or from client onboarding for new clients)
- **High-risk clients:** 6 months (configurable per jurisdiction)
- **PEP clients:** 6 months

### Event-Driven (Trigger-Based)
- Material change in client profile (name, address, nationality, occupation)
- Large transaction spike (exceeds threshold defined in monitoring system)
- Adverse media hit on existing client
- Change in beneficial ownership / UBO
- Account dormancy reactivation
- Change in risk rating from external source
- Regulatory directive (specific to jurisdiction)
- RM or CLM requests re-review

## Periodic Review Process

```mermaid
flowchart TD
    Trigger[Periodic Review Trigger] --> Notify[Notify RM 90/60/30/7 days before]
    Notify --> Start[RM starts review]
    Start --> Prefill[System pre-fills<br/>existing client data]
    Prefill --> Confirm{RM confirms<br/>or updates?}

    Confirm -- No changes --> SelfAttest[RM self-attestation<br/>no material change]
    SelfAttest --> QuickCheck{Trivial?<br/>Low risk +<br/>no triggers}
    QuickCheck -- Yes --> LightReview[Light Review:<br/>CLM confirms → CS confirms]
    QuickCheck -- No --> FullReview

    Confirm -- Changes made --> Update[RM updates<br/>CDD data +<br/>new documents]
    Update --> TriggerCheck{Trigger events<br/>present?}
    TriggerCheck -- Yes --> FullReview[Full Review:<br/>RM → CLM → CS<br/>same as new KYC]
    TriggerCheck -- No --> StandardReview[Standard Periodic:<br/>RM → CLM → CS<br/>lighter CDD]

    LightReview --> Done([Reviewed])
    StandardReview --> Done
    FullReview --> Done
```

## Periodic Review SLAs

| Step | SLA (BD) |
|------|----------|
| RM completion | 14 days from trigger |
| CLM completion | 7 days from RM submission |
| CS completion | 3 days from CLM approval |
| **Total** | **24 days** |

## Light Review vs Standard vs Full

| Aspect | Light Review | Standard Periodic | Full Review |
|--------|--------------|-------------------|-------------|
| Trigger | Low risk, no events, no changes | Standard risk or minor changes | High risk, events, or major changes |
| CDD | Self-attestation only | Confirm + targeted updates | Complete re-do |
| Documents | None required | Re-confirm existing + any new | Re-upload all |
| Screening | Re-run (light) | Full screening | Full screening + EDD |
| Approval Path | CLM confirms + CS confirms | RM → CLM → CS | RM → CLM → CS + CLM Lead if High |
| SLA | 5 days | 24 days | Same as new KYC (15–20 days) |

## Re-Approval Implications

After periodic review:
- KYC validity extended by **12 months** (6 months for high-risk)
- Next periodic review scheduled automatically
- Client data in Salesforce updated with refresh date
- Audit trail records the review cycle

## Periodic Review Dashboard Metrics

- Reviews due in 90/60/30 days
- Reviews in progress (by stage)
- Reviews overdue (with aging)
- Reviews completed on time (%)
- Average cycle time for periodic review
- Risk rating distribution among completed reviews

---

*See [`../approval-flow.md`](../approval-flow.md) for the main workflow.*
