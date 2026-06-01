# Key Performance Indicators (KPIs)

This document defines the success metrics for the KYC workflow application. KPIs are measured at multiple levels: project, business outcome, operational, and technical.

## 1. Business Outcome KPIs (12-Month Targets)

These are the "did we deliver value?" metrics. Reported monthly to senior management.

| # | KPI | Baseline | Target (12 mo) | Measurement |
|---|-----|----------|----------------|-------------|
| BO-1 | Onboarding cycle time (avg business days) | 14–28 days | 5–7 days | From initiation to APPROVED |
| BO-2 | Rework rate (% of cases returned at any stage) | 30% | < 5% | Cases with ≥ 1 return / total cases |
| BO-3 | Periodic review on-time completion | 60% | 95% | Reviews completed by due date / total due |
| BO-4 | RM NPS (Net Promoter Score) | N/A (new) | > 50 | Quarterly survey |
| BO-5 | Client NPS at onboarding | 45 | > 70 | Post-onboarding survey |
| BO-6 | Audit evidence collection time | 2 weeks | < 1 hour | Time to export regulator evidence |
| BO-7 | Regulatory findings (P1) related to KYC | Baseline | -80% | Annual audit |
| BO-8 | Operational cost per KYC case | Baseline | -30% | (Ops cost / cases) |
| BO-9 | First-time-right submission rate | 70% | > 95% | Cases with no return / total cases |
| BO-10 | Sanctions/PEP hit false negative rate | Unknown | 0% | Quality review of dispositions |

## 2. Operational KPIs (Daily/Weekly)

Tracked on dashboards. Reported weekly to Ops Manager.

### 2.1 Volume

| # | KPI | Target | Notes |
|---|-----|--------|-------|
| OP-1 | Cases initiated (weekly) | Track | By jurisdiction, by RM team |
| OP-2 | Cases in progress (snapshot) | < 1500 active | Aging buckets |
| OP-3 | Cases completed (weekly) | Track | By stage, by risk |
| OP-4 | Periodic reviews due (next 30/60/90 days) | Track | Forecast |

### 2.2 Cycle Time

| # | KPI | Target | Notes |
|---|-----|--------|-------|
| OP-5 | RM submission time (initiation to submit) | 5 BD | Per case |
| OP-6 | CLM decision time | 3–7 BD by risk | Per case |
| OP-7 | CS decision time | 2–5 BD by risk | Per case |
| OP-8 | End-to-end cycle time (P50) | 7 BD | Median |
| OP-9 | End-to-end cycle time (P90) | 15 BD | 90th percentile |

### 2.3 SLA Compliance

| # | KPI | Target | Notes |
|---|-----|--------|-------|
| OP-10 | Overall SLA compliance % | > 90% | Across all stages and risk levels |
| OP-11 | RM SLA compliance % | > 90% | |
| OP-12 | CLM SLA compliance % (Low) | > 90% | |
| OP-13 | CLM SLA compliance % (Medium) | > 85% | |
| OP-14 | CLM SLA compliance % (High) | > 80% | |
| OP-15 | CS SLA compliance % | > 90% | |
| OP-16 | SLA at-risk cases (active) | < 5% of WIP | Real-time |

### 2.4 Quality

| # | KPI | Target | Notes |
|---|-----|--------|-------|
| OP-17 | Return rate at CLM | < 5% | Of submitted cases |
| OP-18 | Return rate at CS | < 3% | Of CLM-approved cases |
| OP-19 | Screening disposition true-match rate | Track | True matches / total dispositions |
| OP-20 | Screening disposition false-positive rate | 70–85% | (Industry norm) |
| OP-21 | Risk rating override rate | < 10% | Of rated cases |
| OP-22 | Doc expiry on time | > 95% | Renewed before expiry |

### 2.5 Workload

| # | KPI | Target | Notes |
|---|-----|--------|-------|
| OP-23 | CLM cases per officer (avg) | 8–12 | Daily snapshot |
| OP-24 | CS cases per officer (avg) | 5–8 | Daily snapshot |
| OP-25 | Workload variance (std dev) | Track | Evenness across team |

## 3. Technical KPIs (Continuous Monitoring)

Tracked via APM (Datadog/New Relic). Reported monthly.

### 3.1 Performance

| # | KPI | Target | Measurement |
|---|-----|--------|-------------|
| T-1 | Page load time (P95) | < 2 seconds | All pages |
| T-2 | Page load time (P99) | < 4 seconds | All pages |
| T-3 | API response time (P95) | < 500 ms | All endpoints |
| T-4 | API response time (P99) | < 1 second | All endpoints |
| T-5 | Time to Interactive (TTI) | < 3 seconds | Largest Contentful Paint < 2.5s |
| T-6 | Search response time | < 1 second | OpenSearch queries |

### 3.2 Availability

| # | KPI | Target | Notes |
|---|-----|--------|-------|
| T-7 | Uptime | > 99.9% | Monthly |
| T-8 | Mean Time Between Failures (MTBF) | > 720 hours | Track |
| T-9 | Mean Time To Recovery (MTTR) | < 30 minutes | Track |
| T-10 | RPO (Recovery Point Objective) | < 1 hour | Tested quarterly |
| T-11 | RTO (Recovery Time Objective) | < 4 hours | Tested quarterly |

### 3.3 Reliability

| # | KPI | Target | Notes |
|---|-----|--------|-------|
| T-12 | Error rate (5xx) | < 0.1% of requests | |
| T-13 | Error rate (4xx due to bugs) | < 0.5% | Excluding expected 4xx |
| T-14 | Failed screening jobs | < 1% of submissions | Async |
| T-15 | Failed notifications | < 0.5% | |
| T-16 | Failed webhooks | < 0.1% | With retry |

### 3.4 Scalability

| # | KPI | Target | Notes |
|---|-----|--------|-------|
| T-17 | Concurrent users supported | 500 | Load tested |
| T-18 | Active cases supported | 10,000 | Performance tested |
| T-19 | Database response time (P95) | < 100 ms | |
| T-20 | Cache hit rate | > 80% | Redis |

## 4. Adoption / Engagement KPIs

Tracked to ensure user adoption.

| # | KPI | Target | Measurement |
|---|-----|--------|-------------|
| A-1 | DAU / MAU ratio (Daily Active / Monthly Active) | > 60% | Application logs |
| A-2 | Avg cases handled per RM per month | > 5 | Track |
| A-3 | Avg cases handled per CLM per day | > 5 | Track |
| A-4 | Login frequency per user | > 4x/week | Track |
| A-5 | Feature usage (which features are used) | Track | Telemetry |
| A-6 | Mobile / tablet usage % | > 20% | After v1.1 |
| A-7 | Self-service rate (RM self-resolves status) | > 80% | Vs. asking CLM/CS |
| A-8 | Training completion | 100% of users | LMS data |
| A-9 | Help desk tickets per user per month | < 1 | Support data |

## 5. Security KPIs

Tracked by InfoSec / DPO.

| # | KPI | Target | Notes |
|---|-----|--------|-------|
| S-1 | P1 security incidents | 0 | Per quarter |
| S-2 | Data breaches | 0 | Per year |
| S-3 | Vulnerabilities (high) open | < 5 | At any time |
| S-4 | Vulnerabilities (critical) open | 0 | SLA 24h |
| S-5 | Pen test findings (P1) | 0 | Annual |
| S-6 | Access review completion | 100% | Quarterly |
| S-7 | MFA adoption | 100% | All users |
| S-8 | Encryption coverage (PII) | 100% | Field-level |
| S-9 | Failed login attempts (suspicious) | < 10/day | SIEM |
| S-10 | DLP alerts investigated | 100% | Within SLA |

## 6. Compliance KPIs

Tracked by Compliance Lead.

| # | KPI | Target | Notes |
|---|-----|--------|-------|
| C-1 | Periodic review on-time rate | > 95% | |
| C-2 | Periodic review backlog | 0 | Cases overdue |
| C-3 | Sanctions re-screen on schedule | 100% | Daily batch |
| C-4 | PEP list currency | < 7 days old | |
| C-5 | Sanctions list currency | < 1 day old | |
| C-6 | Rule pack update frequency | Quarterly | Or as needed |
| C-7 | Audit findings (P1) | 0 | Per audit |
| C-8 | Audit findings (P2) closure time | < 30 days | |
| C-9 | Quality control sample findings | < 5% fail | Per quarter |
| C-10 | Disposition quality (CLM Lead override rate) | < 5% | |

## 7. KPI Dashboards

### 7.1 Executive Dashboard (Steering Committee)

- Business Outcome KPIs (BO-1 to BO-10)
- Adoption metrics (A-1, A-7, A-8)
- Security KPIs (S-1, S-2)
- Compliance KPIs (C-1, C-2, C-7)

**Refresh:** Monthly

### 7.2 Operations Dashboard (KYC Ops Manager)

- All Operational KPIs (OP-1 to OP-25)
- Adoption metrics
- Workload by team / officer

**Refresh:** Daily

### 7.3 Engineering Dashboard (Engineering Lead)

- Technical KPIs (T-1 to T-20)
- Error rates
- Deployment frequency

**Refresh:** Real-time (Grafana)

### 7.4 Compliance Dashboard (Compliance Lead)

- Compliance KPIs (C-1 to C-10)
- Quality metrics
- Officer performance

**Refresh:** Daily

### 7.5 RM / CLM / CS Dashboards (Role-specific)

- Personal workload
- Personal SLA
- Personal quality

**Refresh:** Real-time

## 8. KPI Reporting Cadence

| Report | Frequency | Audience | Owner |
|--------|-----------|----------|-------|
| Executive summary | Monthly | Steering Committee | Product Owner |
| Operations review | Weekly | KYC Ops Manager | KYC Ops Manager |
| Engineering metrics | Continuous | Engineering Lead | SRE |
| Compliance review | Weekly | Compliance Lead | Compliance Lead |
| Officer performance | Monthly | Managers | CLM/CS Lead |
| Quarterly business review | Quarterly | Senior management | Head of PB |

## 9. KPI Definitions & Calculations

### 9.1 Cycle Time

```
Cycle Time (BD) = Business days from case creation to APPROVED state
                = APPROVED timestamp - created_at timestamp (excluding non-business hours)
```

### 9.2 SLA Compliance

```
SLA Compliant = (Case completed within SLA) = true
SLA Compliance % = (SLA Compliant cases) / (Total completed cases) × 100
```

### 9.3 Rework Rate

```
Returned Case = Case with ≥ 1 RETURN event
Rework Rate % = (Returned cases) / (Total submitted cases) × 100
```

### 9.4 NPS

```
NPS = % Promoters (9-10) - % Detractors (0-6)
Quarterly survey sent to all users.
```

## 10. OKRs (Annual)

Sample OKRs for Year 1:

### Objective: Deliver fast, compliant KYC for Private Bank

| KR | Target |
|----|--------|
| Onboard 95% of HNW clients within 7 BD | 95% |
| Achieve 95% periodic review on-time | 95% |
| Reach RM NPS > 50 | 50 |
| Reach Client NPS at onboarding > 70 | 70 |
| Zero P1 audit findings | 0 |

### Objective: Operational Excellence

| KR | Target |
|----|--------|
| Maintain SLA compliance > 90% | 90% |
| Reduce rework rate to < 5% | < 5% |
| Reduce ops cost per case by 30% | -30% |
| User adoption (DAU/MAU) > 60% | 60% |

### Objective: Compliance & Security Posture

| KR | Target |
|----|--------|
| Zero data breaches | 0 |
| Zero P1 audit findings | 0 |
| 100% PII encryption coverage | 100% |
| 100% MFA coverage | 100% |

---

*See [`measurement-plan.md`](./measurement-plan.md) for the data collection plan, and [`dashboard-specs.md`](./dashboard-specs.md) for dashboard specifications.*
