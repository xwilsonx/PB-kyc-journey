# User Stories — CLM Team Lead

The CLM Team Lead handles escalations, team quality, and senior judgment cases.

---

## US-CLM-LEAD-001 [M, 3 pts] — Review Escalated Case

**As a** CLM Team Lead
**I want to** see escalated cases in my queue
**So that** I can make senior decisions on complex or high-risk cases

**Acceptance Criteria:**
```
Given I am logged in as CLM Team Lead
When I open my "Escalated Cases" queue
Then I see cases escalated to me with:
  - Original CLM officer's notes and recommendation
  - Reason for escalation
  - SLA countdown (extended SLA per SLA matrix)
  And I can pick up a case to review
  And I have full decision authority (approve, return, reject)
```

---

## US-CLM-LEAD-002 [M, 3 pts] — Make Final Decision on Escalated Case

**As a** CLM Team Lead
**I want to** approve, return, or reject an escalated case
**So that** the workflow continues appropriately

**Acceptance Criteria:**
```
Given I am reviewing an escalated case
When I make a decision (approve/return/reject)
Then I can:
  - Approve: case moves to CS (or override and direct action)
  - Return to RM: with my own reason (overrides CLM officer's reason)
  - Reject: terminal, with my reason
  And my decision is logged in the audit trail
  And I must provide a rationale for my decision
  And the original CLM officer is notified
```

---

## US-CLM-LEAD-003 [M, 3 pts] — Override Risk Rating

**As a** CLM Team Lead
**I want to** override the risk rating assigned by a CLM officer
**So that** I can correct ratings I disagree with

**Acceptance Criteria:**
```
Given I am reviewing an escalated case
When I see the risk rating assigned by the CLM officer
Then I can override it (e.g., Medium → High)
  And I must provide a reason for the override
  And the override is logged in the audit trail
  And the original CLM officer is informed (for learning)
  And the override is flagged in dashboards for QA
```

---

## US-CLM-LEAD-004 [M, 2 pts] — View Team Performance Dashboard

**As a** CLM Team Lead
**I want to** see my team's performance metrics
**So that** I can manage workload and identify issues

**Acceptance Criteria:**
```
Given I am logged in as CLM Team Lead
When I open the team dashboard
Then I see:
  - Per-officer: cases assigned, completed, avg time, SLA compliance
  - Team totals and trends
  - Bottlenecks (e.g., cases stuck in screening disposition)
  And I can filter by date range, individual officer
  And I can export the data
```

---

## US-CLM-LEAD-005 [M, 3 pts] — Quality Control Sampling

**As a** CLM Team Lead
**I want to** randomly sample approved cases for QC review
**So that** I ensure quality across the team

**Acceptance Criteria:**
```
Given I want to perform QC
When I open the QC tool
Then I can:
  - Set sampling criteria (random, by officer, by risk)
  - Get a sample of N cases
  - Review each case against QC checklist
  - Record findings (pass, fail, needs improvement)
  And findings are tracked per officer
  And patterns are reported to Compliance
```

---

## US-CLM-LEAD-006 [M, 2 pts] — Approve a Case Directly (Bypass Officer)

**As a** CLM Team Lead
**I want to** approve a case without going through a CLM officer
**So that** I can expedite urgent cases

**Acceptance Criteria:**
```
Given I am reviewing a case (e.g., from the team queue)
When I click "Approve as Lead"
Then the case moves directly to CS review
  And my approval is logged with Lead authority
  And the action is visible in the audit trail
  And my Team Lead approval does not require CLM officer sign-off
```

---

## US-CLM-LEAD-007 [M, 3 pts] — Reassign Cases Within Team

**As a** CLM Team Lead
**I want to** reassign cases within my team
**So that** I can balance workload

**Acceptance Criteria:**
```
Given I am on the team workload view
When I see an officer with high load and another with low
Then I can drag a case from one to another
  And the receiving officer is notified
  And the SLA clock is preserved (no reset)
  And the reassignment is logged in the audit trail
```

---

## US-CLM-LEAD-008 [M, 2 pts] — Receive Escalation Notification

**As a** CLM Team Lead
**I want to** be notified immediately when a case is escalated
**So that** I can pick it up quickly

**Acceptance Criteria:**
```
Given a CLM officer escalates a case to me
When the escalation happens
Then I receive an email + in-app notification within 1 minute
  And the notification is high priority
  And the case appears at the top of my escalated queue
  And the SLA countdown is visible
```

---

## US-CLM-LEAD-009 [M, 3 pts] — Approve Rule Pack Changes (Review)

**As a** CLM Team Lead
**I want to** review and approve rule pack changes proposed by Compliance
**So that** operational impact is considered

**Acceptance Criteria:**
```
Given Compliance proposes a rule pack change
When the change is published for review
Then I can:
  - See what is changing
  - Approve or reject with feedback
  - See operational impact estimate
  And my approval is part of the rule pack release process
  And the change is rolled out to my team
```

---

## US-CLM-LEAD-010 [M, 2 pts] — View My Active Escalations

**As a** CLM Team Lead
**I want to** see all my active escalations in one place
**So that** I can manage them

**Acceptance Criteria:**
```
Given I am logged in as CLM Team Lead
When I open "My Escalations"
Then I see all cases currently in ESCALATED_CLM state
  And each shows: client, age, SLA, reason for escalation
  And I can filter by status (in review, awaiting decision, decided)
  And I can sort by SLA urgency
```

---

## US-CLM-LEAD-011 [S, 5 pts] — Coaching View of Officer Decisions

**As a** CLM Team Lead
**I want to** see how my officers have decided similar cases
**So that** I can coach for consistency

**Acceptance Criteria:**
```
Given I am reviewing an officer's case
When I click "Officer History"
Then I see:
  - Cases decided by this officer in the past 90 days
  - Disposition patterns (return reasons, risk ratings)
  - QA findings (if any)
  And I can compare to team averages
  And I can use this for 1:1 coaching
```

---

## US-CLM-LEAD-012 [M, 2 pts] — Set Officer Specialization

**As a** CLM Team Lead
**I want to** assign officers to specific risk profiles or jurisdictions
**So that** cases route to the right experts

**Acceptance Criteria:**
```
Given I am configuring my team
When I set officer specializations
Then I can assign:
  - Jurisdiction (e.g., Officer A handles Indonesia)
  - Risk level (e.g., Officer B handles High Risk only)
  - Client type (e.g., Officer C handles UHNW)
  And the system routes cases accordingly
  And the configuration is auditable
```

---

*See [`cs-stories.md`](./cs-stories.md) for CS Officer stories.*
