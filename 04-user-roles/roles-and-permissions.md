# User Roles & Permissions

This document defines all user roles, their responsibilities, and their access permissions within the KYC workflow application.

## 1. Primary Roles (Case Workers)

### 1.1 Relationship Manager (RM)

**Profile:**
- **Volume:** ~500 RMs across PB globally
- **Owns:** Client relationship from origination to ongoing service
- **Background:** Relationship-focused, not compliance specialist
- **Tools today:** Salesforce CRM, email, Excel

**Responsibilities in KYC:**
- Initiate KYC for new clients
- Conduct periodic KYC refresh with existing clients
- Collect CDD information from clients
- Upload and organize required documents
- Submit cases to CLM with explanatory notes
- Respond to return requests (correct and resubmit)
- Track case status and follow up

**Typical Day:**
- 5–10 KYC cases in flight at any time
- 30–60 mins per case to collect info and submit
- 50% time on client meetings, 50% on admin tasks

**Key Metrics for RM:**
- Time to submission (after initiation)
- Return rate
- NPS feedback from CLM

### 1.2 CLM Officer (Client Lifecycle Management)

**Profile:**
- **Volume:** ~100 CLM officers globally
- **Owns:** KYC review and risk assessment
- **Background:** Compliance / AML trained
- **Tools today:** Multiple systems (screening, document mgmt, core banking)

**Responsibilities in KYC:**
- Review CDD submissions for completeness
- Verify client identity (manually or via vendor)
- Dispose screening matches
- Assign risk rating
- Apply jurisdiction-specific EDD rules
- Make decision: Approve, Return, Reject, or Escalate
- Maintain quality standards

**Typical Day:**
- 8–15 cases in queue at any time
- 2–4 hours per case
- Specialized by jurisdiction or risk profile

**Key Metrics for CLM:**
- Throughput (cases/day)
- SLA compliance
- Match disposition quality
- Escalation rate

### 1.3 CLM Team Lead (Escalation Layer)

**Profile:**
- **Volume:** ~20 Team Leads globally
- **Owns:** Escalated cases, team quality
- **Background:** Senior CLM with 5+ years experience

**Responsibilities in KYC:**
- Review escalated high-risk or threshold cases
- Second-line review of CLM officer's work
- Quality assurance
- Final CLM-level decision on escalated cases
- Coach and mentor CLM officers
- Report to Compliance

**Key Metrics for CLM Lead:**
- Escalation resolution time
- Override rate
- Team SLA compliance

### 1.4 Client Service (CS) Officer

**Profile:**
- **Volume:** ~80 CS officers globally
- **Owns:** Final onboarding steps and ongoing client service
- **Background:** Operations / client service
- **Tools today:** Core banking, CRM

**Responsibilities in KYC:**
- Final compliance attestation
- Sanity check before onboarding
- Verify regulatory forms (W-8BEN, CRS) are complete
- Trigger downstream onboarding
- Coordinate with account opening team
- Hand off to ongoing client service

**Key Metrics for CS:**
- Time to final approval (after CLM approval)
- Re-work rate from CS
- Onboarding cycle time

---

## 2. Secondary Roles

### 2.1 Compliance Officer / Lead

**Responsibilities:**
- Define and maintain rule packs per jurisdiction
- Monitor portfolio KYC risk
- Review screening dispositions
- Handle regulator inquiries
- Run periodic portfolio re-screens
- Audit trail review
- Sign off on rule changes

### 2.2 KYC Operations Manager

**Responsibilities:**
- Workload balancing across CLM team
- SLA monitoring and reporting
- Process improvement
- User training and onboarding
- Escalation point for blocked cases
- Weekly/monthly operations review

### 2.3 Head of Private Banking

**Responsibilities:**
- Strategic oversight
- Approval authority for very high-risk / VIP cases
- Read-only dashboards
- Performance review

### 2.4 Internal Audit

**Responsibilities:**
- Read-only access to all cases and audit trail
- Periodic audits of KYC process
- Evidence collection for findings
- Control effectiveness testing

### 2.5 IT / System Administrator

**Responsibilities:**
- User provisioning and de-provisioning
- Role assignment
- System configuration
- Integration management
- Issue triage
- Maintenance windows

### 2.6 Data Protection Officer (DPO)

**Responsibilities:**
- Privacy by design review
- Data residency compliance
- Subject access request handling
- DPIA review
- Breach response

---

## 3. Permission Matrix

The following matrix defines what each role can do within the KYC application.

Legend: ✅ = Full access | 👁 = Read-only | ⚠ = Conditional | ❌ = No access

| Capability | RM | CLM Officer | CLM Lead | CS Officer | Compliance | Ops Mgr | Head PB | Audit | IT Admin |
|------------|----|-----------|----------|-----------|------------|---------|---------|-------|----------|
| **Case Creation** |
| Initiate new KYC | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Initiate periodic review | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Cancel own draft | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Case Actions** |
| View own cases | ✅ | ✅ | ✅ | ✅ | 👁 | 👁 | 👁 | 👁 | 👁 |
| View all cases in jurisdiction | ❌ | ✅ | ✅ | ✅ | 👁 | 👁 | 👁 | 👁 | 👁 |
| View cross-jurisdiction cases | ❌ | ❌ | ⚠ | ❌ | ✅ | ⚠ | 👁 | 👁 | 👁 |
| Edit CDD form | ✅ (own) | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Edit CDD on returned case | ✅ | ⚠ (read) | ⚠ (read) | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Upload documents | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Delete documents | ✅ (own draft) | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Submit to CLM | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Approve (CLM) | ❌ | ✅ | ✅ | ❌ | ⚠ (override) | ❌ | ❌ | ❌ | ❌ |
| Return to RM | ❌ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Reject | ❌ | ✅ | ✅ | ✅ | ⚠ (override) | ❌ | ❌ | ❌ | ❌ |
| Escalate to CLM Lead | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Final approve (CS) | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Re-open closed case | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Screening** |
| Trigger screening | ❌ | ✅ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| View screening results | ⚠ (own) | ✅ | ✅ | ⚠ (own stage) | ✅ | 👁 | 👁 | 👁 | 👁 |
| Dispose screening match | ❌ | ✅ | ✅ | ❌ | ⚠ (override) | ❌ | ❌ | ❌ | ❌ |
| **Risk Rating** |
| Assign risk rating | ❌ | ✅ | ✅ | ❌ | ⚠ (override) | ❌ | ❌ | ❌ | ❌ |
| Override risk rating | ❌ | ❌ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Reports & Dashboards** |
| RM dashboard (own) | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| CLM dashboard (team) | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| CS dashboard (team) | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Manager dashboard | ❌ | ❌ | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| Compliance dashboard | ❌ | ❌ | ❌ | ❌ | ✅ | ⚠ | ✅ | 👁 | ❌ |
| Pre-built reports | ✅ (own) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 👁 | ❌ |
| Ad-hoc report builder | ❌ | ❌ | ⚠ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ |
| **Administration** |
| User management | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Role assignment | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Rule pack authoring | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| System config | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Integration config | ❌ | ❌ | ❌ | ❌ | ⚠ | ❌ | ❌ | ❌ | ✅ |
| **Audit** |
| View audit trail | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | 👁 | ✅ | ⚠ (security) |
| Export audit evidence | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ✅ | ❌ |

---

## 4. RACI Matrix

For key KYC activities:

| Activity | RM | CLM | CLM Lead | CS | Compliance | Head PB |
|----------|----|----|----------|----|-----------|---------| 
| Initiate KYC | **R/A** | C | I | I | I | I |
| Collect CDD | **R** | C | I | I | I | I |
| Upload documents | **R** | I | I | I | I | I |
| Submit to CLM | **R/A** | I | I | I | I | I |
| Review CDD completeness | C | **R/A** | C | I | I | I |
| Run screening | I | **R** | A | I | C | I |
| Dispose screening matches | I | **R** | **A** | I | C | I |
| Assign risk rating | C | **R** | **A** | I | C | I |
| CLM decision (approve/return/reject) | I | **R** | **A** | I | C | I |
| Escalate | I | **R** | **A** | I | I | I |
| Final compliance check | I | C | C | **R/A** | C | I |
| CS final decision | I | I | I | **R/A** | C | I |
| Trigger onboarding | I | I | I | **R/A** | I | I |
| Periodic review trigger | **R** | C | C | I | I | I |
| Rule pack definition | C | C | C | C | **R/A** | A |
| Override risk rating | I | C | **R** | I | **A** | I |
| High-risk VIP approval | C | C | C | C | R | **A** |

Legend: R = Responsible, A = Accountable, C = Consulted, I = Informed

---

## 5. Hierarchy & Reporting

```
Head of Private Banking
        │
        ├── RM Manager
        │       ├── Relationship Manager (RM)
        │       └── Relationship Manager (RM)
        │
        ├── KYC Operations Manager
        │       ├── CLM Team Lead
        │       │       ├── CLM Officer
        │       │       └── CLM Officer
        │       └── CLM Team Lead (other market)
        │
        ├── CS Manager
        │       ├── CS Officer
        │       └── CS Officer
        │
        ├── Compliance Lead
        │       ├── Compliance Officer
        │       └── Compliance Officer
        │
        └── DPO
```

---

## 6. Authentication & SSO

- All users authenticate via HSBC corporate SSO (SAML 2.0 or OIDC)
- Role and team membership pulled from corporate directory (e.g., Active Directory)
- Group membership in AD drives application role assignment (no manual role assignment in app)
- MFA mandatory for all users
- Session timeout: 30 minutes of inactivity
- Privileged roles (CLM Lead, Compliance, Admin) require step-up auth for sensitive actions

---

*See [`personas.md`](./personas.md) for detailed persona descriptions, and [`../../06-user-stories/`](../../06-user-stories/) for user stories per role.*
