# Measurement Plan

Defines how KPIs are measured, collected, and reported.

## 1. Data Sources

| KPI Category | Primary Source | Secondary Source |
|--------------|---------------|------------------|
| Business Outcome | KYC database (case state) | User surveys, audit reports |
| Operational | KYC database (state transitions, timestamps) | SLA engine |
| Technical | APM (Datadog), logs, metrics (Prometheus) | Synthetic monitoring |
| Adoption | Application logs, user analytics | LMS, support tickets |
| Security | SIEM (Splunk), DLP, IAM logs | Pen test reports |
| Compliance | KYC database (rule pack, screening), audit reports | DPO reports |

## 2. Data Collection

### 2.1 Automatic Collection

Most operational, technical, and adoption KPIs are calculated from existing data:

- **Case state transitions:** Captured in `case_event` table
- **SLA calculations:** Computed from timestamps + business hours
- **User actions:** Captured in audit log
- **System metrics:** Prometheus + Grafana
- **APM:** Datadog/New Relic
- **Logs:** ELK stack

### 2.2 Manual Collection

Some KPIs require manual input or surveys:

- **NPS scores:** Quarterly user surveys (SurveyMonkey / Typeform)
- **Audit findings:** Annual internal audit + regulator reports
- **Pen test findings:** Annual + post-release pen test reports
- **Quality control sampling:** Manual review by CLM Lead
- **DPO / Compliance review:** Periodic review meetings

### 2.3 Survey Cadence

| Survey | Frequency | Audience | Tool |
|--------|-----------|----------|------|
| RM NPS | Quarterly | All RMs | SurveyMonkey |
| CLM NPS | Quarterly | All CLM | SurveyMonkey |
| CS NPS | Quarterly | All CS | SurveyMonkey |
| Client NPS | Post-onboarding | All onboarded clients | Email survey |
| System satisfaction | Bi-annually | All users | SurveyMonkey |

## 3. Data Quality

### 3.1 Data Quality Rules

- **Accuracy:** KPIs calculated from system of record (KYC DB) for operational data
- **Timeliness:** Dashboards refresh at least daily
- **Completeness:** No missing data points in critical KPIs
- **Consistency:** Same calculation across all reports
- **Auditability:** All KPI calculations traceable to source data

### 3.2 Validation

- Daily automated data quality checks
- Weekly manual review of KPI calculations
- Quarterly audit of KPI definitions

## 4. Reporting

### 4.1 Reports

| Report | Frequency | Audience | Format | Owner |
|--------|-----------|----------|--------|-------|
| Executive Summary | Monthly | Steering Committee | Slide deck | Product Owner |
| Operations Review | Weekly | KYC Ops Manager | Dashboard + email | KYC Ops Manager |
| Engineering Metrics | Continuous | Engineering | Grafana dashboards | SRE |
| Compliance Review | Weekly | Compliance Lead | Dashboard | Compliance |
| Officer Performance | Monthly | CLM/CS Managers | Spreadsheet | CLM Lead |
| Quarterly Business Review | Quarterly | Senior Mgmt | Slide deck | Head of PB |
| KPI Definition Document | Annually | All | This document | Product Owner |

### 4.2 Distribution

- Dashboards: Web-based, accessible to all stakeholders
- Email digests: Automated for non-dashboard users
- Slide decks: For executive audiences
- Ad-hoc reports: For deep-dives

## 5. Data Retention

| Data Type | Retention |
|-----------|-----------|
| KPI values (calculated) | 3 years |
| KPI source data | 7 years (or per jurisdiction) |
| Survey responses | 3 years (anonymized after 1 year) |
| Dashboard screenshots | 1 year |

## 6. Roles & Responsibilities

| Role | Responsibility |
|------|---------------|
| **Product Owner** | Defines business KPIs, reports to steering |
| **KYC Ops Manager** | Monitors operational KPIs, drives improvements |
| **Engineering Lead** | Monitors technical KPIs, manages SLOs |
| **Compliance Lead** | Monitors compliance KPIs, escalates issues |
| **DPO** | Monitors privacy KPIs |
| **CISO / InfoSec** | Monitors security KPIs |

---

*See [`kpis.md`](./kpis.md) for the full KPI catalog.*
