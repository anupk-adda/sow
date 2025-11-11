# Agentic Automation Factory – Source of Wealth (SoW) Verification Demo
### Demo Spec v1.0  |  Platform: IBM watsonx.ai  |  Bank: Citi Private Bank (synthetic data)

## 1. Objective
Simulate an end-to-end “Source of Wealth” verification process for high-net-worth clients using a multi-agent, watsonx-powered orchestration.  
Showcase: document ingestion → data extraction → research → routing → HITL review → report generation → audit trail.

## 2. Demo Scenario (Synthetic Data)
| Field | Example |
|-------|----------|
| **Client Name** | Alexander Chen |
| **Age / Residency** | 52 / Singapore |
| **Occupation** | Founder & CEO, Pacific Holdings Pte Ltd |
| **Declared SoW** | Sale of equity stake (2021), dividends, rental income, directorship fees |
| **Documents** | Tax Return (YA2023), Bank Statement (UOB), Share Purchase Agreement, Trust Deed, Property Record |
| **Risk Level (expected)** | Baseline / Low Risk |

## 3. Architecture Overview
Frontend (React + Tailwind) → Orchestrator (Node.js / LangGraph)
   ↳ Agents (micro-workers)
       ↳ watsonx.ai Granite models (LLM calls)
       ↳ External APIs (ACRA, news, sanctions)
   ↳ watsonx.data / Postgres (case store)
   ↳ watsonx.governance (guardrails, lineage)

## 4. Key Agents
| Agent | Role | Trigger | Output |
|--------|------|---------|---------|
| Document Intake Agent | Classify docs & metadata | File upload | JSON manifest |
| IDP Agent | Extract entities from PDFs | Intake complete | Entity list |
| Preliminary Risk Agent | Apply rules | Entities ready | Risk score |
| Research Orchestration Agent | Query registries/news | Risk check | Verification summary |
| SoW Routing Agent | Determine route | Research done | Baseline/Enhanced |
| HITL Agent | Analyst review | Escalated | Approval/Query |
| Compliance Check Agent | Policy validation | Approved | Pass/Fail |
| Report Generation Agent | Compile SoW report | Completed | PDF + JSON |
| Audit Trail Agent | Immutable log | All events | Hash-chain log |

## 5. LLM Binding (watsonx.ai)
**Models**
- Granite Instruct (v3) → narratives & HITL drafts  
- Granite Small → classification & gap detection

**Guardrails**
- watsonx.governance policies `compliance-default`
- PII redaction + jailbreak filters  
- Prompt versioning and approval gates

## 6. Prompt Templates
### A. SoW Narrative
{
 "system": "You are a compliance analyst. Be factual and concise.",
 "user": {
  "client": "{{client_name}}",
  "declared_sow": "{{declared_sow}}",
  "evidence": "{{evidence_list}}",
  "findings": "{{research_findings}}",
  "risk": "{{risk_summary}}"
 }
}

Expected return (JSON):
{
 "narrative": "...",
 "key_evidence": [{"source":"...","snippet":"..."}],
 "risk_label":"LOW|MEDIUM|HIGH",
 "gaps":["..."],
 "recommended_actions":["..."],
 "confidence_0_1":0.93
}

### B. Document Classifier
{"type":"TAX_RETURN|BANK_STATEMENT|TRUST_DEED|SHARE_SALE_AGREEMENT|OTHER","confidence_0_1":0.97}

## 7. Routing Policy (YAML)
baseline_threshold:
  risk_score_max: 0.25
  adverse_media_hits: 0
enhance_on:
  - doc_mismatch > 1
  - pep_match: true
actions:
  baseline: ["auto-approve","generate-report"]
  enhanced: ["HITL_review","client_query","re-evaluate"]

## 8. Pseudo-Code Snippet
from ibm_watsonx_ai import Model, Guardrails
from audit import log_event

granite = Model(name="granite-instruct", parameters={"max_new_tokens":600,"temperature":0.2})

def generate_sow_narrative(payload):
    prompt = render_prompt("sow_narrative", payload)
    with Guardrails(profile="compliance-default"):
        result = granite.generate(prompt)
    log_event("LLM_NARRATIVE", input=payload, output=result.json)
    return result.json

## 9. UI Flow (React Simulation)
1. Upload Documents → progress bar + auto classification  
2. Verification Dashboard → ACRA/news/sanctions cards  
3. Routing Graph → Baseline or Enhanced path animation  
4. HITL Panel → discrepancy summary + Approve/Clarify  
5. Report Page → Download “Agentic SoW Report v1.0”

## 10. KPIs (Goal)
| Metric | Manual | Agentic | Δ |
|--------|--------|----------|---|
| Avg Processing Time | 6 h | 20 min | –90% |
| Manual Touchpoints | 12 | 2 | –83% |
| Audit Completeness | 70% | 100% | ✅ |
| Risk Consistency | Subjective | Deterministic + LLM Explainable | ✅ |

## 11. Demo Script
1. Upload 5 synthetic docs → watch auto-classification.  
2. Show extracted fields and registry hits.  
3. Trigger “Generate Narrative” → watsonx.ai JSON appears.  
4. Analyst approves in HITL panel.  
5. Download final report + audit log view.

## 12. Extensions
- Connect CRM (Temenos/Salesforce) for case initiation.  
- Add Generative Narrative Builder Agent for multi-language summaries.  
- Integrate Governance Dashboard to monitor model drift and bias.

## 13. Repo Structure (Suggested)
/sow_demo
  ├── frontend/           # React UI
  ├── orchestrator/       # Node.js / LangGraph scripts
  ├── agents/             # individual agent modules
  ├── prompts/            # watsonx prompt templates
  ├── data/               # synthetic docs & registry mocks
  ├── governance/         # policies & audit schemas
  └── tests/              # synthetic case tests

## 14. Dependencies
- Node.js >= 20
- Python >= 3.10 (for watsonx SDK)
- ibm-watsonx-ai SDK (≥ 1.2)
- PostgreSQL / Elasticsearch
- React + Tailwind + D3.js
- LangGraph or CrewAI for orchestration

## 15. License / Disclaimer
All data in this demo is synthetic and for illustration only.  
No real Citi client or financial data is used.
