# Out-of-Scope Items (Forever)

This document clarifies what is **explicitly out of scope** for the KYC workflow application, even in the long term. These items belong to other systems and are listed here to prevent scope creep.

## 1. Adjacent Workflows (Different Systems)

| Item | Description | Owner System |
|------|-------------|--------------|
| **Account Opening** | Opening the bank account after KYC approval | Account Opening System |
| **AML Transaction Monitoring** | Monitoring transactions post-onboarding for suspicious activity | AML Monitoring System |
| **Sanctions Screening on Transactions** | Screening wire transfers and transactions | Sanctions Screening (Transactions) |
| **Tax Reporting (FATCA/CRS)** | Filing tax information to authorities | Tax Reporting System |
| **Trade Surveillance** | Monitoring trading activity | Trade Surveillance System |
| **Card Issuance** | Issuing debit/credit cards | Card Management System |
| **Loan Origination** | Originating loans to clients | Lending System |
| **Mortgage Origination** | Originating mortgages | Mortgage System |
| **Customer Complaints** | Managing client complaints | Complaints Management |
| **Marketing / CRM Campaigns** | Marketing to clients | Marketing / CRM |
| **Client Communications (non-KYC)** | Account statements, marketing | Communications System |
| **Wealth Management Portfolio** | Investment portfolio management | Portfolio Management System |
| **Advisory Services** | Investment advisory | Advisory System |
| **Pricing / Fee Management** | Setting fees for clients | Billing / Pricing System |
| **CRM (Customer Relationship)** | Salesforce handles this | Salesforce CRM |

## 2. Capabilities Owned by Other Systems

| Capability | Current Owner | Future State |
|-----------|---------------|--------------|
| **CRM (master data)** | Salesforce | Continue |
| **Document storage (general)** | OpenText / SharePoint | Continue, KYC integrates |
| **Email (general)** | Corporate email | Continue |
| **SSO** | HSBC corporate IdP | Continue |
| **HR / Employee data** | Workday / SAP HR | Continue |
| **Reporting (general)** | Tableau / Power BI | KYC has its own; integrate with these |
| **Data warehouse** | Enterprise DWH | KYC feeds it |
| **Master data management** | MDM system | KYC consumes client master |
| **Business intelligence** | BI tools | KYC provides data |

## 3. KYC-Related but Out of Scope

| Item | Why Out | Reference |
|------|---------|-----------|
| **Client-facing onboarding portal** | Phase 3 (v3.0) | Different security model |
| **Entity KYC (corporate, trust, fund)** | Phase 2 (v2.0) | Significant additional scope |
| **Complex ownership structures** | Phase 2 (v2.0) | Different CDD form |
| **AI risk scoring** | Phase 2 (v2.0) | Need data, validation |
| **Mobile native app** | Phase 1.2 (v1.2) | Responsive web covers MVP |
| **Video KYC** | Phase 3 (v3.0) | Regulatory acceptance varies |
| **eSignature** | Phase 3 (v3.0) | Different integration |
| **Biometric verification** | Phase 3 (v3.0) | Phase 2 ID vendor first |

## 4. Compliance Topics Out of Scope

| Topic | Why Out |
|-------|---------|
| **AML transaction monitoring** | Different system, post-onboarding |
| **Suspicious Transaction Reporting (STR)** | Different workflow, AML system |
| **Sanctions on transactions** | Different system, AML |
| **Trade-based money laundering (TBML)** | Different system |
| **Tax evasion detection** | Different system, Compliance / Tax |
| **Insider trading detection** | Different system |
| **Market abuse detection** | Different system |
| **Bribery and corruption detection** | Different system |
| **Sanctions on outbound payments** | Different system, wire transfers |
| **PEP on transactions** | Different system |

## 5. Operations Out of Scope

| Topic | Why Out |
|-------|---------|
| **Onboarding training (general)** | HR / Training system |
| **System administration (HSBC network)** | IT Operations |
| **Help desk (general)** | IT Help Desk |
| **Hardware / device management** | IT |
| **Network security (general)** | CISO |
| **Application maintenance (other apps)** | Other teams |

## 6. Decision-Making Authority

For scope clarification, the **Product Owner** has final authority on what is in / out of scope, in consultation with:
- **Engineering Lead** (technical feasibility)
- **Compliance Lead** (regulatory requirements)
- **KYC Ops Manager** (operational needs)
- **Steering Committee** (strategic decisions)

## 7. Scope Creep Prevention

To prevent scope creep:
1. **Change control process** for any new requirements
2. **Monthly review** of scope with stakeholders
3. **Backlog** for items not in current release
4. **MoSCoW** prioritization for all new requests
5. **Impact assessment** before approving scope changes

## 8. What This Means for Stakeholders

If you have a request that is **out of scope**:
1. The Product Owner will help route to the right system owner
2. The request can be added to a "future scope" backlog
3. The request can be re-evaluated at major release boundaries
4. Sometimes a small integration is feasible (e.g., write to a downstream system)

---

*See [`enhancements.md`](./enhancements.md) for the in-scope future roadmap, and [`../../02-requirements/prd.md`](../../02-requirements/prd.md) for the MVP scope.*
