# User Stories — Compliance

Compliance owns rule packs, regulatory mapping, portfolio oversight, and audit support.

---

## US-COMP-001 [M, 3 pts] — View Compliance Dashboard

**As a** Compliance Officer
**I want to** see a portfolio-level dashboard
**So that** I understand the KYC health of the entire book

**Acceptance Criteria:**
```
Given I am logged in as Compliance
When I open the compliance dashboard
Then I see:
  - Total active KYC cases (by stage, risk, jurisdiction)
  - Periodic review status (on time, due soon, overdue)
  - KYC risk distribution (Low/Med/High)
  - Screening hit rate (last 30 days)
  - SLA compliance %
  - Reject rate and reasons
  And I can filter by jurisdiction, RM, team, date
  And I can export the view
```

---

## US-COMP-002 [M, 3 pts] — Author Rule Pack

**As a** Compliance Officer
**I want to** create and edit rule packs per jurisdiction
**So that** the system enforces jurisdiction-specific KYC requirements

**Acceptance Criteria:**
```
Given I am in the Rule Pack Authoring UI
When I create/edit a rule pack for a jurisdiction
Then I can define:
  - Required CDD fields
  - Required documents (with examples)
  - Risk matrix (factors and weights)
  - Approval thresholds (when Lead/Compliance is required)
  - SLAs per stage and risk
  - Escalation paths
  - Notification templates
  And I can preview the rule pack
  And I can save as draft or publish
  And I must provide an effective date
  And the change requires secondary approval (e.g., Head of Compliance)
```

---

## US-COMP-003 [M, 3 pts] — View Rule Pack History

**As a** Compliance Officer
**I want to** see all versions of a rule pack
**So that** I can audit changes over time

**Acceptance Criteria:**
```
Given I am viewing a rule pack
When I open the History tab
Then I see all versions with:
  - Version number, effective date, author, approver
  - Change summary
  And I can compare any two versions (diff view)
  And I can revert to a previous version (with approval)
```

---

## US-COMP-004 [M, 3 pts] — Re-Screen Portfolio (Bulk)

**As a** Compliance Officer
**I want to** trigger a portfolio-wide re-screen
**So that** we respond to new sanctions list updates

**Acceptance Criteria:**
```
Given a major sanctions list update happens (e.g., new OFAC SDN)
When I trigger a bulk re-screen
Then I select the scope (jurisdiction, risk level, segment)
  And the system queues re-screening for all matching clients
  And results come back asynchronously
  And I see a progress dashboard (X% complete)
  And new hits are flagged for CLM review
  And the bulk re-screen is logged in the audit trail
```

---

## US-COMP-005 [M, 3 pts] — Override CLM Decision

**As a** Compliance Officer
**I want to** override a CLM decision in exceptional cases
**So that** regulatory requirements are met

**Acceptance Criteria:**
```
Given I see a case where CLM made a decision I disagree with
When I click "Override Decision"
Then I must provide:
  - Reason for override
  - New decision (approve/reject)
  And the override is logged in the audit trail
  And CLM and CLM Lead are notified
  And the case is updated
  And I have full audit trail of the override
```

---

## US-COMP-006 [M, 2 pts] — View All Cases (Read-Only)

**As a** Compliance Officer
**I want to** see all KYC cases across the firm
**So that** I can perform oversight

**Acceptance Criteria:**
```
Given I am logged in as Compliance
When I open the case search
Then I can search across all jurisdictions and markets
  And see any case in read-only mode
  And view full timeline, documents, decisions
  And export case evidence
```

---

## US-COMP-007 [M, 3 pts] — Export Audit Evidence Package

**As a** Compliance Officer
**I want to** export a complete audit evidence package
**So that** I can respond to regulator inquiries

**Acceptance Criteria:**
```
Given I need to provide evidence to a regulator
When I open the Export Tool
Then I can:
  - Select one or more cases
  - Choose evidence type (full case, screening history, audit trail, decisions)
  - Generate a tamper-evident zip package
  And the package includes:
  - Case summary, all CDD data, all documents, audit trail
  - Digital signature of the package
  And the export is logged
  And the package integrity can be verified
```

---

## US-COMP-008 [M, 2 pts] — Receive Critical Alerts

**As a** Compliance Officer
**I want to** be alerted to critical events
**So that** I can respond immediately

**Acceptance Criteria:**
```
Given certain events occur (sanctions hit confirmed, fraud suspected, mass SLA breach)
When the event happens
Then I receive immediate notification via:
  - Email
  - In-app (red banner)
  - SMS (for the most critical)
  And the alert includes case details and a link to investigate
```

---

## US-COMP-009 [M, 3 pts] — Regulatory Exam Workspace

**As a** Compliance Officer
**I want to** set up a workspace for a regulatory exam
**So that** I can collaborate and gather evidence efficiently

**Acceptance Criteria:**
```
Given a regulator is conducting an exam
When I create an exam workspace
Then I can:
  - Add cases of interest (sample)
  - Invite team members
  - Track evidence requests
  - Set deadlines
  - Comment on cases
  And the workspace is private to invited members
  And progress is tracked
  And the workspace can be exported as a final report
```

---

## US-COMP-010 [M, 3 pts] — Generate Regulator Report

**As a** Compliance Officer
**I want to** generate reports in regulator-specified format
**So that** I meet reporting obligations

**Acceptance Criteria:**
```
Given I need to submit a regulator report (e.g., HKMA return)
When I open the Reports tool
Then I can:
  - Select report type (e.g., quarterly KYC return)
  - Choose reporting period
  - Generate in regulator-specified format
  And the report includes:
  - All new clients onboarded, with risk profile
  - Periodic reviews completed
  - Rejected applications (anonymized)
  - Any high-risk decisions
  And I can submit or download
```

---

## US-COMP-011 [M, 2 pts] — Set Jurisdiction Working Hours & Holidays

**As a** Compliance Officer
**I want to** configure working hours and holidays per jurisdiction
**So that** SLAs are calculated correctly

**Acceptance Criteria:**
```
Given I am in jurisdiction settings
When I configure working hours and holidays
Then I can:
  - Set business hours (e.g., 09:00–18:00 Mon–Fri)
  - Add public holidays (specific dates)
  - Set recurring holidays (e.g., lunar new year)
  And the SLA calculation uses these settings
  And changes are effective immediately for new SLA calculations
```

---

## US-COMP-012 [M, 2 pts] — Approve Rule Pack Change

**As a** Compliance Lead
**I want to** approve rule pack changes proposed by my team
**So that** only reviewed changes go live

**Acceptance Criteria:**
```
Given a Compliance Officer has proposed a rule pack change
When I review the change
Then I can:
  - See the proposed change in diff view
  - Approve, reject, or request modifications
  - Provide comments
  And on approval, the change is published
  - Effective date is set
  - All users are notified of the change
  - The change is logged in the rule pack history
```

---

## US-COMP-013 [M, 2 pts] — View Officer Disposition Quality

**As a** Compliance Officer
**I want to** see how well officers are dispositioning screening matches
**So that** I can ensure quality

**Acceptance Criteria:**
```
Given I am on a quality dashboard
When I view screening disposition metrics
Then I see:
  - Per officer: match count, true match rate, false positive rate
  - Team averages
  - Trends over time
  And outliers are highlighted
  And I can drill into a specific officer
```

---

## US-COMP-014 [M, 2 pts] — Update Sanctions List Refresh Schedule

**As a** Compliance Officer
**I want to** configure how often the system pulls sanctions list updates
**So that** screening is current

**Acceptance Criteria:**
```
Given I am in screening configuration
When I set refresh schedules
Then I can configure:
  - Sanctions list refresh frequency (e.g., daily at 02:00)
  - PEP list refresh frequency
  - Adverse media refresh frequency
  And the system logs each refresh
  And any errors are alerted to me
```

---

## US-COMP-015 [M, 3 pts] — View Portfolio Risk Concentration

**As a** Compliance Officer
**I want to** see KYC risk concentration across the portfolio
**So that** I can identify risk hotspots

**Acceptance Criteria:**
```
Given I am on a portfolio risk view
When I view the dashboard
Then I see:
  - KYC risk distribution by jurisdiction
  - KYC risk distribution by RM
  - KYC risk distribution by client segment (HNW, UHNW, etc.)
  - High-risk client concentration
  And I can drill into any segment
  And I can export the view
```

---

*See [`audit-stories.md`](./audit-stories.md) for Internal Audit stories.*
