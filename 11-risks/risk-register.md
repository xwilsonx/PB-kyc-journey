# Risk Register

This document identifies, assesses, and plans mitigations for risks to the KYC workflow project.

## Risk Scoring

- **Likelihood:** 1 (very low) to 5 (very high)
- **Impact:** 1 (negligible) to 5 (severe)
- **Score:** Likelihood × Impact
- **Risk Level:** Low (1–6), Medium (7–12), High (13–19), Critical (20–25)

## Top 15 Risks

### R-01: Build vs. Buy Decision Delayed

| | |
|---|---|
| **Category** | Strategic |
| **Likelihood** | 4 |
| **Impact** | 5 |
| **Score** | 20 (Critical) |
| **Owner** | Steering Committee |
| **Description** | If the build vs. buy decision is delayed beyond Month 1, the project timeline slips significantly. Buy path requires vendor selection, contract, implementation partner selection — all multi-month processes. |
| **Mitigation** | Make decision by end of Month 1. Run parallel evaluation (RFI / RFP) of top 2–3 vendors while in-house build option is scoped. Establish decision criteria upfront. Escalate to steering committee if blocked. |
| **Contingency** | If decision slips > 1 month, reduce MVP scope to a single market. |

### R-02: Screening Vendor Selection / Contract Delay

| | |
|---|---|
| **Category** | Procurement |
| **Likelihood** | 4 |
| **Impact** | 4 |
| **Score** | 16 (High) |
| **Owner** | Procurement + Compliance |
| **Description** | Screening vendor (Refinitiv, Dow Jones, ComplyAdvantage) selection and contract can take 3–6 months. Without it, MVP cannot launch. |
| **Mitigation** | Start vendor evaluation in Month 1. Engage procurement early. Have legal pre-cleared standard contract terms. Consider short-term PoC agreement to start integration. |
| **Contingency** | If delayed, use a free / open-source screening service for pilot (e.g., OFAC SDN public list), accept reduced match quality. |

### R-03: Integration with Salesforce CRM

| | |
|---|---|
| **Category** | Technical |
| **Likelihood** | 4 |
| **Impact** | 4 |
| **Score** | 16 (High) |
| **Owner** | IT CRM Team + Engineering |
| **Description** | Salesforce has a complex data model and many API limits. Integration could take longer than expected, and HSBC's Salesforce customization may not match our assumptions. |
| **Mitigation** | Start with API access and PoC integration in Month 1. Conduct detailed data model mapping workshop. Identify Salesforce admin as key collaborator. |
| **Contingency** | If blocked, use a simple CSV import / export for pilot, defer real-time integration. |

### R-04: Regulatory Change During Build

| | |
|---|---|
| **Category** | Compliance |
| **Likelihood** | 3 |
| **Impact** | 5 |
| **Score** | 15 (High) |
| **Owner** | Compliance Lead |
| **Description** | KYC regulations change frequently (e.g., new EU AML package, HKMA updates). Mid-build regulatory changes can invalidate completed work. |
| **Mitigation** | Build rule pack abstraction so changes are config, not code. Quarterly compliance review during build. Engage regulator pre-launch for sign-off. |
| **Contingency** | Add buffer time at end of each phase. Prioritize flexibility over optimization. |

### R-05: Data Privacy / GDPR Non-Compliance

| | |
|---|---|
| **Category** | Compliance / Legal |
| **Likelihood** | 2 |
| **Impact** | 5 |
| **Score** | 10 (Medium) |
| **Owner** | DPO + Legal |
| **Description** | Mishandling PII (over-collection, inadequate consent, breach) can lead to fines up to 4% of global revenue under GDPR. |
| **Mitigation** | DPIA before MVP launch. Privacy by design. DPO reviews key features. Field-level encryption for PII. Data minimization in CDD forms. Annual DPIA refresh. |
| **Contingency** | If a finding is made, immediate remediation plan with DPO sign-off. |

### R-06: Security Breach / Data Leak

| | |
|---|---|
| **Category** | Security |
| **Likelihood** | 2 |
| **Impact** | 5 |
| **Score** | 10 (Medium) |
| **Owner** | CISO + InfoSec |
| **Description** | KYC data is highly sensitive. A breach (external hack or insider) could lead to regulatory fines, client trust loss, and litigation. |
| **Mitigation** | Encryption at rest and in transit. RBAC with least privilege. Annual pen test. SIEM monitoring. Quarterly access review. Insider threat monitoring. |
| **Contingency** | Incident response plan ready. Cyber insurance. 72-hour breach notification process. |

### R-07: Integration with Legacy Core Banking

| | |
|---|---|
| **Category** | Technical |
| **Likelihood** | 3 |
| **Impact** | 3 |
| **Score** | 9 (Medium) |
| **Owner** | IT + Engineering |
| **Description** | HSBC has 20+ legacy systems. Downstream onboarding integration with core banking may be complex. |
| **Mitigation** | Use middleware (Kafka, ESB). Define clear API contracts. Phase the integration. Test in staging environment early. |
| **Contingency** | If downstream integration is too complex, trigger onboarding manually (e.g., file-based) for pilot. |

### R-08: User Adoption Resistance

| | |
|---|---|
| **Category** | Change Management |
| **Likelihood** | 3 |
| **Impact** | 3 |
| **Score** | 9 (Medium) |
| **Owner** | Product + Change Mgmt |
| **Description** | RM, CLM, CS teams may resist the new system, preferring familiar Excel/email. Low adoption defeats the purpose. |
| **Mitigation** | Involve users in design (design partners from each role). Pilot with friendly users first. Comprehensive training. Show quick wins. Gamification (leaderboards). |
| **Contingency** | Phase rollout market by market, learn and adapt. Have RM Managers champion the change. |

### R-09: Resource Constraints (Engineering Talent)

| | |
|---|---|
| **Category** | Resource |
| **Likelihood** | 3 |
| **Impact** | 3 |
| **Score** | 9 (Medium) |
| **Owner** | Engineering Lead + HR |
| **Description** | Hiring experienced engineers with KYC / financial services background is challenging. |
| **Mitigation** | Engage implementation partner (Accenture, Deloitte) to augment team. Use HSBC's existing engineering talent. Cross-train from other internal teams. |
| **Contingency** | Reduce MVP scope. Extend timeline. |

### R-10: Cloud vs. On-Prem Decision

| | |
|---|---|
| **Category** | Strategic / Architecture |
| **Likelihood** | 2 |
| **Impact** | 4 |
| **Score** | 8 (Medium) |
| **Owner** | CIO + CISO |
| **Description** | Decision between cloud (faster, scalable) and on-prem (more controlled, regulatory friendly in some markets) can significantly impact architecture and timeline. |
| **Mitigation** | Decision by end of Month 1. Default to cloud for pilot market (HK) with on-prem option for CH if data residency requires. |
| **Contingency** | Hybrid approach: cloud for non-PII workloads, on-prem for PII. |

### R-11: Performance / Scalability Issues at Scale

| | |
|---|---|
| **Category** | Technical |
| **Likelihood** | 2 |
| **Impact** | 4 |
| **Score** | 8 (Medium) |
| **Owner** | Engineering Lead |
| **Description** | System may not scale to 500 concurrent users and 10K active cases. Performance issues could impact adoption. |
| **Mitigation** | Performance testing from Month 6 onwards. Load test before pilot. Use cloud auto-scaling. Cache aggressively. Database optimization. |
| **Contingency** | Increase infrastructure capacity. Optimize hot paths. Extract screening as separate service. |

### R-12: Vendor Lock-in (Build Approach)

| | |
|---|---|
| **Category** | Technical / Strategic |
| **Likelihood** | 3 |
| **Impact** | 3 |
| **Score** | 9 (Medium) |
| **Owner** | Architecture + Procurement |
| **Description** | Choosing a single cloud provider, screening vendor, or other vendor creates lock-in. |
| **Mitigation** | Use open standards. Abstract vendors behind interfaces. Multi-cloud ready design (where possible). |
| **Contingency** | Long-term migration plan if needed. |

### R-13: Misclassification of Sanctions Hits

| | |
|---|---|
| **Category** | Operational / Compliance |
| **Likelihood** | 3 |
| **Impact** | 5 |
| **Score** | 15 (High) |
| **Owner** | CLM Lead + Compliance |
| **Description** | A True Match might be misclassified as False Positive, leading to onboarding a sanctioned individual. |
| **Mitigation** | Mandatory training for CLM officers. QA sampling. CLM Lead review of all True Match dispositions. False positive rate monitoring. Conservative default (escalate if uncertain). |
| **Contingency** | Periodic portfolio re-screen. Manual review of high-risk dispositions. |

### R-14: Workflow Bottlenecks / SLA Breaches

| | |
|---|---|
| **Category** | Operational |
| **Likelihood** | 4 |
| **Impact** | 3 |
| **Score** | 12 (Medium) |
| **Owner** | KYC Ops Manager |
| **Description** | CLM and CS may not have capacity to meet SLAs, leading to bottlenecks. |
| **Mitigation** | Capacity planning during build. Workload dashboards. Auto-routing. Manager escalation. SLA monitoring. |
| **Contingency** | Temporary contractor support. Reduced SLAs (with Compliance sign-off). Bulk approval for low-risk. |

### R-15: Project Scope Creep

| | |
|---|---|
| **Category** | Project Management |
| **Likelihood** | 4 |
| **Impact** | 3 |
| **Score** | 12 (Medium) |
| **Owner** | Product Owner |
| **Description** | Continuous requests for "just one more feature" can delay MVP. |
| **Mitigation** | Strict MoSCoW prioritization. Change control process. Weekly steering review. "Backlog" for v1.1 / v2.0. |
| **Contingency** | Defer new requests to next release. Communicate trade-offs clearly. |

## Risk Heatmap

```
                  IMPACT
              1     2     3     4     5
LIKELIHOOD
5                                
4              R-09*               R-01  R-15*
3                          R-14  R-03  R-13 R-04
2                    R-11  R-12  R-07  R-06  R-05
1
```
*Note: Simplified view, not all risks shown.

## Risk Summary

| Risk Level | Count |
|------------|-------|
| Critical (20–25) | 1 |
| High (13–19) | 3 |
| Medium (7–12) | 9 |
| Low (1–6) | 2 |
| **Total** | **15** |

## Risk Management Process

1. **Identify:** Risks captured during sprint planning, stakeholder reviews, retrospectives
2. **Assess:** Likelihood × Impact, with subject matter experts
3. **Plan:** Mitigation actions with owners
4. **Monitor:** Weekly status review of top 15 risks
5. **Escalate:** Risks that become issues go to steering committee
6. **Update:** Register updated monthly

## Risk Owners

- **Strategic / Scope:** Head of PB, Product Owner
- **Technical:** Engineering Lead, Architecture
- **Compliance:** Compliance Lead
- **Security:** CISO, InfoSec
- **Operational:** KYC Ops Manager
- **Procurement:** Procurement Lead
- **Resource:** HR, Engineering Lead

## Risk Reporting

- **Weekly:** Top 5 risks reviewed in project standup
- **Monthly:** Full register reviewed in steering committee
- **Quarterly:** Risk profile shared with senior management
- **Ad-hoc:** New critical risks escalated immediately

---

*See [`mitigation-plan.md`](./mitigation-plan.md) for detailed mitigation actions per risk.*
