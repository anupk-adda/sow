# SoW Verification Demo - Presentation Guide

## 🎯 Demo Objectives

1. Showcase end-to-end agentic automation for SoW verification
2. Demonstrate watsonx.ai integration and multi-agent coordination
3. Highlight efficiency gains and compliance benefits
4. Show human-in-the-loop capabilities

## 📋 Pre-Demo Checklist

- [ ] Start both frontend and orchestrator (`npm run dev`)
- [ ] Verify services are running (http://localhost:3000 and http://localhost:4000/health)
- [ ] Clear browser cache for clean demo
- [ ] Have demo script ready
- [ ] Prepare to explain architecture diagram

## 🎬 Demo Script (15 minutes)

### Part 1: Introduction (2 minutes)

**Talking Points:**
- Traditional SoW verification takes 6 hours with 12 manual touchpoints
- Our agentic solution reduces this to 20 minutes with 2 touchpoints
- 8 specialized agents coordinate using watsonx.ai
- Immutable audit trail for compliance

**Show:** Dashboard with KPI comparison table

### Part 2: Case Creation (3 minutes)

**Steps:**
1. Navigate to Upload page
2. Show pre-filled client information (Alexander Chen)
3. Explain the synthetic scenario:
   - 52-year-old Singapore resident
   - CEO of Pacific Holdings
   - Multiple wealth sources (equity sale, dividends, rental, fees)

4. Upload documents (or show pre-uploaded):
   - Tax Return YA2023.pdf
   - UOB Bank Statement.pdf
   - Share Purchase Agreement.pdf
   - Trust Deed.pdf
   - Property Record.pdf

5. Click "Auto-Classify Documents"
   - Watch real-time classification
   - Point out confidence scores (95-97%)
   - Explain watsonx.ai Granite Small model usage

6. Click "Create Case & Start Verification"

**Talking Points:**
- Document classification uses Granite Small model
- Confidence scores ensure accuracy
- System handles multiple document types automatically

### Part 3: Verification Pipeline (5 minutes)

**Show:** Verification page with agent progress

**Explain each agent as it processes:**

1. **Document Intake Agent**
   - Classifies and extracts metadata
   - Creates document manifest

2. **IDP Agent**
   - Extracts 47 entities using watsonx.ai
   - Identifies amounts, dates, companies, people

3. **Preliminary Risk Agent**
   - Applies risk rules
   - Calculates score: 0.18 (LOW)
   - Show risk factors considered

4. **Research Orchestration Agent**
   - ACRA registry verification ✓
   - News search (no adverse findings) ✓
   - Sanctions screening (clear) ✓
   - PEP check (not matched) ✓

5. **SoW Routing Agent**
   - Determines pathway: Baseline
   - Explain routing logic
   - Show policy-based decision

6. **Compliance Check Agent**
   - Validates 5 policies
   - All checks pass ✓

**Talking Points:**
- Agents work in sequence but can parallelize where possible
- Each agent is specialized and reusable
- External API integration (ACRA, sanctions, news)
- Policy-driven routing ensures consistency

### Part 4: HITL Review (3 minutes)

**Show:** Review page with AI-generated narrative

**Highlight:**
1. **watsonx.ai Generated Narrative**
   - Comprehensive summary
   - Evidence cross-referencing
   - Gap identification
   - Confidence score: 93%

2. **Key Evidence Cards**
   - Share sale: SGD 8.5M
   - Tax return verification
   - Bank statement confirmation
   - ACRA registry match

3. **Verification Summary**
   - All external checks passed
   - Green status indicators

4. **Analyst Actions**
   - Approve button
   - Request clarification option
   - Explain when enhanced review is needed

**Click "Approve & Generate Report"**

**Talking Points:**
- Granite Instruct v3 generates human-readable narrative
- Analyst reviews AI summary, not raw documents
- 90% time savings on analysis
- Enhanced route triggers manual review for complex cases

### Part 5: Final Report & Audit Trail (2 minutes)

**Show:** Report page

**Highlight:**
1. **Executive Summary**
   - Client details
   - Risk level: LOW
   - Processing time: 20 minutes
   - Verification route: Baseline

2. **Verification Results**
   - All checks passed with green indicators
   - ACRA, sanctions, media, PEP

3. **Documents Reviewed**
   - Complete list with checkmarks

4. **Audit Trail**
   - Click "View Log"
   - Show 10 immutable events
   - Explain hash-chain verification
   - Point out timestamps and agents

5. **Download Options**
   - Report PDF
   - Audit log export

**Talking Points:**
- Complete audit trail for regulators
- Immutable logging with hash-chain
- 100% audit completeness vs 70% manual
- 7-year retention compliance

## 🎤 Q&A Preparation

### Common Questions:

**Q: How does it handle edge cases?**
A: Enhanced verification route triggers for high-risk cases, PEP matches, sanctions hits, or document inconsistencies. These require senior analyst review.

**Q: What about data privacy?**
A: PII redaction enabled, PDPA compliant, watsonx.governance guardrails active, secure storage with encryption.

**Q: Can it integrate with existing systems?**
A: Yes, designed for CRM integration (Temenos/Salesforce), existing document management systems, and core banking platforms.

**Q: What's the accuracy rate?**
A: Document classification: 95-97%, Entity extraction: 93%+, Risk assessment: Deterministic + explainable AI.

**Q: How much does it cost?**
A: ROI calculation: 90% time savings × analyst hourly rate × case volume. Typical payback: 3-6 months.

**Q: What about model drift?**
A: watsonx.governance monitors model performance, tracks accuracy over time, alerts on drift, supports model retraining.

## 🔄 Alternative Demo Paths

### Path A: Enhanced Verification
Modify case to trigger enhanced route:
- Add high-value transaction (>$10M)
- Include PEP indicator
- Show manual review workflow

### Path B: Technical Deep-Dive
Focus on:
- Agent architecture
- Prompt engineering
- API integrations
- Audit trail cryptography

### Path C: Business Value
Emphasize:
- Cost savings calculations
- Compliance benefits
- Risk reduction
- Scalability

## 📊 Key Metrics to Emphasize

| Metric | Value | Impact |
|--------|-------|--------|
| Time Reduction | 90% | 6h → 20min |
| Touchpoint Reduction | 83% | 12 → 2 |
| Audit Completeness | 100% | vs 70% manual |
| Processing Capacity | 10x | Same team size |
| Error Rate | <2% | vs 15% manual |

## 🎯 Closing Points

1. **Scalability**: Handle 10x volume with same team
2. **Consistency**: Deterministic + explainable decisions
3. **Compliance**: 100% audit trail, regulatory ready
4. **Flexibility**: Configurable policies and workflows
5. **Innovation**: watsonx.ai powered, future-ready

## 📝 Follow-up Materials

Provide attendees with:
- Architecture diagram
- ROI calculator
- Integration guide
- Governance framework
- Demo recording link

---

**Remember:** This is a demonstration of capabilities. Production deployment requires proper security, authentication, database integration, and regulatory approval.