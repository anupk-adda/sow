import { logger } from '../../orchestrator/src/utils/logger.js'

/**
 * Preliminary Risk Agent
 * Applies risk rules and calculates risk score
 */
export class RiskAgent {
  constructor() {
    this.name = 'Preliminary Risk Agent'
    this.riskRules = {
      highValueTransaction: { threshold: 10000000, weight: 0.3 },
      multipleSourcesOfWealth: { threshold: 3, weight: 0.1 },
      internationalTransactions: { weight: 0.2 },
      complexStructures: { weight: 0.15 },
      industryRisk: { weight: 0.15 },
      geographicRisk: { weight: 0.1 }
    }
  }

  async assess(caseData, entities) {
    logger.info(`${this.name}: Assessing risk for ${caseData.clientName}`)
    
    let riskScore = 0
    const riskFactors = []

    // Check for high-value transactions
    const amounts = entities.filter(e => e.type === 'AMOUNT')
    const maxAmount = this.extractMaxAmount(amounts)
    
    if (maxAmount > this.riskRules.highValueTransaction.threshold) {
      riskScore += this.riskRules.highValueTransaction.weight * 0.5
      riskFactors.push('High-value transaction detected')
    }

    // Check for multiple sources of wealth
    const declaredSources = caseData.clientInfo.declaredSoW.split(',').length
    if (declaredSources >= this.riskRules.multipleSourcesOfWealth.threshold) {
      riskScore += this.riskRules.multipleSourcesOfWealth.weight * 0.3
      riskFactors.push('Multiple sources of wealth')
    }

    // Industry risk (low for established business)
    riskScore += this.riskRules.industryRisk.weight * 0.2

    // Geographic risk (Singapore - low risk)
    riskScore += this.riskRules.geographicRisk.weight * 0.1

    // Determine risk level
    const level = this.determineRiskLevel(riskScore)

    const result = {
      score: parseFloat(riskScore.toFixed(2)),
      level,
      factors: riskFactors,
      recommendation: this.getRecommendation(level),
      timestamp: new Date().toISOString()
    }

    logger.info(`${this.name}: Risk assessment complete - Score: ${result.score}, Level: ${result.level}`)

    return result
  }

  extractMaxAmount(amounts) {
    if (amounts.length === 0) return 0
    
    const values = amounts.map(a => {
      const numStr = a.value.replace(/[^0-9.]/g, '')
      return parseFloat(numStr) || 0
    })
    
    return Math.max(...values)
  }

  determineRiskLevel(score) {
    if (score <= 0.25) return 'LOW'
    if (score <= 0.60) return 'MEDIUM'
    return 'HIGH'
  }

  getRecommendation(level) {
    const recommendations = {
      'LOW': 'Proceed with baseline verification',
      'MEDIUM': 'Enhanced due diligence recommended',
      'HIGH': 'Comprehensive investigation required'
    }
    return recommendations[level]
  }
}

// Made with Bob
