# Regulatory & Compliance Mapping

This document maps the KYC workflow application features to applicable regulations and standards across the four pilot markets.

## 1. Regulatory Framework Overview

```mermaid
flowchart TD
    Global[Global Standards]
    Global --> FATF[FATF 40 Recommendations]
    Global --> Wolfsberg[Wolfsberg Group KYC Standards]
    Global --> Basel[Basel III / AML]
    
    HK[Hong Kong]
    HK --> HKMA[HKMA<br/>Guideline on KYC and AML]
    HK --> AMLO[AMLO<br/>Anti-Money Laundering Ordinance]
    HK --> PDPO[PDPO<br/>Personal Data Privacy]
    
    SG[Singapore]
    SG --> MAS[MAS<br/>Notice 626 AML/CFT]
    SG --> PDPA[PDPA<br/>Personal Data Protection]
    SG --> CDSA[CDSA<br/>Cybersecurity]
    
    UK[United Kingdom]
    UK --> FCA[FCA<br/>SYSC 6.3 / MLRB]
    UK --> MLR[MLR 2017<br/>Money Laundering Regs]
    UK --> UKGDPR[UK GDPR / DPA 2018]
    
    CH[Switzerland]
    CH --> FINMA[FINMA<br/>AML Ordinance 2016]
    CH --> FADP[FADP<br/>Federal Data Protection]
    CH --> AMLA[AMLA<br/>Anti-Money Laundering Act]
```

## 2. Jurisdiction-Specific Requirements

### 2.1 Hong Kong (HKMA)

**Key Regulations:**
- **AMLO (Cap. 615)** — Anti-Money Laundering and Counter-Terrorist Financing Ordinance
- **HKMA Guideline on KYC and AML** — Supervisory Policy Manual CR-G-1
- **PDPO (Cap. 486)** — Personal Data (Privacy) Ordinance

**KYC Requirements:**
| Requirement | Implementation |
|-------------|---------------|
| Customer due diligence (CDD) | FR-004 CDD form |
| Enhanced due diligence (EDD) for high-risk | F-RR-001 risk rating, F-AW-009 escalation |
| Sanctions screening | F-SC-001 to F-SC-004 |
| PEP screening | F-SC-003 |
| Adverse media | F-SC-004 |
| Source of wealth verification | F-RR-005 rationale + documents |
| Ongoing monitoring | Periodic reviews (annual) |
| Record retention (6 years) | Configured per jurisdiction |
| Suspicious transaction reporting | Out of scope (separate system) |
| Risk-based approach | F-RR-001 risk matrix per jurisdiction |

**HK-Specific:**
- **HKID verification** for HK residents
- **Travel Rule** for crypto transfers (N/A for PB but monitored)
- **Tax reporting** (separate workflow)

**System Mapping:**
- Rule pack for HK: jurisdiction_id = HK
- Required docs include HKID for HK residents
- Default SLA: per HKMA expectations
- Language: en + zh-HK

### 2.2 Singapore (MAS)

**Key Regulations:**
- **MAS Notice 626** — AML and CFT
- **PDPA** — Personal Data Protection Act 2012
- **CDSA** — Cybersecurity Act 2018

**KYC Requirements:**
| Requirement | Implementation |
|-------------|---------------|
| CDD | FR-004 |
| EDD for high-risk | Same as HK |
| Sanctions screening | F-SC-001 |
| PEP screening | F-SC-003 |
| Source of wealth | F-RR-005 |
| Ongoing monitoring | Periodic + event-driven |
| Record retention (5 years) | Per SG |
| Tax reporting (CRS) | Out of scope |
| **Travel Rule** (for VASPs) | N/A for PB |

**SG-Specific:**
- **NRIC/FIN** for SG residents/PRs
- **CDD for complex structures** (corporate, trust) — Phase 2
- **Correspondent banking** due diligence — N/A for PB

### 2.3 United Kingdom (FCA)

**Key Regulations:**
- **MLR 2017** — Money Laundering Regulations
- **FCA SYSC 6.3** — Compliance, internal audit
- **UK GDPR + DPA 2018** — Data protection

**KYC Requirements:**
| Requirement | Implementation |
|-------------|---------------|
| CDD | FR-004 |
| EDD for high-risk | Same |
| Sanctions (HMT, OFAC) | F-SC-001 |
| PEP screening | F-SC-003 |
| Source of wealth | F-RR-005 |
| Enhanced measures for high-risk third countries | F-RR-001 risk matrix |
| Record retention (5 years minimum) | Per UK |
| **Treatment of domestic PEPs** | Per MLR |
| **Family and close associates (FCAs)** | Captured in CDD |

**UK-Specific:**
- **UK National Insurance Number** for UK residents
- **HMRC reporting** (separate)
- **Treating customers fairly (FCA principle)** | Embedded in workflow

### 2.4 Switzerland (FINMA)

**Key Regulations:**
- **AMLA** — Anti-Money Laundering Act (1997, rev. 2023)
- **FINMA AMLO 2016** — FINMA Anti-Money Laundering Ordinance
- **FADP** — Federal Act on Data Protection (rev. 2023)

**KYC Requirements:**
| Requirement | Implementation |
|-------------|---------------|
| CDD | FR-004 |
| EDD for high-risk | Same |
| Sanctions (SECO, OFAC) | F-SC-001 |
| PEP screening | F-SC-003 |
| Source of wealth | Particularly strict — F-RR-005 |
| **Identification of beneficial owners (UBO)** | Captured in CDD |
| Record retention (10 years) | Per CH |
| **Cash transactions > CHF 100,000** | Reported via separate workflow |

**CH-Specific:**
- **Strict banking secrecy** — encryption + access controls
- **FINMA self-regulatory organization (SRO) reporting** | Out of scope
- **High bar for SoW** | Particularly careful screening

## 3. Global Standards

### 3.1 FATF (Financial Action Task Force)

**40 Recommendations** — particularly:
- Rec 10: Customer due diligence
- Rec 11: Enhanced due diligence (high-risk)
- Rec 12: PEPs
- Rec 16: Wire transfers (N/A for onboarding)
- Rec 20: Reporting of suspicious transactions
- Rec 22-23: DNFBP CDD (N/A for PB)

**System Mapping:**
- All addressed by core CDD/EDD workflow
- Rec 20 (STR): Out of scope (separate AML monitoring system)

### 3.2 Wolfsberg Group KYC Standards

| Standard | Implementation |
|----------|---------------|
| Customer identification | F-CM-002 CRM integration, CDD form |
| Customer acceptance policy | F-RR-001 risk rating, gate before approval |
| Ongoing monitoring | Periodic reviews |
| Risk management | Rule packs per jurisdiction |
| Record keeping | 7-year audit trail |
| Training (KYC) | Out of scope (HR / training system) |
| Independent audit | F-AU-001 to F-AU-010 |

### 3.3 Basel III / AML

- **Pillar 1 (Capital):** Not directly applicable
- **Pillar 2 (Supervisory review):** Risk-based approach supported
- **Pillar 3 (Disclosure):** N/A for internal KYC system

## 4. Cross-Cutting Compliance Requirements

### 4.1 Data Protection & Privacy

| Requirement | GDPR/UK GDPR | PDPA (SG) | PDPO (HK) | FADP (CH) |
|-------------|--------------|-----------|-----------|-----------|
| Lawful basis for processing | ✅ | ✅ | ✅ | ✅ |
| Purpose limitation | ✅ | ✅ | ✅ | ✅ |
| Data minimization | ✅ | ✅ | ✅ | ✅ |
| Accuracy | ✅ | ✅ | ✅ | ✅ |
| Storage limitation | ✅ | ✅ | ✅ | ✅ |
| Integrity & confidentiality | ✅ | ✅ | ✅ | ✅ |
| Right to access | ✅ | ✅ | ✅ | ✅ |
| Right to rectification | ✅ | ✅ | ✅ | ✅ |
| Right to erasure (where applicable) | ✅ | ✅ (with limits) | ✅ (with limits) | ✅ (with limits) |
| Data portability | ✅ | Partial | ❌ | ❌ |
| **Right to restrict processing** | ✅ | ✅ | ✅ | ✅ |
| **Breach notification (72h)** | ✅ | ✅ | ✅ | ✅ |
| **DPO appointment** | ✅ | ✅ | ✅ | ✅ |

**Note:** KYC data is generally exempt from erasure (regulatory retention > privacy deletion right).

### 4.2 Data Residency

| Jurisdiction | Requirement |
|--------------|-------------|
| HK | Data of HK clients should remain in HK (per HKMA guidance) |
| SG | PDPA — no strict residency, but transfer safeguards |
| UK | UK GDPR — adequate safeguards for international transfer |
| CH | FADP — high bar for transfer abroad |

**System Implementation:**
- Single-tenant per market
- Data never leaves region of origin
- Separate encryption keys per region (KMS)

### 4.3 Audit Trail Requirements

| Regulation | Retention | Immutability | Who Can Access |
|-----------|-----------|--------------|---------------|
| HKMA | 6 years | Required | Compliance, Audit, Regulators |
| MAS | 5 years | Required | Compliance, Audit, Regulators |
| FCA MLR | 5 years | Required | Compliance, Audit, Regulators |
| FINMA AMLO | 10 years | Required | Compliance, Audit, Regulators |

**System Implementation:**
- WORM storage (S3 Object Lock, Compliance mode)
- Hash-chained events
- 10-year retention (longest jurisdiction)
- Exportable for regulators

### 4.4 Periodic Review Requirements

| Jurisdiction | Frequency | Trigger |
|--------------|-----------|---------|
| HK | Annual (High risk: 6 months) | Time + event-driven |
| SG | Annual (High risk: 6 months) | Time + event-driven |
| UK | Annual (High risk: 6 months) | Time + event-driven |
| CH | Annual (High risk: 6 months) | Time + event-driven |

**System Implementation:**
- Configurable per jurisdiction (rule pack)
- Auto-trigger 90/60/30/7 days before
- Event-driven triggers (e.g., AML alert)

### 4.5 Risk Rating Requirements

| Jurisdiction | Ratings | High-Risk Triggers |
|--------------|---------|---------------------|
| HK | Low/Medium/High | High-risk countries, PEP, complex ownership |
| SG | Low/Medium/High | Same |
| UK | Low/Medium/High | + FCA high-risk third countries |
| CH | Low/Medium/High | + FINMA high-risk list |

**System Implementation:**
- Standard Low/Medium/High model
- Per-jurisdiction high-risk country list (rule pack)
- Per-jurisdiction risk factors (rule pack)

### 4.6 Sanctions Screening Requirements

| List | Source | Update Frequency |
|------|--------|------------------|
| OFAC SDN | US Treasury | Daily |
| UN Sanctions | UN | Daily |
| EU Sanctions | EU | Daily |
| HMT (UK) | UK Treasury | Daily |
| SECO (CH) | Swiss SECO | Daily |
| MAS (SG) | MAS | Daily |
| HKMA Sanctions | HK | As published |
| PEP Global | Vendor | Weekly |
| Adverse Media | Vendor | Continuous |

**System Implementation:**
- All major lists supported via vendor
- Daily refresh (configurable)
- Re-screen on every new KYC and on list updates
- Bulk portfolio re-screen on major list updates

## 5. Compliance Features Mapping

### 5.1 Feature to Regulation Matrix

| Feature | HKMA | MAS | FCA | FINMA | FATF | Wolfsberg |
|---------|------|-----|-----|-------|------|-----------|
| CDD form (FR-004) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Document upload (F-CM-005) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Risk rating (F-RR-001) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Sanctions screening (F-SC-002) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| PEP screening (F-SC-003) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Adverse media (F-SC-004) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Match disposition (F-SC-006) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| EDD (F-AW-009) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Periodic review (F-CM-002) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Audit trail (F-AU-001) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 7-yr retention (F-AU-003) | ✅ (6) | ✅ (5) | ✅ (5) | ✅ (10) | ✅ | ✅ |
| Encryption (NFR-023) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| MFA (NFR-021) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| RBAC (NFR-022) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Data residency | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Breach notification | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Rule pack per jurisdiction (F-RP-100) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

**All MVP features support all four jurisdictions.**

## 6. Compliance Operating Procedures

### 6.1 Daily Activities (Compliance Team)

- Review overnight SLA breaches
- Review screening hits
- Review high-severity rejections
- Check regulatory notifications (e.g., new list updates)
- Sample QC of CLM decisions

### 6.2 Weekly Activities

- SLA compliance report
- Risk distribution report
- Officer performance review (with Team Leads)
- Open finding remediation tracking

### 6.3 Quarterly Activities

- Rule pack review and update
- Access review (RBAC audit)
- DR drill
- Security review

### 6.4 Annual Activities

- Pen test
- Full audit (Internal Audit)
- DPIA refresh
- Vendor due diligence refresh

## 7. Regulator Interaction

### 7.1 Information Requests

Compliance can use the **Audit Evidence Export** feature (F-AU-006) to respond to regulator inquiries within hours, not weeks.

### 7.2 On-Site Inspections

Compliance can:
- Grant read-only access to internal auditors / regulators
- Show dashboards in real time
- Drill down into any case
- Export evidence packages

### 7.3 Reporting Obligations

| Regulator | Report | Frequency | System Support |
|-----------|--------|-----------|----------------|
| HKMA | Quarterly KYC return | Quarterly | F-RP-001 to F-RP-010 |
| MAS | Annual AML return | Annual | Same |
| FCA | Annual compliance return | Annual | Same |
| FINMA | Annual AML report | Annual | Same |

## 8. Open Compliance Questions

| Question | Owner | Status |
|----------|-------|--------|
| Build vs. Buy vs. Hybrid (vendor compliance) | Steering | Open |
| Whether to use HSBC Group KYC platform (if exists) | Group CTO | Open |
| Whether to apply CH's stricter 10-year retention to all | Compliance | Open |
| Whether to require board sign-off for rule pack changes | Head of Compliance | Open |

---

*See [`kyc-cdd-rules.md`](./kyc-cdd-rules.md) for the detailed KYC/CDD/EDD rules.*
