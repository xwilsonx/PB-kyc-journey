# User Stories — Internal Audit

Internal Audit uses the system for control testing and evidence collection.

---

## US-AUDIT-001 [M, 3 pts] — Read-Only Access to All Cases

**As an** Internal Auditor
**I want to** see all KYC cases in read-only mode
**So that** I can perform control testing

**Acceptance Criteria:**
```
Given I am logged in as Internal Audit
When I open any case
Then I see all case data, documents, timeline in read-only mode
  And I cannot edit, approve, or take any action
  And all my views are logged in the audit trail
  And I can search across all cases
```

---

## US-AUDIT-002 [M, 3 pts] — Select Random Sample

**As an** Internal Auditor
**I want to** select a random sample of cases for testing
**So that** I can perform representative testing

**Acceptance Criteria:**
```
Given I am in the audit sampling tool
When I generate a sample
Then I can:
  - Set sampling criteria (jurisdiction, period, risk level, status)
  - Specify sample size
  - Choose random or judgmental sampling
  And the system returns a list of cases
  And the sample is reproducible (with seed)
  And my sample selection is logged
```

---

## US-AUDIT-003 [M, 3 pts] — Test Controls Against Checklist

**As an** Internal Auditor
**I want to** test a case against a control checklist
**So that** I can document my testing

**Acceptance Criteria:**
```
Given I am reviewing a sampled case
When I open the control testing tool
Then I see a checklist of controls (configurable per audit type):
  - Identity verification performed
  - Sanctions screening completed
  - SoW evidence validated
  - Risk rating justified
  - Approval by appropriate authority
  And for each, I mark: Pass / Fail / N/A
  And I add notes per control
  And findings are stored per case and aggregated
  And the testing is logged
```

---

## US-AUDIT-004 [M, 3 pts] — Export Audit Working Papers

**As an** Internal Auditor
**I want to** export my testing results as working papers
**So that** I can include them in my audit report

**Acceptance Criteria:**
```
Given I have completed testing
When I export working papers
Then a PDF/Excel package is generated with:
  - Sample selection methodology
  - Case-by-case test results
  - Findings summary
  - Auditor notes
  And the export is signed/timestamped
  And the export is logged
```

---

## US-AUDIT-005 [M, 2 pts] — View Officer Performance for QA

**As an** Internal Auditor
**I want to** see officer-level performance metrics
**So that** I can identify quality concerns

**Acceptance Criteria:**
```
Given I am on a QA dashboard
When I view officer performance
Then I see:
  - Cases processed (volume)
  - SLA compliance
  - Return rate (cases returned to them)
  - Disposition patterns
  And outliers are highlighted
  And I can drill into specific cases
```

---

## US-AUDIT-006 [M, 2 pts] — Verify Audit Trail Integrity

**As an** Internal Auditor
**I want to** verify the audit trail has not been tampered with
**So that** I can rely on it as evidence

**Acceptance Criteria:**
```
Given I am performing a control test on the audit trail
When I run the integrity check
Then the system:
  - Verifies hash chain of audit log entries
  - Confirms WORM storage compliance
  - Reports any tampering or gaps
  And I see a green/red status with details
  And the verification is logged
```

---

*See [`../../04-user-roles/roles-and-permissions.md`](../../04-user-roles/roles-and-permissions.md) for permission details.*
