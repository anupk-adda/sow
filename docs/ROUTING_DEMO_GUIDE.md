# Policy-Based Routing Demo Guide

## Overview
This guide explains how to demonstrate the intelligent policy-based routing system that automatically determines whether a case requires **Baseline** or **Enhanced** verification based on risk factors and compliance rules.

## Accessing the Routing Demo

1. **Navigate to the Demo Page**
   - Open http://localhost:3000
   - Click on **"Routing Demo"** in the navigation menu
   - You'll see an interactive routing decision simulator

## Demo Scenarios

The routing demo includes 4 pre-configured scenarios that showcase different routing outcomes:

### 1. Baseline Verification (Low Risk)
**Client:** Alexander Chen  
**Risk Score:** 0.18  
**Pathway:** Baseline  

**Conditions:**
- ✓ Risk score: 0.18 (below 0.25 threshold)
- ✓ Adverse media: 0 hits
- ✓ Sanctions: No matches
- ✓ PEP status: Not identified
- ✓ ACRA: Verified

**Result:** Automated approval in ~30 minutes

**Demo Script:**
> "This is our ideal case. Alexander Chen's verification meets all baseline criteria. The risk score is low at 0.18, well below our 0.25 threshold. All external checks passed - no adverse media, no sanctions matches, not a PEP, and company registration verified. The system automatically routes this to baseline verification with automated approval, completing in about 30 minutes instead of the traditional 6 hours."

---

### 2. Enhanced - High Risk Score
**Client:** Robert Martinez  
**Risk Score:** 0.42  
**Pathway:** Enhanced  

**Conditions:**
- ✗ Risk score: 0.42 (exceeds 0.25 threshold)
- ✓ Adverse media: 0 hits
- ✓ Sanctions: No matches
- ✓ PEP status: Not identified
- ✓ ACRA: Verified

**Trigger:** Risk score exceeds baseline threshold

**Result:** Manual review required, 48-hour SLA

**Demo Script:**
> "Here we see Robert Martinez with a risk score of 0.42, which exceeds our 0.25 baseline threshold. Even though all other checks passed, this single trigger automatically routes the case to enhanced verification. The system requires human-in-the-loop review by a senior analyst, with additional deep background checks. This demonstrates how our policy engine catches edge cases that need extra scrutiny."

---

### 3. Enhanced - PEP Identified
**Client:** Dr. Sarah Williams  
**Risk Score:** 0.15  
**Pathway:** Enhanced  

**Conditions:**
- ✓ Risk score: 0.15 (below threshold)
- ✗ Adverse media: 2 hits
- ✓ Sanctions: No matches
- ✗ PEP status: Identified
- ✓ ACRA: Verified

**Triggers:** 
- PEP identified
- Adverse media hits detected

**Result:** Senior analyst + compliance manager review

**Demo Script:**
> "Dr. Sarah Williams presents an interesting case. Her risk score is actually quite low at 0.15, but she's been identified as a Politically Exposed Person with 2 adverse media hits. Our policy mandates enhanced due diligence for any PEP, regardless of risk score. This shows how our multi-factor routing logic doesn't rely on a single metric - it evaluates multiple dimensions of risk simultaneously."

---

### 4. Enhanced - Sanctions Match
**Client:** Michael Thompson  
**Risk Score:** 0.22  
**Pathway:** Enhanced  

**Conditions:**
- ✓ Risk score: 0.22 (below threshold)
- ✓ Adverse media: 0 hits
- ✗ Sanctions: 1 match found
- ✓ PEP status: Not identified
- ✗ ACRA: Verification failed

**Triggers:**
- Sanctions match found
- ACRA verification failed

**Result:** Critical escalation - Compliance Manager + MLRO + Legal Team

**Demo Script:**
> "This is our most critical scenario. Michael Thompson has a sanctions list match and failed ACRA verification. Even though his risk score is acceptable at 0.22, these are red-flag triggers that require immediate escalation. The system automatically notifies the Compliance Manager, Money Laundering Reporting Officer, and Legal Team. This demonstrates our zero-tolerance policy for sanctions-related issues."

---

## Interactive Features

### Policy Conditions Panel
Shows real-time evaluation of each routing condition:
- **Risk Score** - Compared against 0.25 threshold
- **Adverse Media** - Must be 0 for baseline
- **Sanctions** - Must be 0 for baseline
- **PEP Status** - Must be false for baseline
- **ACRA Verification** - Must be VERIFIED for baseline

Each condition displays:
- Current value
- Threshold requirement
- Pass/Fail status with color coding

### Routing Logic Display
Shows the decision tree logic:
```
IF risk_score > 0.25 → Enhanced
OR adverse_media_hits > 0 → Enhanced
OR sanctions_matches > 0 → Enhanced
OR pep_status == true → Enhanced
OR acra_verification != VERIFIED → Enhanced
ELSE → Baseline
```

### Pathway Result Card
Displays:
- **Pathway determination** (Baseline/Enhanced)
- **Risk score** with visual indicator
- **Target SLA** (30 min vs 48 hours)
- **Approval authority** (System vs Human)
- **Reasoning** - Natural language explanation

### Workflow Actions
Shows the complete action sequence for each pathway:

**Baseline Actions (8 steps):**
1. Auto-classify documents
2. Extract entities
3. Verify external sources
4. Calculate risk score
5. Generate narrative
6. Auto-approve
7. Generate report
8. Archive case

**Enhanced Actions (11 steps):**
1. Auto-classify documents
2. Extract entities
3. Verify external sources
4. Calculate risk score
5. Deep background check
6. Generate narrative
7. HITL review
8. Client query
9. Senior approval
10. Generate report
11. Archive case

---

## Live Demo Flow

### Step 1: Introduction (2 minutes)
"Let me show you our intelligent routing system. This is the brain of our agentic automation - it evaluates multiple risk factors in real-time and automatically determines the appropriate verification pathway."

### Step 2: Baseline Scenario (3 minutes)
1. Click on **"Baseline Verification"** scenario
2. Walk through each condition check
3. Highlight the automated approval
4. Emphasize time savings (30 min vs 6 hours)

### Step 3: Enhanced Scenarios (5 minutes)
1. Click through each enhanced scenario
2. Show how different triggers activate enhanced pathway
3. Demonstrate multi-factor evaluation
4. Highlight human oversight for high-risk cases

### Step 4: Policy Configuration (2 minutes)
Scroll to the bottom to show the policy configuration reference:
- Baseline thresholds
- Enhanced triggers
- Configurable rules

"All of these rules are defined in our routing_policy.yaml file, making them easy to update as regulations change or business requirements evolve."

---

## Integration with Main Workflow

The routing demo is a **simulation** for demonstration purposes. In the actual workflow:

1. **Upload Page** → Submit case with documents
2. **Verification Page** → Watch agents process (Step 5 shows routing decision)
3. **Review Page** → See the actual routing result and HITL panel
4. **Report Page** → Download final report with routing justification

### To See Real Routing in Action:

1. Go to **Upload** page
2. Click **"Load Demo Documents"**
3. Submit the case
4. Watch the **Verification** page - Step 5 shows routing determination
5. On **Review** page, see if it's Baseline or Enhanced
6. The routing decision is logged in the audit trail

---

## Key Talking Points

### Business Value
- **90% reduction** in processing time for baseline cases
- **100% consistency** in routing decisions
- **Zero missed red flags** - automated detection of sanctions/PEP
- **Audit trail** - every routing decision is logged and explainable

### Technical Innovation
- **Multi-factor evaluation** - not just a single risk score
- **Policy-as-code** - YAML configuration for easy updates
- **Real-time processing** - instant routing decisions
- **Explainable AI** - clear reasoning for every decision

### Compliance Benefits
- **Regulatory alignment** - enforces AML/KYC policies
- **Risk-based approach** - resources focused on high-risk cases
- **Human oversight** - enhanced cases require analyst review
- **Immutable audit** - complete decision history

---

## Customization Options

The routing policy can be customized by editing `governance/routing_policy.yaml`:

```yaml
baseline_threshold:
  risk_score_max: 0.25        # Adjust threshold
  adverse_media_hits: 0
  sanctions_matches: 0
  pep_status: false

enhance_on:
  - condition: "risk_score > 0.25"
    priority: "high"
  - condition: "transaction_amount > 10000000"
    priority: "medium"
  # Add custom conditions
```

---

## Troubleshooting

**Q: Why does a low-risk case go to Enhanced?**  
A: Check for PEP status, sanctions matches, or ACRA verification failures. Any single trigger overrides the risk score.

**Q: Can we adjust the risk threshold?**  
A: Yes, edit `baseline_threshold.risk_score_max` in routing_policy.yaml

**Q: How do we add new routing conditions?**  
A: Add entries to the `enhance_on` section in the policy file and update the routing agent logic.

---

## Next Steps

After demonstrating routing:
1. Show the **full workflow** (Upload → Verification → Review → Report)
2. Demonstrate **PDF report generation** with routing justification
3. Show **audit trail** with routing decision logged
4. Discuss **governance dashboard** for monitoring routing patterns

---

## Contact & Support

For questions about the routing demo or policy configuration:
- Review `governance/routing_policy.yaml` for policy details
- Check `agents/routing/agent.js` for implementation
- See `docs/DEMO_GUIDE.md` for complete demo walkthrough

---

*Made with Bob - Agentic Automation Factory Demo*