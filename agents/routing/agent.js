import { logger } from '../../orchestrator/src/utils/logger.js'

/**
 * SoW Routing Agent
 * Determines verification pathway based on risk and research results
 */
export class RoutingAgent {
  constructor() {
    this.name = 'SoW Routing Agent'
    this.policy = {
      baseline_threshold: {
        risk_score_max: 0.25,
        adverse_media_hits: 0
      },
      enhance_on: [
        'doc_mismatch',
        'pep_match',
        'sanctions_match',
        'high_risk_score'
      ]
    }
  }

  async determineRoute(caseData, riskResult, researchResult) {
    logger.info(`${this.name}: Determining verification route`)
    
    const triggers = []
    let pathway = 'Baseline'

    // Check risk score
    if (riskResult.score > this.policy.baseline_threshold.risk_score_max) {
      triggers.push('Risk score exceeds baseline threshold')
      pathway = 'Enhanced'
    }

    // Check adverse media
    if (researchResult.adverseMedia.hits > this.policy.baseline_threshold.adverse_media_hits) {
      triggers.push('Adverse media hits detected')
      pathway = 'Enhanced'
    }

    // Check PEP status
    if (researchResult.pep.isPEP) {
      triggers.push('PEP identified')
      pathway = 'Enhanced'
    }

    // Check sanctions
    if (researchResult.sanctions.matches > 0) {
      triggers.push('Sanctions match found')
      pathway = 'Enhanced'
    }

    // Check ACRA verification
    if (researchResult.acra.status !== 'VERIFIED') {
      triggers.push('ACRA verification failed')
      pathway = 'Enhanced'
    }

    const result = {
      pathway,
      triggers,
      actions: this.getActions(pathway),
      reasoning: this.generateReasoning(pathway, triggers),
      timestamp: new Date().toISOString()
    }

    logger.info(`${this.name}: Route determined - ${pathway} (${triggers.length} triggers)`)

    return result
  }

  getActions(pathway) {
    const actions = {
      'Baseline': [
        'auto-approve',
        'generate-report',
        'archive-case'
      ],
      'Enhanced': [
        'HITL_review',
        'client_query',
        're-evaluate',
        'senior_approval'
      ]
    }
    return actions[pathway] || []
  }

  generateReasoning(pathway, triggers) {
    if (pathway === 'Baseline') {
      return 'Case meets all criteria for baseline verification. Risk score is low, no adverse findings, and all external checks passed. Proceeding with automated approval.'
    } else {
      return `Case requires enhanced due diligence due to: ${triggers.join(', ')}. Manual review and additional verification steps are required.`
    }
  }

  /**
   * Load routing policy from configuration
   */
  loadPolicy(policyConfig) {
    this.policy = { ...this.policy, ...policyConfig }
    logger.info(`${this.name}: Policy updated`)
  }
}

// Made with Bob
