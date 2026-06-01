# Future Scope & Enhancements

This document lists features and capabilities explicitly out of MVP scope, along with future enhancement ideas.

## 1. Post-MVP Roadmap

### v1.1 (Months 16-19, ~3 months after MVP rollout)

**Theme:** Operational Excellence

| Feature | Description | Source |
|---------|-------------|--------|
| F-AW-008 Auto-routing of simple cases | ML-based routing of low-risk cases | Should Have |
| F-AW-011 Conditional approvals | Approve with conditions (e.g., doc refresh in 90 days) | Should Have |
| F-AW-012 Vacation/delegation | Auto-reassign cases when RM on leave | Should Have |
| F-AW-013 Out-of-office handling | Smart routing based on OOO | Should Have |
| F-RP-001 to F-RP-007 More reports | More pre-built + scheduled delivery | Should Have |
| F-DM-007 Document auto-classification | ML to auto-detect document type | Should Have |
| F-DM-009 Document expiry tracking alerts | Auto-alerts before expiry | Should Have |
| F-CC-009 In-app help | Tooltips, contextual help | Should Have |
| F-CC-010 User onboarding tutorial | First-time user experience | Should Have |
| F-CC-011 Training mode (sandbox) | Practice environment | Should Have |
| F-INT-006 Identity verification vendor | Veriff/Onfido integration | Should Have |
| F-DB-009 Real-time updates | WebSocket-based | Should Have |
| F-AU-007 Regulatory exam workspace | Compliance team workspace | Should Have |
| F-AU-008 Quality control sampling tool | CLM Lead's QC tool | Should Have |
| F-AU-009 Officer performance metrics | Detailed officer analytics | Should Have |
| F-CC-005 Currency handling enhancements | Multi-currency display, conversion | Should Have |
| Performance optimization | Based on real usage data | - |

### v1.2 (Months 20-22)

**Theme:** User Experience

| Feature | Description |
|---------|-------------|
| Mobile native app (iOS / Android) | Native experience for RM on the go |
| SMS notifications (critical) | For urgent events |
| Slack / Teams integration | Case updates in team chat |
| Bulk operations UI | More bulk actions (return, reject) |
| Customizable dashboards | Widgets can be added/removed |
| Saved filters / searches | Per-user |
| Case templates | Save common configurations |
| Workflow templates | Custom workflows per market |

### v2.0 (Months 23-30)

**Theme:** Entity KYC + AI

| Feature | Description |
|---------|-------------|
| **Entity KYC (corporate, trust, fund)** | Full KYC for non-individual clients |
| **UBO verification** | Identify and verify ultimate beneficial owners |
| **Complex structures** | Multi-layer entities, trusts, foundations |
| **AI risk scoring** | ML-based risk prediction |
| **AI-assisted screening disposition** | Suggest True/False for screening matches |
| **AI-assisted document classification** | Smart OCR + classification |
| **Fraud detection signals** | Anomaly detection |
| **Ad-hoc report builder** | Self-service reporting |
| **Embedded BI** | Power BI / Tableau integration |
| **Client portal (read-only)** | Clients can see their KYC status |
| **Real-time event streaming** | Kafka for downstream systems |

### v3.0 (Months 31+)

**Theme:** Client Self-Service + Advanced

| Feature | Description |
|---------|-------------|
| **Client-facing onboarding portal** | Clients complete CDD themselves |
| **Biometric verification** | Selfie + liveness check |
| **Video KYC** | Virtual meeting with CLM |
| **eSignatures** | Built-in signature for forms |
| **Tax form automation** | Auto-fill W-8BEN, CRS, etc. |
| **Multi-factor authentication (advanced)** | Beyond MFA, e.g., device binding |
| **Federated learning** | Train AI across markets without sharing data |
| **Predictive SLA breach** | Predict breaches before they happen |
| **Auto-remediation suggestions** | AI suggests fixes for common issues |
| **Cross-market consolidated view** | For multi-jurisdiction clients |

## 2. Specific Future Capabilities

### 2.1 Entity KYC (Phase 2)

**Why deferred:** Significant additional scope (corporate structures, UBOs, complex ownership). MVP focuses on individual (HNW) clients.

**Scope for v2.0:**
- Corporate client types (LLC, Corp, Ltd, GmbH, etc.)
- Trust structures (revocable, irrevocable, charitable)
- Fund structures (hedge, PE, mutual)
- Foundation
- Partnership

**Key features:**
- Entity CDD form (different fields)
- Beneficial owner identification (25% threshold)
- Authorised signatory identification
- Director / officer identification
- Source of corporate funds
- Country of incorporation, tax residency
- Corporate documents (cert. of inc., articles, register of directors, etc.)
- Corporate registry verification
- Sanctions screening for entity + all UBO
- Multi-level approval (depending on complexity)

### 2.2 Client Self-Service Portal

**Why deferred:** Significant additional scope (security, UX, eKYC). MVP is internal tool only.

**Scope for v3.0:**
- Branded portal for HSBC PB clients
- Multi-language
- Multi-factor auth
- Self-service CDD form (client fills in)
- Document upload (client uploads their own docs)
- Identity verification (selfie + ID)
- Real-time status
- Communication (secure messaging)
- eSignature
- Audit trail visible to client

### 2.3 AI Risk Scoring

**Why deferred:** ML models need data and validation. MVP uses rules-based risk rating.

**Approach for v2.0:**
- Collect labeled training data (true positives/negatives)
- Train models (gradient boosting, neural net)
- Validate against historical decisions
- A/B test against rules-based
- Deploy as suggestion (with CLM confirmation)
- Continuous learning

### 2.4 Video KYC

**Why deferred:** Regulatory acceptance varies. Some regulators accept video KYC, others require in-person. Pilot to validate.

**Approach:**
- Built-in video conferencing
- Recording with consent
- Identity verification during video
- Multi-party support
- Compliance with local video KYC rules

### 2.5 Cross-Market KYC

**Why deferred:** Complex regulatory interaction. MVP is per-market.

**Approach for v3.0+:**
- Single KYC valid across multiple HSBC markets
- Auto-detect cross-border client
- Apply strictest rule pack
- Multi-jurisdiction approval
- Local + global compliance sign-off

## 3. Out of Scope (Forever)

These are explicitly not in the product roadmap, as they belong to other systems:

| Item | Why Out | Owner System |
|------|---------|--------------|
| AML transaction monitoring | Different system, post-onboarding | AML Monitoring System |
| Account opening | Different workflow, downstream | Account Opening System |
| Tax reporting (FATCA/CRS) | Different workflow, filing | Tax Reporting System |
| Trade surveillance | Different use case | Trade Surveillance System |
| Sanctions screening on transactions | Different use case | AML + Sanctions System |
| Card issuance | Different workflow | Card Management System |
| Loan origination | Different workflow | Lending System |
| Customer complaints | Different workflow | Complaints Management |
| Marketing / CRM campaigns | Different system | Marketing / CRM |

## 4. Emerging Tech Considerations

### 4.1 Blockchain / DLT

- Decentralized identity (DID) — possible future for client identity
- Smart contracts for automated compliance
- Verifiable credentials

**Status:** Watch, don't invest yet (regulatory acceptance unclear)

### 4.2 Generative AI

- LLM-based risk assessment summaries
- Document summarization
- Conversational interface (chatbot)
- Auto-drafting of CLM notes

**Status:** Pilot in v2.0 with appropriate guardrails

### 4.3 Privacy-Enhancing Tech

- Federated learning for cross-market AI
- Homomorphic encryption for analytics
- Zero-knowledge proofs for selective disclosure

**Status:** Research, evaluate in v3.0+

## 5. Potential Pivots

If the market or business changes:

| Pivot | Trigger | Adaptation |
|-------|---------|------------|
| Acquire a smaller bank | Need entity KYC | Fast-track entity KYC scope |
| New regulation (e.g., crypto KYC) | Crypto exposure | Add crypto-specific CDD + screening |
| Move to a Group KYC platform | Group initiative | Migrate / coexist |
| Sell to competitors | Strategic exit | Standardize for transferability |
| AI-first | AI capability matures | Rebalance rule-based vs AI |

## 6. Innovation Ideas (Long-Term Backlog)

Captured for future brainstorming:

- **Behavioral analytics** for risk (transaction patterns, communication)
- **Voice biometrics** for client verification
- **Geolocation-based verification** (confirm client is in expected country)
- **Real-time external data integration** (sanctions, news, social)
- **Predictive onboarding** (start KYC before client requests)
- **Collaborative KYC** (industry utility for shared KYC)
- **Quantum-safe encryption** (future-proofing)
- **Digital identity wallets** (EU eIDAS, etc.)
- **Programmable compliance** (rule packs as code)
- **Self-sovereign identity** integration

## 7. Decommissioning Candidates

As new systems come online, consider retiring:

| Current System | Potential Future | When |
|----------------|------------------|------|
| Excel trackers | KYC app | After full rollout |
| Email-based KYC | KYC app | After full rollout |
| Shared drive docs | DMS-integrated | After full rollout |
| Manual screening | Vendor API | After screening integration |
| Manual audit | Automated evidence | After audit feature |

## 8. Decision-Making Process

For each future feature:
1. **Business case:** Quantify value, cost, risk
2. **Compliance review:** Regulatory requirements
3. **Technical feasibility:** Spike / PoC
4. **Prioritization:** MoSCoW with stakeholder input
5. **Roadmap inclusion:** Approved by steering committee
6. **Delivery:** Standard agile process

---

*See [`../../12-roadmap/delivery-plan.md`](../../12-roadmap/delivery-plan.md) for the post-MVP roadmap and [`../../13-metrics/kpis.md`](../../13-metrics/kpis.md) for success metrics.*
