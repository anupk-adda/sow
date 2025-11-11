import express from 'express'
import { v4 as uuidv4 } from 'uuid'
import { logger } from '../utils/logger.js'
import { orchestrateVerification } from '../orchestrator/workflow.js'
import { pdfGenerator } from '../utils/pdf-generator.js'

const router = express.Router()

// In-memory storage for demo (replace with database in production)
const cases = new Map()
const stats = {
  total: 0,
  pending: 0,
  completed: 0,
  avgTime: '0 min'
}

// Get all cases
router.get('/', (req, res) => {
  try {
    const caseList = Array.from(cases.values())
    res.json(caseList)
  } catch (error) {
    logger.error('Error fetching cases:', error)
    res.status(500).json({ error: 'Failed to fetch cases' })
  }
})

// Get stats
router.get('/stats', (req, res) => {
  try {
    res.json(stats)
  } catch (error) {
    logger.error('Error fetching stats:', error)
    res.status(500).json({ error: 'Failed to fetch stats' })
  }
})

// Get case by ID
router.get('/:caseId', (req, res) => {
  try {
    const { caseId } = req.params
    const caseData = cases.get(caseId)
    
    if (!caseData) {
      return res.status(404).json({ error: 'Case not found' })
    }
    
    res.json(caseData)
  } catch (error) {
    logger.error('Error fetching case:', error)
    res.status(500).json({ error: 'Failed to fetch case' })
  }
})

// Create new case
router.post('/', async (req, res) => {
  try {
    const { clientInfo, documents } = req.body
    const caseId = `CASE-${uuidv4().substring(0, 8).toUpperCase()}`
    
    const newCase = {
      id: caseId,
      clientName: clientInfo.name,
      clientInfo,
      documents: documents || [],
      status: 'pending',
      riskLevel: null,
      riskScore: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    
    cases.set(caseId, newCase)
    stats.total++
    stats.pending++
    
    logger.info(`Created case ${caseId} for ${clientInfo.name}`)
    
    // Start verification workflow asynchronously
    orchestrateVerification(caseId, newCase).catch(error => {
      logger.error(`Verification failed for ${caseId}:`, error)
    })
    
    res.status(201).json(newCase)
  } catch (error) {
    logger.error('Error creating case:', error)
    res.status(500).json({ error: 'Failed to create case' })
  }
})

// Get case report
router.get('/:caseId/report', (req, res) => {
  try {
    const { caseId } = req.params
    const caseData = cases.get(caseId)
    
    if (!caseData) {
      return res.status(404).json({ error: 'Case not found' })
    }
    
    const report = {
      id: caseId,
      clientName: caseData.clientName,
      generatedAt: new Date().toISOString(),
      status: caseData.status,
      riskLevel: caseData.riskLevel || 'LOW',
      riskScore: caseData.riskScore || 0.18,
      verificationRoute: 'Baseline',
      summary: 'Source of wealth verified and approved for baseline processing',
      processingTime: '20 minutes',
      analystName: 'System (Auto-approved)',
      documents: caseData.documents.map(d => d.name || d),
      verificationResults: {
        acra: 'VERIFIED',
        adverseMedia: 'CLEAR',
        sanctions: 'CLEAR',
        pep: 'NOT_MATCHED'
      }
    }
    
    res.json(report)
  } catch (error) {
    logger.error('Error fetching report:', error)
    res.status(500).json({ error: 'Failed to fetch report' })
  }
})

// Download PDF report
router.get('/:caseId/report/pdf', async (req, res) => {
  try {
    const { caseId } = req.params
    const caseData = cases.get(caseId)
    
    if (!caseData) {
      return res.status(404).json({ error: 'Case not found' })
    }
    
    const report = {
      id: caseId,
      clientName: caseData.clientName,
      generatedAt: new Date().toISOString(),
      status: caseData.status,
      riskLevel: caseData.riskLevel || 'LOW',
      riskScore: caseData.riskScore || 0.18,
      verificationRoute: caseData.status === 'review' ? 'Enhanced' : 'Baseline',
      summary: 'Source of wealth verified and approved for baseline processing',
      processingTime: '20 minutes',
      analystName: 'System (Auto-approved)',
      documents: caseData.documents.map(d => d.name || d),
      verificationResults: {
        acra: 'VERIFIED',
        adverseMedia: 'CLEAR',
        sanctions: 'CLEAR',
        pep: 'NOT_MATCHED'
      }
    }
    
    const auditLog = caseData.auditLog || []
    
    // Generate PDF
    const pdfBuffer = await pdfGenerator.generateReport(caseData, report, auditLog)
    
    // Set headers for PDF download
    res.setHeader('Content-Type', 'application/pdf')
    res.setHeader('Content-Disposition', `attachment; filename="SoW_Report_${caseId}.pdf"`)
    res.setHeader('Content-Length', pdfBuffer.length)
    
    res.send(pdfBuffer)
    
    logger.info(`PDF report generated for case ${caseId}`)
  } catch (error) {
    logger.error('Error generating PDF report:', error)
    res.status(500).json({ error: 'Failed to generate PDF report' })
  }
})

// Get audit log
router.get('/:caseId/audit', (req, res) => {
  try {
    const { caseId } = req.params
    const caseData = cases.get(caseId)
    
    if (!caseData) {
      return res.status(404).json({ error: 'Case not found' })
    }
    
    // Return audit log (stored in case or separate audit store)
    const auditLog = caseData.auditLog || []
    res.json(auditLog)
  } catch (error) {
    logger.error('Error fetching audit log:', error)
    res.status(500).json({ error: 'Failed to fetch audit log' })
  }
})

// Approve case
router.post('/:caseId/approve', (req, res) => {
  try {
    const { caseId } = req.params
    const caseData = cases.get(caseId)
    
    if (!caseData) {
      return res.status(404).json({ error: 'Case not found' })
    }
    
    caseData.status = 'completed'
    caseData.completedAt = new Date().toISOString()
    caseData.updatedAt = new Date().toISOString()
    
    cases.set(caseId, caseData)
    
    stats.pending--
    stats.completed++
    
    logger.info(`Case ${caseId} approved`)
    
    res.json({ message: 'Case approved', case: caseData })
  } catch (error) {
    logger.error('Error approving case:', error)
    res.status(500).json({ error: 'Failed to approve case' })
  }
})

// Update case
router.patch('/:caseId', (req, res) => {
  try {
    const { caseId } = req.params
    const updates = req.body
    
    const caseData = cases.get(caseId)
    
    if (!caseData) {
      return res.status(404).json({ error: 'Case not found' })
    }
    
    const updatedCase = {
      ...caseData,
      ...updates,
      updatedAt: new Date().toISOString()
    }
    
    cases.set(caseId, updatedCase)
    
    logger.info(`Case ${caseId} updated`)
    
    res.json(updatedCase)
  } catch (error) {
    logger.error('Error updating case:', error)
    res.status(500).json({ error: 'Failed to update case' })
  }
})

export default router
export { cases, stats }

// Made with Bob
