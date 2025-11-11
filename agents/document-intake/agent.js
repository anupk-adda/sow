import { logger } from '../../orchestrator/src/utils/logger.js'

/**
 * Document Intake Agent
 * Classifies documents and extracts metadata
 */
export class DocumentIntakeAgent {
  constructor() {
    this.name = 'Document Intake Agent'
  }

  async process(caseData) {
    logger.info(`${this.name}: Processing ${caseData.documents.length} documents`)
    
    // Simulate document classification
    const classifiedDocs = caseData.documents.map(doc => {
      const classification = this.classifyDocument(doc.name || doc)
      return {
        ...doc,
        type: classification.type,
        confidence: classification.confidence,
        metadata: {
          pages: Math.floor(Math.random() * 20) + 1,
          size: Math.floor(Math.random() * 5000000) + 100000,
          format: 'PDF'
        }
      }
    })

    return {
      success: true,
      documents: classifiedDocs,
      manifest: {
        totalDocuments: classifiedDocs.length,
        classifications: this.getClassificationSummary(classifiedDocs)
      }
    }
  }

  classifyDocument(filename) {
    // Simple rule-based classification (in production, use ML model)
    const name = filename.toLowerCase()
    
    if (name.includes('tax') || name.includes('return')) {
      return { type: 'TAX_RETURN', confidence: 0.97 }
    } else if (name.includes('bank') || name.includes('statement')) {
      return { type: 'BANK_STATEMENT', confidence: 0.95 }
    } else if (name.includes('share') || name.includes('purchase') || name.includes('agreement')) {
      return { type: 'SHARE_SALE_AGREEMENT', confidence: 0.92 }
    } else if (name.includes('trust') || name.includes('deed')) {
      return { type: 'TRUST_DEED', confidence: 0.89 }
    } else if (name.includes('property') || name.includes('record')) {
      return { type: 'PROPERTY_RECORD', confidence: 0.94 }
    } else {
      return { type: 'OTHER', confidence: 0.70 }
    }
  }

  getClassificationSummary(documents) {
    const summary = {}
    documents.forEach(doc => {
      summary[doc.type] = (summary[doc.type] || 0) + 1
    })
    return summary
  }
}

// Made with Bob
