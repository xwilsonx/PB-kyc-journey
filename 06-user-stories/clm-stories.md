# User Stories — CLM Officer

The CLM Officer is the core reviewer. They need efficient queues, clear information, and good tooling to disposition screening matches and assign risk.

---

## US-CLM-001 [M, 3 pts] — View My Worklist

**As a** CLM Officer
**I want to** see my assigned KYC cases in a prioritized queue
**So that** I can work through them efficiently

**Acceptance Criteria:**
```
Given I am logged in as CLM Officer
When I open my worklist
Then I see assigned cases sorted by:
  - SLA urgency (oldest / closest to breach first)
  - Risk level (high first)
  - Priority (escalated first)
  And each case shows: client, age, SLA, risk, screening status
  And I can filter by jurisdiction, risk, age
  And I can sort columns
  And I can bulk-select for batch operations
```

---

## US-CLM-002 [M, 5 pts] — Review Submitted Case

**As a** CLM Officer
**I want to** review a submitted KYC case
**So that** I can verify completeness and make a decision

**Acceptance Criteria:**
```
Given I pick up a case from my queue
When I open the case detail view
Then I see a tabbed interface:
  - "Client Info" (CDD data, pre-filled)
  - "Documents" (uploaded docs with preview)
  - "Screening" (auto-triggered results)
  - "Risk Assessment" (form to assign rating)
  - "History" (timeline, RM notes)
  And each tab is clearly laid out with collapsible sections
  And validation issues are highlighted at the top
```

---

## US-CLM-003 [M, 3 pts] — View Screening Results

**As a** CLM Officer
**I want to** see screening results (sanctions, PEP, adverse media)
**So that** I can assess the client's risk profile

**Acceptance Criteria:**
```
Given a case is in CLM review
When I open the Screening tab
Then I see screening results grouped by category (Sanctions, PEP, Adverse Media)
  And each match shows: name, list source, match score, DOB, nationality, photo
  And I can drill into a match to see full vendor details
  And I can disposition each match: True Match / False Positive / Inconclusive
  And I must disposition ALL matches before I can approve the case
```

---

## US-CLM-004 [M, 3 pts] — Dispose Screening Match

**As a** CLM Officer
**I want to** record my decision on each screening match
**So that** the case has a documented disposition for audit

**Acceptance Criteria:**
```
Given I see a screening match in the Screening tab
When I click "Dispose"
Then I see a dialog with:
  - Disposition options: True Match / False Positive / Inconclusive
  - Reason code (drop-down, depends on disposition)
  - Free-text justification (mandatory, min 50 chars)
  - Optional attachment (e.g., additional client info)
  And on save, the match is marked dispositioned
  And my decision is recorded in the audit trail
  And if True Match, risk rating is auto-set to High (configurable)
```

---

## US-CLM-005 [M, 3 pts] — Assign Risk Rating

**As a** CLM Officer
**I want to** assign a risk rating to a case
**So that** the client is properly classified for ongoing monitoring

**Acceptance Criteria:**
```
Given I am reviewing a case
When I open the Risk Assessment tab
Then I see:
  - Suggested risk rating (system-generated, based on factors)
  - Risk matrix (Low / Medium / High) with criteria
  - Risk factor summary (PEP, high-risk jurisdiction, etc.)
  And I select Low / Medium / High
  And I must provide a rationale (min 30 chars)
  And the system applies jurisdiction-specific risk factors
  And the rating is stored with my user ID and timestamp
```

---

## US-CLM-006 [M, 3 pts] — Approve Case (CLM Decision)

**As a** CLM Officer
**I want to** approve a case after completing my review
**So that** it moves to CS for final approval

**Acceptance Criteria:**
```
Given I have completed the review (all screening matches dispositioned, risk assigned)
When I click "Approve" and add an approval note
Then the case moves to IN_CS_REVIEW state
  And the CS team is notified
  And the SLA clock starts for CS
  And my approval is recorded in the timeline
  And I cannot approve if any required action is incomplete
```

---

## US-CLM-007 [M, 2 pts] — Return Case to RM

**As a** CLM Officer
**I want to** return a case to the RM with a clear reason
**So that** the RM can address issues and resubmit

**Acceptance Criteria:**
```
Given I am reviewing a case
When I click "Return to RM"
Then I see a return dialog:
  - Reason code (categorized: INCOMPLETE_DATA, MISSING_DOCUMENT, etc.)
  - Free-text explanation (mandatory, min 20 chars)
  - Optional: highlight specific fields/documents to address
  And on submit, the case moves to RETURNED_TO_RM
  And the RM is notified
  And the return reason is visible in the case timeline
  And the SLA resets when the RM resubmits
```

---

## US-CLM-008 [M, 2 pts] — Reject Case (CLM Decision)

**As a** CLM Officer
**I want to** reject a case that should not proceed
**So that** we do not onboard a prohibited client

**Acceptance Criteria:**
```
Given I am reviewing a case
When I click "Reject" (only available for terminal decisions)
Then I see a confirmation dialog with reject reasons
  And I must provide a reason code + free text
  And I acknowledge the rejection is final
  And on confirm, the case moves to REJECTED
  And the RM + Compliance are notified
  And the case status is updated in CRM
  And the rejection is logged in the audit trail
```

---

## US-CLM-009 [M, 3 pts] — Escalate to CLM Team Lead

**As a** CLM Officer
**I want to** escalate a case to my Team Lead
**So that** a senior reviewer can decide on a complex or high-risk case

**Acceptance Criteria:**
```
Given I am reviewing a case that requires senior judgment
When I click "Escalate"
Then I see escalation reasons (e.g., High Risk, Threshold Breach, Uncertain)
  And I provide context / recommendation note
  And on submit, the case moves to ESCALATED_CLM
  And the CLM Team Lead is notified
  And the SLA extends per SLA matrix
  And my notes are visible to the Lead
```

---

## US-CLM-010 [M, 2 pts] — Add Internal Note to Case

**As a** CLM Officer
**I want to** add a private note to a case
**So that** I can record observations for the audit trail

**Acceptance Criteria:**
```
Given I am reviewing a case
When I click "Add Note" and type my note
Then the note is saved with my user ID and timestamp
  And the note is visible to other CLM officers and Compliance
  And the note is NOT visible to the RM (internal only)
  And the note appears in the case timeline (with "Internal" marker)
```

---

## US-CLM-011 [M, 3 pts] — Verify Identity Documents

**As a** CLM Officer
**I want to** verify the client's identity documents
**So that** I confirm the client is who they claim to be

**Acceptance Criteria:**
```
Given I am reviewing a case with identity documents
When I open the Documents tab and click on an ID doc
Then I see the document with details:
  - Document type, issuing country, expiry date
  - Client photo (if passport)
  - Cross-reference fields (name, DOB, doc number) with CDD form
  And I can mark each as: Verified / Suspicious / Needs More Info
  And my verification is recorded
  And any "Suspicious" flag triggers a Fraud Referral (future)
```

---

## US-CLM-012 [M, 3 pts] — Validate Source of Wealth

**As a** CLM Officer
**I want to** validate the Source of Wealth declared by the RM
**So that** I can ensure funds are from legitimate sources

**Acceptance Criteria:**
```
Given the RM has declared SoW and provided evidence
When I review the SoW section
Then I see:
  - SoW category (employment, business, inheritance, etc.)
  - Evidence documents uploaded
  - Jurisdiction-specific requirements
  And I can validate or request more evidence
  And my validation is recorded
  And insufficient SoW triggers a return or escalation
```

---

## US-CLM-013 [M, 2 pts] — Mark Case as In Remediation

**As a** CLM Officer
**I want to** pause a case when waiting for client information
**So that** the SLA clock pauses appropriately

**Acceptance Criteria:**
```
Given I am reviewing a case that needs client info
When I click "Request Info from Client"
Then I specify:
  - Checklist of items needed
  - Due date (default 14 days, configurable)
  And the case moves to IN_REMEDIATION
  And the SLA clock pauses
  And the RM is notified to follow up with client
  And a follow-up reminder is set
```

---

## US-CLM-014 [M, 3 pts] — View CLM Dashboard

**As a** CLM Officer
**I want to** see my dashboard with KPIs
**So that** I can manage my workload and throughput

**Acceptance Criteria:**
```
Given I am logged in as CLM Officer
When I open my dashboard
Then I see widgets:
  - "Assigned Cases" (count, by stage)
  - "SLA at Risk" (cases approaching breach)
  - "Cases Completed This Week"
  - "Avg Time to Decision"
  - "Screening Hits Awaiting Disposition"
  And I can click to drill into each
```

---

## US-CLM-015 [M, 2 pts] — Filter Worklist by Criteria

**As a** CLM Officer
**I want to** filter my worklist by various criteria
**So that** I can focus on relevant cases

**Acceptance Criteria:**
```
Given I am on my worklist
When I apply filters
Then I can filter by:
  - Jurisdiction, risk level, age, status
  - Screening status (hits pending, clean)
  - RM, escalation status
  And filters combine with AND logic
  And I can save filter presets
```

---

## US-CLM-016 [S, 5 pts] — Bulk Approve Low-Risk Cases

**As a** CLM Officer
**I want to** bulk approve multiple low-risk periodic reviews
**So that** I can be efficient with low-complexity cases

**Acceptance Criteria:**
```
Given I have multiple similar low-risk cases
When I select them and click "Bulk Approve"
Then I see a confirmation with risk assessment
  And I can apply a common rationale
  And on confirm, all selected cases move to CS review
  And the action is logged as a bulk operation in audit
  And I cannot bulk approve if any case has unresolved screening hits
```

---

## US-CLM-017 [M, 2 pts] — Request Additional Information from RM

**As a** CLM Officer
**I want to** ask the RM for clarification or additional info
**So that** I can proceed with the review

**Acceptance Criteria:**
```
Given I am reviewing a case
When I click "Request Info from RM"
Then I type a question or specify what's needed
  And the RM is notified (in-app + email)
  And the case status does not change (still in CLM review)
  And the SLA clock keeps running (not paused)
  And when the RM responds, I see the response in the case timeline
```

---

## US-CLM-018 [M, 3 pts] — Re-Screen Client

**As a** CLM Officer
**I want to** manually re-trigger screening
**So that** I can capture the latest list updates

**Acceptance Criteria:**
```
Given I am reviewing a case
When I click "Re-Screen"
Then I see a confirmation (it may impact SLA)
  And the system calls the screening API again
  And new results are displayed
  And old results are retained for audit
  And I must disposition any new matches
```

---

## US-CLM-019 [M, 2 pts] — View Case Audit Trail

**As a** CLM Officer
**I want to** see the full audit trail for a case
**So that** I understand the history before making a decision

**Acceptance Criteria:**
```
Given I am reviewing a case
When I open the Timeline tab
Then I see all actions in chronological order:
  - Submission, screening runs, dispositions, returns, escalations, etc.
  And each entry shows: who, when, what, why
  And I can filter by action type or user
  And the timeline is read-only
```

---

## US-CLM-020 [M, 2 pts] — Export Case Evidence

**As a** CLM Officer
**I want to** export a case and all its evidence as a package
**So that** I can share it with Compliance or for audit

**Acceptance Criteria:**
```
Given I have a case
When I click "Export Case"
Then a zip file is generated with:
  - Case summary (PDF)
  - All CDD data (JSON/CSV)
  - All uploaded documents
  - Audit trail (PDF/CSV)
  And the export is logged in the audit trail
  And the export respects jurisdiction data residency
```

---

## US-CLM-021 [M, 3 pts] — Jurisdiction-Specific Rule Pack Display

**As a** CLM Officer
**I want to** see the rule pack requirements for the case's jurisdiction
**So that** I can apply the right checks

**Acceptance Criteria:**
```
Given I am reviewing a case
When I open the case
Then I see a "Rule Pack" panel showing:
  - Jurisdiction-specific required documents
  - Specific risk factors (e.g., HKMA EDD triggers)
  - Approval thresholds (when Lead approval is required)
  - Applicable SLAs
  And the rule pack is read-only here (authored by Compliance)
```

---

## US-CLM-022 [M, 2 pts] — Receive New Case Notification

**As a** CLM Officer
**I want to** be notified when a new case is assigned to me
**So that** I can pick it up promptly

**Acceptance Criteria:**
```
Given a new case is routed to me
When the assignment happens
Then I receive an in-app + email notification within 1 minute
  And the case appears at the top of my worklist
  And the SLA clock is visible
```

---

## US-CLM-023 [M, 3 pts] — Configure My Notification Preferences

**As a** CLM Officer
**I want to** customize my notification preferences
**So that** I am not overwhelmed by alerts

**Acceptance Criteria:**
```
Given I am on my profile settings
When I open notification preferences
Then I can:
  - Enable/disable email vs. in-app per event type
  - Set quiet hours (e.g., 22:00–07:00)
  - Choose daily digest vs. instant
  And preferences are saved
  And I cannot disable critical compliance notifications (e.g., SLA breach)
```

---

## US-CLM-024 [M, 3 pts] — Document Download with Audit

**As a** CLM Officer
**I want to** download an original document
**So that** I can inspect it in detail

**Acceptance Criteria:**
```
Given I am reviewing a case with documents
When I click "Download" on a document
Then the file is downloaded to my device
  And the download is logged in the audit trail (who, when, which file)
  And a watermark is applied (user ID, timestamp)
  And the file is encrypted in transit
```

---

## US-CLM-025 [M, 2 pts] — Add Adverse Media Note

**As a** CLM Officer
**I want to** record a finding from adverse media screening
**So that** it is part of the risk assessment

**Acceptance Criteria:**
```
Given a case has adverse media hits
When I review them in the Screening tab
Then I can add a note for each hit describing my analysis
  And the note is included in the risk rationale
  And the note is part of the audit trail
```

---

## US-CLM-026 [M, 2 pts] — Mark for Compliance Review

**As a** CLM Officer
**I want to** flag a case for Compliance review
**So that** Compliance can provide guidance on complex cases

**Acceptance Criteria:**
```
Given I am reviewing a case that needs Compliance input
When I click "Flag for Compliance"
Then I see a dialog to describe the issue
  And Compliance is notified
  And the case status is "Awaiting Compliance" (sub-state)
  And when Compliance responds, I see their guidance in the case
```

---

## US-CLM-027 [M, 2 pts] — View Screening History

**As a** CLM Officer
**I want to** see all historical screenings for a client
**So that** I understand trends and previous decisions

**Acceptance Criteria:**
```
Given I am reviewing a case
When I open the Screening tab and click "View History"
Then I see all past screenings for this client:
  - Date, vendor, results, dispositions
  And each entry is clickable for full details
  And the history is read-only
```

---

## US-CLM-028 [M, 3 pts] — Process Periodic Review (Light Touch)

**As a** CLM Officer
**I want to** process a light-touch periodic review quickly
**So that** low-risk renewals are efficient

**Acceptance Criteria:**
```
Given a low-risk periodic review case is in my queue
When I open it
Then I see a streamlined interface:
  - Re-confirmation of unchanged data
  - Re-screening results
  - Quick approve / return / reject
  And the process takes < 5 minutes per case
  And the case is routed to CS for confirmation
```

---

## US-CLM-029 [M, 2 pts] — See Daily Workload Summary

**As a** CLM Officer
**I want to** see my daily workload summary
**So that** I can plan my day

**Acceptance Criteria:**
```
Given I open my dashboard in the morning
When I view the workload widget
Then I see:
  - Cases assigned today
  - Cases pending from yesterday
  - Cases due today
  - Capacity vs. demand
  And I can prioritize visually (color-coded)
```

---

## US-CLM-030 [M, 2 pts] — Search Across All Cases in My Jurisdiction

**As a** CLM Officer
**I want to** search across all cases in my jurisdiction
**So that** I can find cases for various reasons (e.g., client inquiry)

**Acceptance Criteria:**
```
Given I am on a search page
When I enter a query (client name, case ID, RM, date)
Then I see matching cases across my jurisdiction
  And I can filter by status, date range
  And I can see at most 100 results per page
  And the search is fast (< 1 second)
```

---

*See [`clm-lead-stories.md`](./clm-lead-stories.md) for CLM Team Lead stories.*
