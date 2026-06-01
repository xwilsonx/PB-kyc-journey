# User Stories — Client Service (CS) Officer

The CS Officer provides the final compliance check and triggers onboarding.

---

## US-CS-001 [M, 3 pts] — View Pending CS Cases

**As a** CS Officer
**I want to** see cases awaiting my final approval
**So that** I can process them

**Acceptance Criteria:**
```
Given I am logged in as CS Officer
When I open my worklist
Then I see cases that are CLM-approved and waiting for me
  And each shows: client, RM, CLM approver, risk rating, age, SLA
  And I can filter by jurisdiction, risk, RM
  And I can sort by SLA, risk, date
```

---

## US-CS-002 [M, 3 pts] — Perform Final Compliance Check

**As a** CS Officer
**I want to** perform a final compliance check
**So that** I confirm everything is in order before approving

**Acceptance Criteria:**
```
Given I am reviewing a case
When I open the case
Then I see a CS-specific checklist:
  - All CLM actions complete and recorded
  - All required documents present
  - Risk rating assigned
  - Screening matches dispositioned
  - Regulatory forms complete (W-8BEN, CRS, etc.)
  - CRM data consistent
  And I see CLM's full review notes
  And I can dig into any tab for full details
```

---

## US-CS-003 [M, 2 pts] — Final Approve Case

**As a** CS Officer
**I want to** approve a case as the final step
**So that** the client can be onboarded

**Acceptance Criteria:**
```
Given I have completed the final check
When I click "Approve" and add my approval note
Then the case moves to APPROVED state
  And the downstream account opening system is triggered
  And the CRM is updated with KYC status = Approved
  And the RM is notified
  And the client is informed (via RM or automated email)
  And the SLA clock stops
  And the case is locked from further changes
```

---

## US-CS-004 [M, 2 pts] — Return Case to CLM

**As a** CS Officer
**I want to** return a case to CLM with a reason
**So that** CLM can address issues

**Acceptance Criteria:**
```
Given I am reviewing a case and find issues
When I click "Return to CLM"
Then I see a return dialog:
  - Reason code (e.g., MISSING_CRS, INCOMPLETE_CHECK, etc.)
  - Free-text explanation (mandatory)
  - Optional: specific field/document to address
  And on submit, the case moves to RETURNED_TO_CLM
  And CLM is notified
  And the SLA clock resets when CLM resubmits
```

---

## US-CS-005 [M, 2 pts] — Reject Case (CS)

**As a** CS Officer
**I want to** reject a case that should not proceed
**So that** the bank does not onboard a prohibited client

**Acceptance Criteria:**
```
Given I have a case that should be rejected
When I click "Reject"
Then I see a confirmation dialog with reject reasons
  And I must provide reason code + free text
  And on confirm, the case moves to REJECTED
  And the RM + Compliance are notified
  And the case is terminal
```

---

## US-CS-006 [M, 2 pts] — View CS Dashboard

**As a** CS Officer
**I want to** see my dashboard
**So that** I can manage my workload

**Acceptance Criteria:**
```
Given I am logged in as CS Officer
When I open my dashboard
Then I see:
  - "Pending CS Approval" (count)
  - "SLA at Risk" (cases approaching breach)
  - "Approved This Week"
  - "Avg Time to CS Decision"
  And I can click to drill into each
```

---

## US-CS-007 [M, 3 pts] — Verify Regulatory Forms Complete

**As a** CS Officer
**I want to** verify all required regulatory forms are complete
**So that** the client is compliant for tax/regulatory purposes

**Acceptance Criteria:**
```
Given I am reviewing a case
When I open the Regulatory Forms section
Then I see all required forms (per jurisdiction):
  - W-8BEN, W-8BEN-E, W-9 (US)
  - CRS Self-Certification
  - Tax residency forms
  And I can see if each is complete, pending, or missing
  And I can mark each as verified
  And missing forms block final approval
```

---

## US-CS-008 [M, 2 pts] — Cross-Reference with Salesforce CRM

**As a** CS Officer
**I want to** verify case data matches the CRM record
**So that** there are no inconsistencies

**Acceptance Criteria:**
```
Given I am reviewing a case
When I view the Client Info tab
Then I see side-by-side comparison:
  - KYC data (collected by RM)
  - CRM data (master record)
  And any discrepancies are highlighted
  And I can flag for RM to fix (return) or accept the discrepancy (with note)
```

---

## US-CS-009 [M, 2 pts] — Receive New Case Notification

**As a** CS Officer
**I want to** be notified when a new case is ready for me
**So that** I can pick it up promptly

**Acceptance Criteria:**
```
Given a case is approved by CLM
When it lands in the CS queue
Then I receive an in-app + email notification within 1 minute
  And the case appears at the top of my queue
  And the SLA clock is visible
```

---

## US-CS-010 [M, 3 pts] — Trigger Downstream Onboarding

**As a** CS Officer
**I want to** trigger the downstream account opening process
**So that** the client is set up in the bank's systems

**Acceptance Criteria:**
```
Given I have approved a case
When the case moves to APPROVED state
Then the system:
  - Updates CRM with KYC = Approved and date
  - Sends a message to the Account Opening system
  - Sends confirmation to RM
  And the message includes all required data for account opening
  And any failure in downstream triggers an alert to IT
```

---

## US-CS-011 [M, 2 pts] — Add Onboarding Handoff Note

**As a** CS Officer
**I want to** add a note for the account opening team
**So that** they have context for setting up the client

**Acceptance Criteria:**
```
Given I have approved a case
When I add a handoff note
Then the note is included in the message to Account Opening
  And the note is visible to the team handling onboarding
  And the note is part of the audit trail
```

---

## US-CS-012 [M, 2 pts] — View Case History (Read-Only)

**As a** CS Officer
**I want to** see the full history of a case before approving
**So that** I understand the context

**Acceptance Criteria:**
```
Given I am reviewing a case
When I open the Timeline tab
Then I see the full history:
  - RM submission notes
  - All CLM actions and decisions
  - All escalations
  - All returns and reasons
  And the history is read-only
  And I can see who made each decision and when
```

---

## US-CS-013 [M, 2 pts] — Quick Approve (Standard Cases)

**As a** CS Officer
**I want to** quick-approve standard cases with one click
**So that** I can be efficient

**Acceptance Criteria:**
```
Given I have a low-risk case that passed all CS checks automatically
When I see a "Quick Approve" button
Then clicking it approves the case immediately
  And adds a default note "Standard approval - all checks passed"
  And the case is approved and onboarded
  And the action is logged with "Quick Approve" marker for QA
```

---

## US-CS-014 [M, 2 pts] — Receive SLA Warning

**As a** CS Officer
**I want to** be warned before my case SLA breaches
**So that** I can act

**Acceptance Criteria:**
```
Given my case is in CS review
When the SLA clock reaches 80%
Then I receive an in-app banner + email
  And the case is highlighted in my dashboard
  And the SLA countdown turns red
```

---

## US-CS-015 [M, 2 pts] — Onboard Multiple Linked Cases (Joint Account)

**As a** CS Officer
**I want to** approve joint account cases together
**So that** all parties are onboarded in sync

**Acceptance Criteria:**
```
Given I have a case with linked clients (joint account)
When I approve
Then all linked cases are approved together
  And downstream onboarding is triggered once for the relationship
  And if any linked case fails CS, all are held
  And the relationship is recorded in CRM
```

---

*See [`compliance-stories.md`](./compliance-stories.md) for Compliance stories.*
