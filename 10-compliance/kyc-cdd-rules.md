# KYC / CDD / EDD Rules Reference

Detailed reference for KYC rules used in the rule pack system. This is a content reference — the actual rules are stored in the rule_pack_version table.

## 1. CDD (Customer Due Diligence) — Baseline

### 1.1 Personal Information

| Field | Required | Notes |
|-------|----------|-------|
| Full legal name | Yes | As on government ID |
| Date of birth | Yes | Encrypted |
| Place of birth | Yes | |
| Nationality | Yes | ISO 3166-1 |
| Country of residence | Yes | ISO 3166-1 |
| Address (current) | Yes | Full residential address |
| Address (3+ years history) | Yes | For HK/SG/UK/CH |
| Phone | Yes | |
| Email | Yes | |
| Occupation | Yes | |
| Employer name | Yes | |
| Industry / Sector | Yes | |
| Source of Wealth (SoW) — category | Yes | enum |
| Source of Wealth (SoW) — detail | Yes | Free text |
| Source of Funds (SoF) — for initial deposit | Yes | |
| Tax residency countries | Yes | CRS / FATCA |
| Tax Identification Number (TIN) | Yes | For each tax residency |
| Marital status | Optional | |
| Dependents | Optional | |
| Expected account activity | Yes | Volume, value, purpose |
| Politically Exposed Person (PEP) status | Yes | Self-declare |
| Family / close associate of PEP | Yes | Self-declare |

### 1.2 Identity Documents

| Document | Required | Notes |
|----------|----------|-------|
| Government-issued photo ID | Yes | Passport, National ID, Driver's License |
| Proof of address | Yes | Utility bill, bank statement, government letter |
| Bank reference | Yes | Reference letter from relationship bank |
| Tax residency certificate | Yes | For each declared tax residency |
| CRS Self-Certification | Yes | |
| W-8BEN / W-8BEN-E / W-9 | If US tax nexus | Per FATCA |
| Source of Wealth evidence | Yes | Employment letter, sale contract, etc. |
| Source of Funds evidence | If high amount | For initial deposit |

### 1.3 Identity Verification

| Method | Notes |
|--------|-------|
| Document authenticity check | Visual review by CLM |
| Cross-check name/DOB | Match between ID and CDD form |
| Photo comparison | At RM meeting |
| Sanctions screening | Per list |
| PEP screening | Per list |
| Adverse media | Per list |

## 2. EDD (Enhanced Due Diligence) Triggers

EDD is required when **any** of the following is true:

### 2.1 Customer Risk Factors

| Trigger | Description |
|---------|-------------|
| PEP (any tier) | Self-declared or screening hit |
| Family / close associate of PEP | |
| High-risk jurisdiction residence | Per FATF high-risk list |
| High-risk occupation | Government, military, judiciary, oil & gas (resource sector), casino, real estate (in some markets) |
| Complex ownership structure | Multiple layers, offshore entities |
| Unusual transaction pattern | (Usually caught in monitoring) |
| Client refuses to provide information | |
| Adverse media (negative) | |
| Aggregate exposure > threshold | e.g., > USD 10M |
| Client in high-risk industry | Per FINMA / FATF lists |

### 2.2 Geographic Risk Factors

**High-Risk Jurisdictions (per FATF, configurable per rule pack):**
- Iran (IR)
- North Korea (KP)
- Myanmar (MM)
- Syria (SY)
- Afghanistan (AF)
- Yemen (YE)
- Somalia (SO)
- Libya (LY)
- Plus: any jurisdiction on FATF Grey or Black list

**Note:** Configurable per rule pack — different jurisdictions may have different lists.

### 2.3 EDD Requirements (additional to CDD)

| Requirement | Description |
|-------------|-------------|
| Senior management approval | For very high-risk (e.g., Head of PB) |
| Source of Wealth — detailed | Bank statements, tax returns, sale contracts |
| Source of Funds — verified | Independent verification |
| Negative news search — thorough | Multiple vendors, full search |
| Site visit | For UHNW or complex cases |
| Independent reference check | Reference letter from accountant / lawyer |
| Enhanced monitoring | Periodic review every 6 months |
| Higher approval threshold | CLM Lead + Compliance approval |

## 3. Risk Rating Model

### 3.1 Risk Rating Scale

| Rating | Definition | Examples |
|--------|------------|----------|
| **Low** | Standard, low-risk profile | Salaried employee, stable country, no PEP, no adverse |
| **Medium** | Elevated risk, requires monitoring | Business owner, high net worth, some risk factors |
| **High** | Significant risk, requires EDD + senior approval | PEP, high-risk country, complex structure, adverse media |

### 3.2 Risk Factors (System-Weighted)

**Note:** These are the *system-suggested* factors. CLM confirms.

| Factor | Weight | Risk Contribution |
|--------|--------|-------------------|
| PEP (Tier 1) | 50 | High |
| PEP (Tier 2/3) | 30 | High (push to Med) |
| Family of PEP | 25 | High |
| High-risk country residence | 40 | High |
| Adverse media (negative) | 35 | High |
| Complex structure | 20 | Med |
| High-risk industry | 20 | Med |
| Aggregate exposure > USD 10M | 25 | Med (push to Med) |
| Source of Wealth unclear | 15 | Med |
| Tax residency > 3 countries | 15 | Med |
| Senior government position | 30 | High |
| Cash-intensive business | 25 | Med |

**Scoring:**
- Sum of weights → maps to rating
- 0–20: Low
- 21–50: Medium
- 51+: High

### 3.3 Overrides

- CLM Lead or Compliance can override
- Override must be justified
- Override logged in audit trail
- Frequent overrides flagged in QA

## 4. Periodic Review Rules

### 4.1 Review Frequency

| Risk Level | Frequency |
|------------|-----------|
| Low | 12 months from last approval |
| Medium | 12 months from last approval |
| High | 6 months from last approval |
| PEP | 6 months from last approval |

### 4.2 Review Triggers

- **Time-based:** As above
- **Event-based:** Material change in client profile, AML trigger, etc.

### 4.3 Review Depth

| Type | When | Depth |
|------|------|-------|
| **Light** | Low risk, no changes, no events | Self-attestation + re-screen |
| **Standard** | Standard or minor changes | Targeted update + re-screen + verification |
| **Full** | High risk, events, major changes | Re-do CDD + new docs + re-screen + EDD |

## 5. Approval Thresholds

| Condition | Required Approvers |
|-----------|-------------------|
| Low risk, normal | RM → CLM → CS |
| Medium risk | RM → CLM → CS |
| High risk, exposure < USD 10M | RM → CLM → **CLM Lead** → CS |
| High risk, exposure > USD 10M | RM → CLM → **CLM Lead** → **Compliance** → CS |
| PEP, exposure > USD 5M | RM → CLM → **CLM Lead** → **Compliance** → CS |
| High-risk country | Same as High risk |
| **VIP / UHNW (configurable)** | RM → CLM → CLM Lead → **Head of PB** |

## 6. Return / Reject Triggers

### 6.1 Auto-Return Conditions

| Condition | Action |
|-----------|--------|
| Required field missing | Cannot submit (validation) |
| Required document missing | Cannot submit (validation) |
| Document expired (e.g., old passport) | Return to RM |

### 6.2 Common Reject Conditions (manual decision)

- Sanctions hit confirmed
- PEP hit confirmed (refused to provide info)
- Adverse media fatal (criminal)
- Document fraud detected
- Client refused to provide info after multiple requests

## 7. Disposition of Screening Matches

### 7.1 True Match Indicators

- Name + DOB + nationality all match
- Multiple high-weight attributes match
- Strong match score (>0.9)
- Identity documents match list entry

**Action:** Mark True Match, escalate risk to High, escalate to CLM Lead

### 7.2 False Positive Indicators

- Name matches but DOB different
- Common name (e.g., John Smith)
- Different nationality
- Delisted or expired entry
- Different industry / location

**Action:** Mark False Positive with justification

### 7.3 Inconclusive Indicators

- Some attributes match, some don't
- Cannot determine without more info
- Borderline match score

**Action:** Escalate to CLM Lead

## 8. Special Cases

### 8.1 Joint Account

- Each account holder is a separate KYC case
- All must be approved before account can open
- Linked via parent_case_id

### 8.2 Minor (Under 18)

- Guardian must be KYC'd
- Guardian is the primary client
- Minor's CDD includes school, parents' info

### 8.3 Trust / Corporate (Phase 2)

- Settlors, beneficiaries, controllers all KYC'd
- Trust deed / corporate documents
- UBO verification (25% threshold in most jurisdictions)

## 9. Audit-Ready Documentation

For every KYC decision, the following must be retained:

| Document | Source |
|----------|--------|
| Completed CDD form | RM submission |
| All uploaded identity docs | RM upload |
| All uploaded supporting docs | RM upload |
| Screening results (raw + dispositioned) | System |
| Risk rating + rationale | CLM |
| Approval notes | CLM, CLM Lead, CS |
| All return reasons + responses | All stages |
| Audit trail (all actions) | System |
| Any correspondence (notes) | All users |

**Retention:** Per jurisdiction (5–10 years)

---

*See [`../07-data-model/erd.md`](../../07-data-model/erd.md) for how rules are stored.*
