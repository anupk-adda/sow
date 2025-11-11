import { logger } from './logger.js'

/**
 * Mock watsonx.ai client for demo purposes
 * In production, replace with actual IBM watsonx.ai SDK
 */
export class WatsonXMock {
  constructor(config = {}) {
    this.apiKey = config.apiKey || process.env.WATSONX_API_KEY
    this.projectId = config.projectId || process.env.WATSONX_PROJECT_ID
    this.url = config.url || process.env.WATSONX_URL
    
    logger.info('WatsonX Mock initialized (demo mode)')
  }

  /**
   * Mock text generation
   */
  async generate(params) {
    const { model, prompt, parameters = {} } = params
    
    logger.info(`WatsonX Mock: Generating with model ${model}`)
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Return mock response based on prompt type
    if (prompt.includes('classify') || prompt.includes('document')) {
      return this.mockClassification()
    } else if (prompt.includes('narrative') || prompt.includes('Source of Wealth')) {
      return this.mockNarrative()
    } else if (prompt.includes('extract') || prompt.includes('entities')) {
      return this.mockEntityExtraction()
    }
    
    return {
      generated_text: 'Mock response from watsonx.ai',
      model_id: model,
      created_at: new Date().toISOString()
    }
  }

  mockClassification() {
    return {
      generated_text: JSON.stringify({
        type: 'TAX_RETURN',
        confidence_0_1: 0.97,
        reasoning: 'Document name indicates tax return'
      }),
      model_id: 'granite-small',
      created_at: new Date().toISOString()
    }
  }

  mockNarrative() {
    return {
      generated_text: JSON.stringify({
        narrative: 'Alexander Chen, a 52-year-old Singapore resident and Founder & CEO of Pacific Holdings Pte Ltd, has declared his source of wealth as proceeds from the sale of an equity stake in 2021, supplemented by dividends, rental income, and directorship fees. All sources have been cross-verified against external registries, tax documentation, and bank statements.',
        key_evidence: [
          { source: 'Share Purchase Agreement', snippet: 'Sale of 35% equity stake for SGD 8.5M' },
          { source: 'Tax Return YA2023', snippet: 'Capital gains declared: SGD 8,500,000' }
        ],
        risk_label: 'LOW',
        gaps: [],
        recommended_actions: ['Approve for baseline verification pathway'],
        confidence_0_1: 0.93
      }),
      model_id: 'granite-instruct-v3',
      created_at: new Date().toISOString()
    }
  }

  mockEntityExtraction() {
    return {
      generated_text: JSON.stringify({
        entities: [
          { type: 'PERSON', value: 'Alexander Chen', confidence: 0.99 },
          { type: 'COMPANY', value: 'Pacific Holdings Pte Ltd', confidence: 0.98 },
          { type: 'AMOUNT', value: 'SGD 8,500,000', confidence: 0.97 }
        ]
      }),
      model_id: 'granite-small',
      created_at: new Date().toISOString()
    }
  }

  /**
   * Check if watsonx.ai is configured
   */
  isConfigured() {
    return !!(this.apiKey && this.projectId)
  }

  /**
   * Get configuration status
   */
  getStatus() {
    return {
      configured: this.isConfigured(),
      mode: 'mock',
      message: 'Using mock responses for demo. Configure WATSONX_API_KEY to use real API.'
    }
  }
}

// Export singleton instance
export const watsonx = new WatsonXMock()

// Made with Bob
