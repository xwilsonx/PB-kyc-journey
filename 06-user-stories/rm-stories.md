# User Stories — Relationship Manager (RM)

The RM is the front-line user who initiates and tracks KYC cases. They need simplicity, guidance, and visibility.

---

## US-RM-001 [M, 3 pts] — Initiate New KYC Case

**As a** Relationship Manager
**I want to** initiate a new KYC case for a prospect or existing client
**So that** the client can be onboarded with proper due diligence

**Acceptance Criteria:**
```
Given I am logged in as RM
  And I have access to a client (prospect or existing)
When I navigate to "Start New KYC" and select a client
Then a new KYC case is created in DRAFT state
  And the CDD form is pre-filled with data from Salesforce CRM (if existing client)
  And the system applies the rule pack for the client's jurisdiction
  And I see a clear checklist of required fields and documents
```

---

## US-RM-002 [M, 5 pts] — Complete CDD Form

**As a** Relationship Manager
**I want to** complete the CDD form with client information
**So that** the case has all required data for CLM review

**Acceptance Criteria:**
```
Given I have an open KYC case in DRAFT state
When I fill in the CDD form sections (personal info, ID, address, employment, SoW, SoF)
Then the system saves my progress automatically every 30 seconds
  And marks sections as complete when all required fields are filled
  And shows validation errors inline for missing or invalid data
  And prevents submission until all mandatory fields are complete
```

---

## US-RM-003 [M, 3 pts] — Upload Required Documents

**As a** Relationship Manager
**I want to** upload required documents via drag-and-drop
**So that** I can provide evidence for the KYC review

**Acceptance Criteria:**
```
Given I have an open KYC case with a document checklist visible
When I drag and drop files onto the upload area (or click to browse)
Then files are uploaded with progress indicator
  And virus scan runs automatically
  And each file is classified (passport, proof of address, etc.) — either auto-detected or manually tagged
  And the document checklist updates to show which items are complete
  And I can preview uploaded documents
  And I can replace a document (creates a new version, old retained)
```

---

## US-RM-004 [M, 2 pts] — Save Case as Draft

**As a** Relationship Manager
**I want to** save my in-progress case as a draft
**So that** I can return to it later and not lose my work

**Acceptance Criteria:**
```
Given I am working on a KYC case
When I click "Save Draft" or close the browser
Then the case is saved in DRAFT state with all entered data
  And when I return, I can resume exactly where I left off
  And the case appears in my "My Drafts" list
```

---

## US-RM-005 [M, 3 pts] — Submit Case to CLM

**As a** Relationship Manager
**I want to** submit my completed case to CLM
**So that** the KYC review process can begin

**Acceptance Criteria:**
```
Given my case has all required fields and documents
When I click "Submit to CLM" and add a submission note
Then the system validates completeness one more time
  And the case moves to SUBMITTED state
  And the CLM team is notified (email + in-app)
  And I see a confirmation with the case ID and SLA clock
  And the case disappears from my active queue
```

---

## US-RM-006 [M, 2 pts] — View My Cases

**As a** Relationship Manager
**I want to** see all my KYC cases in a single dashboard
**So that** I can track their status and pending actions

**Acceptance Criteria:**
```
Given I am logged in as RM
When I navigate to "My Cases"
Then I see a list of all my KYC cases (draft, in progress, completed, rejected)
  And each case shows: client name, status, current stage, SLA countdown, last update
  And I can filter by status, risk, jurisdiction, date
  And I can sort by SLA, last update, client name
  And I can click a case to see full detail
```

---

## US-RM-007 [M, 2 pts] — Receive Return Notification

**As a** Relationship Manager
**I want to** be notified when CLM or CS returns my case
**So that** I can address the issues and resubmit quickly

**Acceptance Criteria:**
```
Given my case was returned by CLM or CS
When the return happens
Then I receive an email + in-app notification within 1 minute
  And the notification includes the return reason (categorized code + free text)
  And the case appears in my "Returned to Me" queue
  And the SLA clock resets to give me full time for the next submission
```

---

## US-RM-008 [M, 2 pts] — Edit Returned Case

**As a** Relationship Manager
**I want to** edit a case that was returned to me
**So that** I can fix the issues and resubmit

**Acceptance Criteria:**
```
Given a case has been returned to me
When I open the case
Then I see the return reason prominently displayed at the top
  And only the fields/documents flagged in the return reason are highlighted for edit
  And I can upload additional documents
  And I can update the CDD form fields that were flagged
  And I can add a response note explaining the changes
  And I can resubmit, which moves the case back to SUBMITTED state
```

---

## US-RM-009 [M, 2 pts] — View Case Timeline

**As a** Relationship Manager
**I want to** see the full timeline of actions on my case
**So that** I know exactly what has happened and when

**Acceptance Criteria:**
```
Given I have access to a case
When I open the case and navigate to the Timeline tab
Then I see a chronological list of all actions
  And each entry shows: timestamp, user, action, outcome, comment
  And I can see who picked up the case, what they decided, and any notes
  And the timeline is read-only (I cannot edit it)
```

---

## US-RM-010 [M, 3 pts] — Initiate Periodic Review

**As a** Relationship Manager
**I want to** start a periodic KYC review for an existing client
**So that** we maintain regulatory compliance and refresh client data

**Acceptance Criteria:**
```
Given I have existing clients in my book
When a periodic review is due (or I manually start one)
Then a new case is created in DRAFT state
  And the CDD form is pre-filled with the last approved KYC data
  And I see what data has changed since last review
  And I confirm or update each section
  And I add any new documents if applicable
  And I submit for re-review (lighter flow than new KYC)
```

---

## US-RM-011 [M, 2 pts] — See Periodic Review Due Alerts

**As a** Relationship Manager
**I want to** see upcoming periodic reviews in my dashboard
**So that** I can plan and complete them on time

**Acceptance Criteria:**
```
Given I have clients with periodic reviews due
When I open my dashboard
Then I see a "Periodic Reviews" widget showing:
  - Reviews due in 90, 60, 30, 7 days
  - Overdue reviews (highlighted red)
  And each entry is clickable to start the review
  And I receive a daily digest email of upcoming reviews
```

---

## US-RM-012 [M, 3 pts] — Add Submission Note

**As a** Relationship Manager
**I want to** add a note when submitting a case
**So that** I can explain context to CLM and speed up review

**Acceptance Criteria:**
```
Given I am submitting a KYC case
When I reach the submission step
Then I see a free-text note field (max 2000 chars)
  And I can @ mention CLM officers (suggested based on availability)
  And the note is saved with the case and visible to CLM
  And the note is included in the case timeline
```

---

## US-RM-013 [S, 5 pts] — Bulk Start Periodic Reviews

**As a** Relationship Manager
**I want to** start periodic reviews for multiple clients at once
**So that** I can be efficient with low-risk annual reviews

**Acceptance Criteria:**
```
Given I have multiple clients with reviews due
When I select them from a list and click "Start Reviews"
Then a separate case is created for each client
  And each case is pre-filled with last approved data
  And I can confirm or update each in a tabular interface
  And I can submit them individually or as a batch
```

---

## US-RM-014 [M, 2 pts] — Cancel Own Draft

**As a** Relationship Manager
**I want to** cancel a case that I have not yet submitted
**So that** I can clean up my queue when plans change

**Acceptance Criteria:**
```
Given I have a case in DRAFT state
When I click "Cancel" and provide a reason
Then the case moves to REJECTED state
  And the case is removed from my active queue
  And a record is kept in the case history for audit
  And I cannot cancel a case that is already submitted (must request CLM to reject)
```

---

## US-RM-015 [M, 3 pts] — Add Document Annotations

**As a** Relationship Manager
**I want to** add a short note to each uploaded document
**So that** CLM knows what the document is and any context

**Acceptance Criteria:**
```
Given I am uploading a document
When I drop the file
Then I can add a free-text note and select document type
  And the note is visible in the document list
  And CLM can see the note in their review
```

---

## US-RM-016 [S, 3 pts] — View Case Status Notification History

**As a** Relationship Manager
**I want to** see all notifications sent about my cases
**So that** I can quickly recap recent activity

**Acceptance Criteria:**
```
Given I am in my notification center
When I view notifications
Then I see all case-related notifications, sorted by date
  And I can filter by case, event type, date range
  And I can mark notifications as read/unread
  And clicking a notification deep-links to the case
```

---

## US-RM-017 [M, 2 pts] — Search for a Case

**As a** Relationship Manager
**I want to** search for a case by client name, case ID, or other criteria
**So that** I can quickly find a specific case

**Acceptance Criteria:**
```
Given I am on any page
When I use the global search bar
Then I see relevant cases matching my query
  And I can search by: client name, case ID, RM name, status, date
  And search results are ranked by relevance
  And I can click to open a case directly
```

---

## US-RM-018 [M, 3 pts] — Set Client Meeting Context

**As a** Relationship Manager
**I want to** add context about a client meeting during KYC
**So that** CLM understands the background of the case

**Acceptance Criteria:**
```
Given I am preparing a KYC case
When I open the case
Then I see a "Meeting Notes" section
  And I can add notes about client meetings, observations, red flags
  And the notes are visible to CLM and Compliance (auditable)
  And I can attach photos / scans of business cards, etc.
```

---

## US-RM-019 [M, 2 pts] — Receive SLA Warning

**As a** Relationship Manager
**I want to** be warned before my case SLA breaches
**So that** I can take action to avoid delays

**Acceptance Criteria:**
```
Given my case is in any active stage
When the SLA clock reaches 80% (or per configurable threshold)
Then I receive an in-app banner warning
  And an email notification
  And the case appears highlighted in my dashboard
  And the SLA countdown is shown in red
```

---

## US-RM-020 [M, 3 pts] — View RM Dashboard

**As a** Relationship Manager
**I want to** see a personalized dashboard
**So that** I can quickly understand my KYC workload

**Acceptance Criteria:**
```
Given I am logged in as RM
When I open the application
Then I see the RM dashboard with widgets:
  - "My Active Cases" (count, by stage)
  - "Returned to Me" (action required)
  - "Periodic Reviews Due" (this month)
  - "SLA at Risk" (red list)
  - "Recently Approved" (last 7 days)
  And I can click any widget to drill down
```

---

## US-RM-021 [S, 2 pts] — Mobile-Responsive Access

**As a** Relationship Manager
**I want to** access the application on my tablet
**So that** I can review cases during client meetings

**Acceptance Criteria:**
```
Given I am using a tablet (iPad or similar)
When I access the application
Then the UI adapts to tablet screen size
  And I can view case details and timeline
  And I can approve / return actions from a quick-action panel
  And I cannot initiate new KYC from mobile (desktop only for security)
```

---

## US-RM-022 [M, 2 pts] — Self-Declare Risk Indicators

**As a** Relationship Manager
**I want to** self-declare PEP status, high-risk indicators, and source of wealth
**So that** CLM has the context for risk assessment

**Acceptance Criteria:**
```
Given I am completing the CDD form
When I reach the risk indicators section
Then I see yes/no questions for:
  - Is the client a PEP?
  - Is the client from a high-risk jurisdiction?
  - Are there adverse media concerns?
  - Source of Wealth type (employment, business, inheritance, etc.)
  And I can provide free-text details for each
  And my declarations are visible to CLM and auditable
```

---

## US-RM-023 [M, 2 pts] — Provide Source of Wealth Evidence

**As a** Relationship Manager
**I want to** upload evidence for Source of Wealth declarations
**So that** CLM can validate the legitimacy of client funds

**Acceptance Criteria:**
```
Given I am completing the SoW section
When I declare the SoW category
Then I see jurisdiction-specific evidence requirements
  And I can upload supporting documents (employment letter, tax returns, sale contract, etc.)
  And the system tracks which evidence I have provided
  And CLM can see the SoW evidence trail in their review
```

---

## US-RM-024 [M, 3 pts] — Reassign My Case (When Going on Leave)

**As a** Relationship Manager
**I want to** reassign my open cases to another RM
**So that** my cases do not stall when I am on leave

**Acceptance Criteria:**
```
Given I am an RM with open cases
When I set my out-of-office dates
Then I see a list of my open cases
  And I can bulk reassign to a covering RM
  And the covering RM is notified and accepts
  And all future notifications go to the covering RM
  And when I return, I can take cases back
```

---

## US-RM-025 [M, 2 pts] — See Client KYC History

**As a** Relationship Manager
**I want to** see the full KYC history for a client
**So that** I can understand their risk profile over time

**Acceptance Criteria:**
```
Given I have a client with prior KYC cases
When I open the client's profile
Then I see a history of all KYC cases (new + periodic) with dates, outcomes, risk ratings
  And I can click into any historical case to see full details (read-only)
  And the history is searchable and filterable
```

---

*See [`clm-stories.md`](./clm-stories.md) for CLM Officer stories.*
