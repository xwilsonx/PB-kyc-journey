# MVP Scope (v1.0)

The minimum viable product (MVP) is the smallest set of features that delivers the core value proposition and can be safely deployed to a pilot market.

## MVP Goals
- Replace email/Excel/SharePoint KYC tracking with a single system of record
- Enable RM → CLM → CS approval flow with full audit trail
- Provide real-time visibility into KYC pipeline
- Meet MVP regulatory requirements (HKMA + Wolfsberg baseline)
- Validate the platform architecture and UX before scaling

## MVP Deliverables

### Functional (96 Must-Have Features)

The MVP includes all features marked "M" in [`feature-list.md`](./feature-list.md). Grouped by capability:

**1. Core KYC Workflow**
- New client KYC initiation
- Periodic KYC review (annual + event-driven)
- CDD form with jurisdiction-aware dynamic fields
- Document upload, classification, version control
- 3-stage approval (RM → CLM → CS)
- Return / Reject / Approve with mandatory reasons
- CLM Team Lead escalation
- Remediation (IN_REMEDIATION) state

**2. Risk & Compliance**
- Manual risk rating (Low/Medium/High)
- Risk rationale and override audit
- Rule pack per jurisdiction (HK, SG, UK, CH)
- Required fields, documents, SLAs per jurisdiction

**3. Screening**
- Sanctions / PEP / Adverse Media screening (one vendor at MVP)
- Screening match disposition (True/False)
- Screening history per client
- Re-screen on periodic review

**4. Document Management**
- Drag-and-drop multi-file upload
- Virus scan, encryption, version control
- DMS integration (OpenText or SharePoint)
- Document expiry tracking
- Document preview and download (audited)

**5. Dashboards & Reports**
- RM, CLM, CS role dashboards
- Compliance portfolio dashboard
- Pre-built reports (SLA, cycle time, rework rate, screening hits)
- Export to PDF, Excel, CSV
- Audit evidence package export

**6. Audit**
- Immutable audit log (all actions)
- 7-year retention
- Audit search and timeline visualization
- WORM storage for compliance evidence

**7. Integrations**
- Salesforce CRM (read client master, write KYC status)
- One screening vendor (selection TBD)
- DMS (OpenText/SharePoint)
- HSBC corporate SSO (SAML/OIDC)
- HR/AD for user provisioning
- Account opening system (downstream trigger)
- Email (SMTP)

**8. Administration**
- User & role management
- System configuration
- Holiday calendar per jurisdiction
- Working hours per jurisdiction
- System health monitoring

**9. Cross-Cutting**
- Responsive web (desktop, tablet)
- WCAG 2.1 AA accessibility
- Multi-language (English, Traditional Chinese, Simplified Chinese)
- Time zone + currency handling
- Performance monitoring (APM)
- Error tracking
- In-app search

### Non-Functional
- 99.9% uptime
- 500 concurrent users
- < 2s page load (p95)
- < 500ms API response (p95)
- SSO + MFA mandatory
- AES-256 at rest, TLS 1.3 in transit
- Field-level encryption for PII
- DR: RPO 1hr, RTO 4hr
- Multi-AZ deployment

### Quality
- Test coverage > 80%
- Unit, integration, E2E tests
- Performance testing (load test)
- Security testing (pen test, SAST, DAST)
- Accessibility audit

## Out of MVP Scope

The following are explicitly **out** of MVP and will be considered for v1.1+:

- Identity verification vendor integration (manual verification at MVP)
- Vacation/delegation (manual handoff at MVP)
- Bulk approve for CLM
- Ad-hoc report builder
- SMS / push notifications
- Webhook / event streaming
- Rule pack authoring UI (JSON config at MVP)
- AI risk scoring
- Client portal
- Mobile native app

## Pilot Plan

**Pilot Market:** Hong Kong (HKMA jurisdiction)

**Duration:** 8 weeks

**Volume:** 50 live KYC cases (mix of new clients + periodic reviews)

**Success Criteria:**
- All 50 cases processed through the full workflow
- SLA compliance > 90%
- Rework rate < 10%
- No critical defects
- Positive user feedback (NPS > 30)
- Zero P1 audit findings

**Roll-back Criteria:**
- Critical security or data integrity issue
- > 3 P1 defects
- User NPS < 0
- Compliance veto

## Go / No-Go Decision

After pilot, a steering committee will decide:
- **Go:** Expand to 2nd market (Singapore or UK)
- **Conditional Go:** Fix specific issues, then expand
- **No-Go:** Major rework required, re-pilot

## Open Items Affecting MVP

| Open Item | Owner | Impact |
|-----------|-------|--------|
| Build vs. Buy decision | Steering | Architecture, timeline, cost |
| Screening vendor selection | Procurement | Integration timeline |
| Cloud vs. on-prem deployment | CIO/CISO | Infrastructure, timeline |
| Pilot market confirmation | Head of PB | Schedule |

---

*See [`feature-list.md`](./feature-list.md) for the full feature list and priorities.*
