import { logger } from '../../orchestrator/src/utils/logger.js'
import crypto from 'crypto'

/**
 * Audit Trail Agent
 * Creates immutable audit logs with hash-chain verification
 */
export class AuditAgent {
  constructor() {
    this.name = 'Audit Trail Agent'
    this.previousHash = null
  }

  logEvent(caseId, event, agent, details) {
    const timestamp = new Date().toISOString()
    
    const logEntry = {
      timestamp,
      caseId,
      event,
      agent,
      details,
      hash: this.calculateHash(timestamp, caseId, event, agent, details),
      previousHash: this.previousHash
    }

    // Update previous hash for chain
    this.previousHash = logEntry.hash

    logger.info(`${this.name}: Logged event ${event} for case ${caseId}`)

    return logEntry
  }

  calculateHash(timestamp, caseId, event, agent, details) {
    const data = `${timestamp}|${caseId}|${event}|${agent}|${details}|${this.previousHash || 'genesis'}`
    return crypto.createHash('sha256').update(data).digest('hex')
  }

  verifyChain(auditLog) {
    logger.info(`${this.name}: Verifying audit chain integrity`)
    
    let previousHash = null
    
    for (let i = 0; i < auditLog.length; i++) {
      const entry = auditLog[i]
      
      // Verify previous hash matches
      if (entry.previousHash !== previousHash) {
        logger.error(`${this.name}: Chain integrity violation at entry ${i}`)
        return {
          valid: false,
          error: `Hash mismatch at entry ${i}`,
          entry
        }
      }

      // Recalculate hash
      const calculatedHash = this.calculateHash(
        entry.timestamp,
        entry.caseId,
        entry.event,
        entry.agent,
        entry.details
      )

      if (calculatedHash !== entry.hash) {
        logger.error(`${this.name}: Hash tampering detected at entry ${i}`)
        return {
          valid: false,
          error: `Hash tampering at entry ${i}`,
          entry
        }
      }

      previousHash = entry.hash
    }

    logger.info(`${this.name}: Audit chain verified successfully`)
    
    return {
      valid: true,
      entries: auditLog.length,
      message: 'Audit trail integrity verified'
    }
  }

  exportAuditLog(auditLog, format = 'json') {
    logger.info(`${this.name}: Exporting audit log in ${format} format`)
    
    if (format === 'json') {
      return JSON.stringify(auditLog, null, 2)
    } else if (format === 'csv') {
      const headers = 'Timestamp,Case ID,Event,Agent,Details,Hash\n'
      const rows = auditLog.map(entry => 
        `${entry.timestamp},${entry.caseId},${entry.event},${entry.agent},"${entry.details}",${entry.hash}`
      ).join('\n')
      return headers + rows
    }
    
    return auditLog
  }

  /**
   * Generate audit report summary
   */
  generateSummary(auditLog) {
    const events = {}
    const agents = {}
    
    auditLog.forEach(entry => {
      events[entry.event] = (events[entry.event] || 0) + 1
      agents[entry.agent] = (agents[entry.agent] || 0) + 1
    })

    return {
      totalEvents: auditLog.length,
      eventBreakdown: events,
      agentActivity: agents,
      startTime: auditLog[0]?.timestamp,
      endTime: auditLog[auditLog.length - 1]?.timestamp,
      duration: this.calculateDuration(auditLog[0]?.timestamp, auditLog[auditLog.length - 1]?.timestamp)
    }
  }

  calculateDuration(start, end) {
    if (!start || !end) return 'N/A'
    
    const diff = new Date(end) - new Date(start)
    const minutes = Math.floor(diff / 60000)
    const seconds = Math.floor((diff % 60000) / 1000)
    
    return `${minutes}m ${seconds}s`
  }
}

// Made with Bob
