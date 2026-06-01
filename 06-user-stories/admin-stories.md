# User Stories — IT / System Administrator

IT manages the platform, integrations, and configuration.

---

## US-ADMIN-001 [M, 3 pts] — Manage Users

**As an** IT Administrator
**I want to** provision, modify, and de-provision users
**So that** the right people have access to the system

**Acceptance Criteria:**
```
Given I am in the User Management console
When I add/edit/disable a user
Then I can:
  - Set user details (name, email, employee ID)
  - Assign one or more roles
  - Assign to a team / jurisdiction
  - Set start/end dates (for contractors)
  - Send welcome email with first-time setup
  And changes are synced from AD
  And I can audit user lifecycle events
```

---

## US-ADMIN-002 [M, 2 pts] — View System Health

**As an** IT Administrator
**I want to** see a real-time system health dashboard
**So that** I can detect and respond to issues

**Acceptance Criteria:**
```
Given I am logged in as IT Admin
When I open the System Health dashboard
Then I see:
  - Application uptime and response times
  - API health (per integration)
  - Database health
  - Queue depths (e.g., screening queue)
  - Error rates
  - Active users
  And I can drill into any service
  And I receive alerts on thresholds
```

---

## US-ADMIN-003 [M, 3 pts] — Configure Integrations

**As an** IT Administrator
**I want to** configure and manage integrations
**So that** the system talks to other systems correctly

**Acceptance Criteria:**
```
Given I am in the Integration Console
When I configure an integration (e.g., screening vendor)
Then I can:
  - Set endpoints and credentials
  - Test the connection
  - Set timeout and retry policies
  - Map data fields
  - Enable/disable the integration
  And changes are version-controlled
  And I can view integration logs
  And I can roll back to a previous config
```

---

## US-ADMIN-004 [M, 2 pts] — View Error Logs

**As an** IT Administrator
**I want to** see application error logs
**So that** I can troubleshoot issues

**Acceptance Criteria:**
```
Given I am in the Logs view
When I search and filter logs
Then I can:
  - Filter by severity, service, time, user
  - View full stack traces
  - Correlate with case ID or user action
  And I can export logs
  And PII is masked in logs (configurable)
```

---

## US-ADMIN-005 [M, 2 pts] — Manage System Configuration

**As an** IT Administrator
**I want to** configure system-wide settings
**So that** the application behaves as required

**Acceptance Criteria:**
```
Given I am in the System Configuration page
When I update settings
Then I can:
  - Set global parameters (file size limit, session timeout, etc.)
  - Enable/disable features (feature flags)
  - Configure notifications (SMTP, SMS gateway)
  - Set data retention policies
  And changes are version-controlled
  And changes require approval for sensitive settings
```

---

## US-ADMIN-006 [M, 3 pts] — Restore from Backup

**As an** IT Administrator
**I want to** restore data from a backup
**So that** I can recover from data loss

**Acceptance Criteria:**
```
Given I need to restore data
When I initiate a restore
Then I can:
  - Select a backup (by date)
  - Choose restore scope (specific case, specific date range, full)
  - Preview what will be restored
  - Confirm and execute
  And the restore is logged
  And I receive a notification on completion or failure
  And the system is verified post-restore
```

---

## US-ADMIN-007 [M, 2 pts] — View Audit Log (Security Events)

**As an** IT Administrator
**I want to** see security-related audit events
**So that** I can detect suspicious activity

**Acceptance Criteria:**
```
Given I am in the Security Audit view
When I view security events
Then I see:
  - Login attempts (successful, failed)
  - Permission changes
  - Sensitive data access
  - Configuration changes
  And I can filter and search
  And I can export for incident response
```

---

## US-ADMIN-008 [M, 3 pts] — Manage API Rate Limits

**As an** IT Administrator
**I want to** configure rate limits per integration
**So that** we don't overwhelm external systems

**Acceptance Criteria:**
```
Given I am configuring an integration
When I set rate limits
Then I can:
  - Set max requests per second / minute / hour
  - Set burst allowances
  - Set throttling behavior
  And the integration respects these limits
  And I see rate limit usage in dashboards
  And breaches are alerted
```

---

## US-ADMIN-009 [M, 2 pts] — Configure Backup Schedules

**As an** IT Administrator
**I want to** configure backup schedules
**So that** data is regularly backed up

**Acceptance Criteria:**
```
Given I am in Backup Configuration
When I set schedules
Then I can:
  - Set full backup frequency (e.g., weekly)
  - Set incremental backup frequency (e.g., daily)
  - Set retention (e.g., 90 days)
  - Set storage location
  And backups run on schedule
  And failures are alerted
  And I can verify backup integrity
```

---

## US-ADMIN-010 [M, 2 pts] — Receive Critical System Alerts

**As an** IT Administrator
**I want to** be alerted to critical system events
**So that** I can respond

**Acceptance Criteria:**
```
Given critical events occur (downtime, integration failure, security event)
When they happen
Then I receive:
  - PagerDuty / on-call notification (for critical)
  - Email (for high)
  - In-app banner
  And the alert includes severity, service, and runbook link
```

---

*See [`audit-stories.md`](./audit-stories.md) for Internal Audit stories.*
