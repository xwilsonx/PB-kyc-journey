# Screening Sub-Process — Detailed Flow

Screening is a critical sub-process that runs during the CLM stage. It is integrated with third-party vendors (e.g., Refinitiv World-Check, Dow Jones Risk & Compliance, ComplyAdvantage).

## Screening Components

| Component | Source | Purpose |
|-----------|--------|---------|
| **Sanctions** | OFAC, UN, EU, HMT, MAS, HKMA, etc. | Identify sanctioned individuals / entities |
| **PEP** | Global PEP databases | Identify politically exposed persons |
| **Adverse Media** | News aggregators | Identify negative news (fraud, corruption, etc.) |
| **Watchlists** | Law enforcement, regulatory | Court orders, asset freezes, etc. |

## Screening Flow

```mermaid
flowchart TD
    Start[Case reaches CLM stage] --> Trigger{Screening<br/>trigger}
    Trigger -- New client / Periodic / Change --> CallAPI[Call Screening API<br/>3rd-party vendor]
    Trigger -- No relevant change --> Skip[Skip auto-screen<br/>use last result < 30 days old]
    CallAPI --> Wait[Wait for results<br/>async, typically 5-30 sec]
    Wait --> Results{Results received?}
    Results -- Timeout / Error --> Retry[Retry up to 3x]
    Retry --> Results
    Results -- Final failure --> Manual[Flag for manual<br/>screening]
    Results -- Success --> Parse[Parse results]
    Parse --> MatchCount{Match<br/>count}
    MatchCount -- 0 --> NoHit[No hit — proceed<br/>to risk rating]
    MatchCount -- 1+ --> HitList[Display hit list<br/>with details]
    HitList --> Disposition[CLM reviews each hit]
    Disposition --> Decision{Disposition}
    Decision -- True Match --> TrueMatchAction[True match:<br/>assign True<br/>+ auto-set High risk]
    Decision -- False Positive --> FalsePos[Mark False Positive<br/>+ reason]
    Decision -- Unclear --> Escalate[Escalate to CLM Lead]
    TrueMatchAction --> RiskRate[Proceed to Risk Rating]
    FalsePos --> RiskRate
    Escalate --> Lead[CLM Lead reviews]
    Lead --> LeadDecision{Decision}
    LeadDecision -- True Match --> TrueMatchAction
    LeadDecision -- False Positive --> FalsePos
    RiskRate --> Continue[Continue normal CLM flow]
```

## Screening Match Disposition

For each screening match, the CLM officer must record:

| Field | Description |
|-------|-------------|
| **Match ID** | Unique vendor match identifier |
| **Disposition** | `TRUE_MATCH` / `FALSE_POSITIVE` / `INCONCLUSIVE` |
| **Reason Code** | Why it's a true match or false positive |
| **Free Text Justification** | Detailed explanation (min 50 chars) |
| **Supporting Evidence** | Optional attachments (e.g., additional client info) |
| **Reviewed By** | CLM officer user ID |
| **Reviewed At** | Timestamp |

## Screening Disposition Reason Codes

### True Match
- `NAME_CONFIRMED_TRUE`
- `DOB_CONFIRMED_TRUE`
- `ID_CONFIRMED_TRUE`
- `MULTIPLE_ATTRIBUTES_MATCH`
- `OTHER` (with text)

### False Positive
- `NAME_SIMILAR_DIFFERENT_DOB`
- `COMMON_NAME_FALSE_MATCH`
- `DIFFERENT_NATIONALITY`
- `DIFFERENT_INDUSTRY`
- `EXPIRED_LIST_ENTRY`
- `DELISTED`
- `OTHER` (with text)

## Screening Data Stored

For audit and re-screening, the system stores:

| Field | Source | Retention |
|-------|--------|-----------|
| Vendor name | Config | 7 years |
| Vendor request ID | Vendor | 7 years |
| Search inputs (name, DOB, nationality) | System | 7 years |
| Match list (raw) | Vendor | 7 years |
| Dispositions (with reason) | User | 7 years |
| Final risk impact (True/False) | Derived | 7 years |

## Re-Screening Policy

| Event | Re-screen? |
|-------|-----------|
| Case in CLM | Yes (initial) |
| Periodic review (annual) | Yes (always) |
| Material change (e.g., name) | Yes |
| New document expires | No (handled by doc expiry tracking) |
| New sanctions list published (e.g., OFAC SDN update) | Re-screen affected clients (batch job) |
| Client dormant reactivation | Yes |

## Vendor Integration Modes

| Mode | Description | Latency |
|------|-------------|---------|
| **Synchronous** | API call from request to response | 5–30 sec |
| **Asynchronous** | Submit request, poll/webhook for result | 1–5 min |
| **Batch** | Daily batch of new/periodic clients | T+1 day |

**MVP approach:** Asynchronous with webhook callback. UI shows "Screening in progress" with polling fallback every 10 sec.

## False Positive Reduction

The system applies pre-filtering to reduce false positives:

1. **Fuzzy match threshold:** Configurable (e.g., 80% similarity)
2. **DOB match:** Strongly weighted
3. **Nationality match:** Medium weight
4. **Industry / occupation:** Optional filter
5. **List age:** Stale entries (> 5 years) demoted

CLM officers can configure these thresholds per jurisdiction.

## Compliance Audit Hooks

Compliance team can:
- View all screening results (read-only)
- Override CLM dispositions (with reason)
- View dispositions by officer (quality control)
- Run portfolio-level re-screens
- Export screening evidence for regulator

---

*See [`../approval-flow.md`](../approval-flow.md) for where this fits in the main workflow.*
