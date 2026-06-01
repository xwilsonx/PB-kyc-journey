# Risk Mitigation Plan

Detailed mitigation actions for each risk in the risk register.

## Format

For each risk:
- **Mitigation Strategy:** Avoid / Reduce / Transfer / Accept
- **Preventive Actions:** Reduce likelihood
- **Contingent Actions:** Reduce impact if it occurs
- **Owner:** Who is responsible
- **Trigger:** What indicates the risk is materializing
- **Status:** On track / At risk / Action needed

## Top 5 Risks — Detailed Plans

### R-01: Build vs. Buy Decision Delayed

**Strategy:** Avoid + Reduce

**Preventive Actions:**
| # | Action | Owner | Due |
|---|--------|-------|-----|
| 1 | Decision criteria document drafted | Product | Month 0.5 |
| 2 | RFI to top 3 vendors (Pega, Fenergo, Theta Lake) | Procurement | Month 1 |
| 3 | Build cost estimate (in-house) | Engineering | Month 1 |
| 4 | Steering committee decision meeting | Head of PB | Month 1.5 |
| 5 | Backup plan: hybrid (vendor for screening, build for workflow) | Architecture | Month 1 |

**Contingent Actions:**
- If decision slips > 1 month: reduce MVP to 1 market
- If no vendor: increase build team size

**Trigger:** Decision criteria not finalized by Month 0.5; RFI responses not received by Month 1.5

**Status:** On track (assumed)

---

### R-02: Screening Vendor Selection / Contract Delay

**Strategy:** Avoid + Reduce

**Preventive Actions:**
| # | Action | Owner | Due |
|---|--------|-------|-----|
| 1 | Vendor evaluation matrix (price, coverage, latency, support) | Compliance + Procurement | Month 1 |
| 2 | Shortlist 2 vendors (Refinitiv, Dow Jones) | Compliance | Month 1.5 |
| 3 | Issue RFP / PoC agreement | Procurement | Month 2 |
| 4 | Standard contract template review (Legal) | Legal | Month 2 |
| 5 | Sign PoC agreement (start integration) | Procurement | Month 3 |
| 6 | Full contract negotiation | Procurement | Month 4–5 |

**Contingent Actions:**
- Use free OFAC SDN list + manual PEP research for pilot
- Defer real screening to v1.1

**Trigger:** No PoC agreement by Month 3

**Status:** On track (assumed)

---

### R-03: Salesforce CRM Integration

**Strategy:** Reduce

**Preventive Actions:**
| # | Action | Owner | Due |
|---|--------|-------|-----|
| 1 | Get Salesforce API access + sandbox | IT CRM | Month 1 |
| 2 | Data model mapping workshop | IT CRM + Engineering | Month 1.5 |
| 3 | Identify Salesforce admin (key collaborator) | IT CRM | Month 1 |
| 4 | PoC integration (read client data) | Engineering | Month 2 |
| 5 | PoC integration (write KYC status) | Engineering | Month 3 |
| 6 | Custom object creation in Salesforce | IT CRM | Month 3 |

**Contingent Actions:**
- Use SFTP/CSV file exchange for pilot
- Manual CRM updates by admin

**Trigger:** No API access by Month 1; data model mismatch discovered late

**Status:** On track (assumed)

---

### R-04: Regulatory Change During Build

**Strategy:** Reduce

**Preventive Actions:**
| # | Action | Owner | Frequency |
|---|--------|-------|-----------|
| 1 | Quarterly regulatory scan (HKMA, MAS, FCA, FINMA) | Compliance | Quarterly |
| 2 | Rule pack abstraction (config not code) | Engineering | Continuous |
| 3 | Regulator pre-launch sign-off | Compliance | Before pilot |
| 4 | Buffer time at end of each phase | PM | Continuous |

**Contingent Actions:**
- If major change: re-scope affected features
- Communicate impact to steering committee

**Trigger:** Regulatory bulletin published that affects MVP scope

**Status:** Monitor

---

### R-13: Misclassification of Sanctions Hits

**Strategy:** Reduce

**Preventive Actions:**
| # | Action | Owner | Due |
|---|--------|-------|-----|
| 1 | CLM training program | Compliance | Month 6 |
| 2 | QA sampling tool (CLM Lead) | Engineering + Compliance | Month 7 |
| 3 | True Match review by CLM Lead (mandatory) | Compliance | Continuous |
| 4 | False positive rate monitoring | Compliance | Continuous |
| 5 | Conservative default — escalate if uncertain | Engineering | MVP launch |

**Contingent Actions:**
- Periodic portfolio re-screen (catch missed hits)
- Manual review of high-risk dispositions
- If False Positive rate > 30%, retrain CLM

**Trigger:** Disposition quality metrics decline; any regulatory finding

**Status:** On track (assumed)

---

## Risk Monitoring Dashboard

| Risk | Status | Trend | Last Review |
|------|--------|-------|-------------|
| R-01 Build vs Buy | 🟢 On track | → | Week 1 |
| R-02 Vendor Selection | 🟡 At risk | ↓ | Week 1 |
| R-03 CRM Integration | 🟡 At risk | → | Week 1 |
| R-04 Regulatory Change | 🟢 On track | → | Week 1 |
| R-05 Data Privacy | 🟢 On track | → | Week 1 |
| R-06 Security Breach | 🟢 On track | → | Week 1 |
| R-07 Legacy Integration | 🟡 At risk | → | Week 1 |
| R-08 User Adoption | 🟢 On track | → | Week 1 |
| R-09 Resource | 🟡 At risk | ↓ | Week 1 |
| R-10 Cloud vs On-Prem | 🟢 On track | → | Week 1 |
| R-11 Performance | 🟢 On track | → | Week 1 |
| R-12 Vendor Lock-in | 🟢 On track | → | Week 1 |
| R-13 Misclassification | 🟢 On track | → | Week 1 |
| R-14 SLA Breaches | 🟢 On track | → | Week 1 |
| R-15 Scope Creep | 🟡 At risk | ↑ | Week 1 |

Legend:
- 🟢 On track: mitigation in progress
- 🟡 At risk: mitigation delayed or partially effective
- 🔴 Critical: risk materialized, immediate action needed

---

*See [`risk-register.md`](./risk-register.md) for the full risk list.*
