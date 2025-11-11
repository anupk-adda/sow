# SoW Verification Demo - Agentic Automation Factory

## Overview

This is a demonstration of an end-to-end **Source of Wealth (SoW) Verification** system powered by IBM watsonx.ai and multi-agent orchestration. The system automates the verification process for high-net-worth clients using intelligent agents that coordinate document processing, risk assessment, external research, and compliance checks.

## 🎯 Key Features

- **Multi-Agent Architecture**: 8 specialized agents working in coordination
- **watsonx.ai Integration**: Granite models for document classification and narrative generation
- **Automated Workflow**: 90% reduction in processing time (6 hours → 20 minutes)
- **Human-in-the-Loop**: Smart routing with analyst review for complex cases
- **Immutable Audit Trail**: Hash-chain verification for compliance
- **Real-time Dashboard**: React-based UI with live progress tracking

## 🏗️ Architecture

```
Frontend (React + Tailwind)
    ↓
Orchestrator (Node.js)
    ↓
Agents (8 specialized micro-workers)
    ↓
watsonx.ai (Granite models)
    ↓
External APIs (ACRA, News, Sanctions)
```

## 📁 Project Structure

```
/sow_demo
├── frontend/              # React UI with Tailwind CSS
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Dashboard, Upload, Verification, Review, Report
│   │   └── utils/        # Helper functions
│   └── package.json
├── orchestrator/         # Node.js orchestration server
│   ├── src/
│   │   ├── routes/       # API endpoints
│   │   ├── orchestrator/ # Workflow coordination
│   │   └── utils/        # Logger, helpers
│   └── package.json
├── agents/               # Individual agent modules
│   ├── document-intake/  # Document classification
│   ├── idp/             # Entity extraction
│   ├── risk/            # Risk assessment
│   ├── research/        # External verification
│   ├── routing/         # Pathway determination
│   ├── compliance/      # Policy validation
│   ├── report/          # Report generation
│   └── audit/           # Audit trail
├── prompts/             # watsonx.ai prompt templates
│   ├── sow_narrative.json
│   └── document_classifier.json
├── data/                # Synthetic data and mocks
│   ├── documents/       # Sample documents
│   └── registry-mocks/  # Mock API responses
├── governance/          # Policies and configurations
│   └── routing_policy.yaml
└── tests/               # Test cases
```

## 🚀 Quick Start

### Prerequisites

- Node.js >= 20.0.0
- npm >= 10.0.0
- IBM watsonx.ai account (optional for demo)

### Installation

1. **Clone and install dependencies:**

```bash
# Install root dependencies
npm install

# Install all workspace dependencies
npm run install:all
```

2. **Configure environment variables:**

```bash
# Copy example env file
cp orchestrator/.env.example orchestrator/.env

# Edit with your credentials (optional for demo)
# The demo works with mock data without watsonx.ai credentials
```

3. **Start the application:**

```bash
# Start both frontend and orchestrator
npm run dev

# Or start individually:
npm run dev:frontend  # Frontend on http://localhost:3000
npm run dev:orchestrator  # Backend on http://localhost:4000
```

4. **Access the application:**

Open your browser to `http://localhost:3000`

## 🎬 Demo Scenario

The demo includes a pre-configured case for **Alexander Chen**, a 52-year-old Singapore resident:

- **Client**: Alexander Chen
- **Occupation**: Founder & CEO, Pacific Holdings Pte Ltd
- **Declared SoW**: Sale of equity stake (2021), dividends, rental income, directorship fees
- **Documents**: Tax Return, Bank Statement, Share Purchase Agreement, Trust Deed, Property Record
- **Expected Result**: Baseline verification (Low Risk)

## 📊 Demo Flow

1. **Upload Documents** → Auto-classification with confidence scores
2. **Verification Dashboard** → Watch agents process in real-time
3. **External Research** → ACRA, news, sanctions checks
4. **Risk Assessment** → Automated scoring and routing
5. **HITL Review** → watsonx.ai generated narrative
6. **Final Report** → Downloadable PDF with audit trail

## 🤖 Agents

| Agent | Purpose | Technology |
|-------|---------|------------|
| Document Intake | Classify and extract metadata | Rule-based + ML |
| IDP Agent | Extract entities from PDFs | watsonx.ai Granite |
| Risk Agent | Calculate risk scores | Rule engine |
| Research Agent | Query external sources | API integration |
| Routing Agent | Determine pathway | Policy engine |
| Compliance Agent | Validate policies | Rule engine |
| Report Agent | Generate narratives | watsonx.ai Granite |
| Audit Agent | Immutable logging | Hash-chain |

## 📈 Performance Metrics

| Metric | Manual | Agentic | Improvement |
|--------|--------|---------|-------------|
| Processing Time | 6 hours | 20 min | -90% |
| Manual Touchpoints | 12 | 2 | -83% |
| Audit Completeness | 70% | 100% | +30% |
| Risk Consistency | Subjective | Deterministic | ✅ |

## 🔧 Configuration

### Routing Policy

Edit `governance/routing_policy.yaml` to customize:
- Risk thresholds
- Enhanced verification triggers
- Approval workflows
- SLA targets

### Prompt Templates

Customize watsonx.ai prompts in `prompts/`:
- `sow_narrative.json` - Narrative generation
- `document_classifier.json` - Document classification

## 🧪 Testing

```bash
# Run all tests
npm test

# Run frontend tests
npm run test:frontend

# Run orchestrator tests
npm run test:orchestrator
```

## 📝 API Endpoints

### Cases
- `GET /api/cases` - List all cases
- `POST /api/cases` - Create new case
- `GET /api/cases/:id` - Get case details
- `GET /api/cases/:id/report` - Get case report
- `GET /api/cases/:id/audit` - Get audit log
- `POST /api/cases/:id/approve` - Approve case

### Health
- `GET /health` - Service health check

## 🔐 Security & Compliance

- **PII Redaction**: Automatic PII detection and redaction
- **Audit Trail**: Immutable hash-chain logging
- **Guardrails**: watsonx.governance integration
- **Data Retention**: 7-year compliance retention
- **Access Control**: Role-based permissions (production)

## 🌐 watsonx.ai Integration

The demo uses IBM watsonx.ai Granite models:

- **Granite Instruct v3**: Narrative generation, reasoning
- **Granite Small**: Classification, entity extraction

To enable watsonx.ai:
1. Set `WATSONX_API_KEY` in `.env`
2. Set `WATSONX_PROJECT_ID` in `.env`
3. Restart orchestrator

## 📦 Production Deployment

For production deployment:

1. **Database**: Replace in-memory storage with PostgreSQL
2. **Authentication**: Implement OAuth/SAML
3. **File Storage**: Use S3 or similar for documents
4. **Monitoring**: Add APM and logging (DataDog, New Relic)
5. **Scaling**: Deploy with Kubernetes
6. **APIs**: Connect real ACRA, sanctions, news APIs

## 🤝 Contributing

This is a demonstration project. For production use:
- Implement proper error handling
- Add comprehensive test coverage
- Secure API endpoints
- Add rate limiting
- Implement proper authentication

## 📄 License

This demo is for illustration purposes only. All data is synthetic.

## 🆘 Support

For questions or issues:
- Review the demo specification: `sow_demo_spec.md`
- Check agent implementations in `agents/`
- Review orchestrator workflow in `orchestrator/src/orchestrator/workflow.js`

## 🎓 Learning Resources

- [IBM watsonx.ai Documentation](https://www.ibm.com/docs/en/watsonx-as-a-service)
- [Granite Models](https://www.ibm.com/granite)
- [Multi-Agent Systems](https://en.wikipedia.org/wiki/Multi-agent_system)

---

**Built with ❤️ using IBM watsonx.ai and modern web technologies**