import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Download, FileText, CheckCircle, Shield, Clock, Eye } from 'lucide-react'
import axios from 'axios'

const Report = () => {
  const { caseId } = useParams()
  const navigate = useNavigate()
  const [report, setReport] = useState(null)
  const [auditLog, setAuditLog] = useState([])
  const [showAuditLog, setShowAuditLog] = useState(false)

  useEffect(() => {
    fetchReport()
    fetchAuditLog()
  }, [caseId])

  const fetchReport = async () => {
    try {
      const response = await axios.get(`/api/cases/${caseId}/report`)
      setReport(response.data)
    } catch (error) {
      console.error('Error fetching report:', error)
      // Mock data
      setReport({
        id: caseId,
        clientName: 'Alexander Chen',
        generatedAt: new Date().toISOString(),
        status: 'APPROVED',
        riskLevel: 'LOW',
        riskScore: 0.18,
        verificationRoute: 'Baseline',
        summary: 'Source of wealth verified and approved for baseline processing',
        processingTime: '20 minutes',
        analystName: 'System (Auto-approved)',
        documents: [
          'Tax Return YA2023.pdf',
          'UOB Bank Statement.pdf',
          'Share Purchase Agreement.pdf',
          'Trust Deed.pdf',
          'Property Record.pdf'
        ],
        verificationResults: {
          acra: 'VERIFIED',
          adverseMedia: 'CLEAR',
          sanctions: 'CLEAR',
          pep: 'NOT_MATCHED'
        }
      })
    }
  }

  const fetchAuditLog = async () => {
    try {
      const response = await axios.get(`/api/cases/${caseId}/audit`)
      setAuditLog(response.data)
    } catch (error) {
      console.error('Error fetching audit log:', error)
      // Mock data
      setAuditLog([
        {
          timestamp: '2024-01-15T10:30:00Z',
          event: 'CASE_CREATED',
          agent: 'System',
          details: 'Case initiated for Alexander Chen'
        },
        {
          timestamp: '2024-01-15T10:30:15Z',
          event: 'DOCUMENTS_UPLOADED',
          agent: 'Document Intake Agent',
          details: '5 documents uploaded and classified'
        },
        {
          timestamp: '2024-01-15T10:32:00Z',
          event: 'ENTITIES_EXTRACTED',
          agent: 'IDP Agent',
          details: 'Extracted 47 entities using watsonx.ai'
        },
        {
          timestamp: '2024-01-15T10:35:00Z',
          event: 'RISK_ASSESSED',
          agent: 'Preliminary Risk Agent',
          details: 'Risk score calculated: 0.18 (LOW)'
        },
        {
          timestamp: '2024-01-15T10:38:00Z',
          event: 'EXTERNAL_RESEARCH',
          agent: 'Research Orchestration Agent',
          details: 'ACRA, news, and sanctions checks completed'
        },
        {
          timestamp: '2024-01-15T10:40:00Z',
          event: 'ROUTE_DETERMINED',
          agent: 'SoW Routing Agent',
          details: 'Baseline verification pathway selected'
        },
        {
          timestamp: '2024-01-15T10:42:00Z',
          event: 'COMPLIANCE_CHECK',
          agent: 'Compliance Check Agent',
          details: 'All policy validations passed'
        },
        {
          timestamp: '2024-01-15T10:45:00Z',
          event: 'NARRATIVE_GENERATED',
          agent: 'Report Generation Agent',
          details: 'watsonx.ai narrative generated (93% confidence)'
        },
        {
          timestamp: '2024-01-15T10:48:00Z',
          event: 'HITL_REVIEW',
          agent: 'HITL Agent',
          details: 'Auto-approved based on baseline criteria'
        },
        {
          timestamp: '2024-01-15T10:50:00Z',
          event: 'REPORT_GENERATED',
          agent: 'Report Generation Agent',
          details: 'Final SoW report generated'
        }
      ])
    }
  }

  const handleDownloadReport = async () => {
    try {
      const response = await axios.get(`/api/cases/${caseId}/report/pdf`, {
        responseType: 'blob'
      })
      
      // Create a blob URL and trigger download
      const blob = new Blob([response.data], { type: 'application/pdf' })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `SoW_Report_${caseId}.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Error downloading PDF:', error)
      alert('Error downloading PDF report. Please try again.')
    }
  }

  const handleDownloadAuditLog = () => {
    // Export audit log as JSON
    const dataStr = JSON.stringify(auditLog, null, 2)
    const blob = new Blob([dataStr], { type: 'application/json' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `Audit_Log_${caseId}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
  }

  if (!report) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">SoW Verification Report</h2>
          <p className="text-gray-600 mt-1">Case ID: {caseId} - {report.clientName}</p>
        </div>
        <button onClick={handleDownloadReport} className="btn-primary">
          <Download className="w-4 h-4 mr-2" />
          Download Report
        </button>
      </div>

      {/* Status Banner */}
      <div className="card bg-green-50 border-green-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-8 h-8 text-green-600" />
            <div>
              <h3 className="text-lg font-semibold text-green-900">Verification Complete</h3>
              <p className="text-sm text-green-700 mt-1">
                Case approved and ready for onboarding
              </p>
            </div>
          </div>
          <div className="text-right">
            <span className="badge badge-success text-lg">{report.status}</span>
            <p className="text-xs text-green-700 mt-1">
              Generated: {new Date(report.generatedAt).toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Executive Summary */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Executive Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Client Name</p>
                <p className="text-base font-medium text-gray-900">{report.clientName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Risk Level</p>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="badge badge-success">{report.riskLevel}</span>
                  <span className="text-sm text-gray-600">Score: {report.riskScore}</span>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600">Verification Route</p>
                <p className="text-base font-medium text-gray-900">{report.verificationRoute}</p>
              </div>
            </div>
          </div>
          <div>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Processing Time</p>
                <p className="text-base font-medium text-gray-900">{report.processingTime}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Reviewed By</p>
                <p className="text-base font-medium text-gray-900">{report.analystName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Documents Verified</p>
                <p className="text-base font-medium text-gray-900">{report.documents.length} files</p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-600 mb-2">Summary</p>
          <p className="text-base text-gray-900">{report.summary}</p>
        </div>
      </div>

      {/* Verification Results */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Verification Results</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">ACRA Registry</p>
                <p className="text-xs text-green-700 mt-1">Company registration verified</p>
              </div>
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
          
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Adverse Media</p>
                <p className="text-xs text-green-700 mt-1">No adverse findings</p>
              </div>
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
          
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">Sanctions Screening</p>
                <p className="text-xs text-green-700 mt-1">No matches found</p>
              </div>
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
          
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-900">PEP Screening</p>
                <p className="text-xs text-green-700 mt-1">Not a politically exposed person</p>
              </div>
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Documents Reviewed */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Documents Reviewed</h3>
        <div className="space-y-2">
          {report.documents.map((doc, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <FileText className="w-5 h-5 text-gray-400" />
                <span className="text-sm text-gray-900">{doc}</span>
              </div>
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
          ))}
        </div>
      </div>

      {/* Audit Trail */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-primary-600" />
            <h3 className="text-lg font-semibold text-gray-900">Audit Trail</h3>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setShowAuditLog(!showAuditLog)}
              className="btn-secondary text-sm"
            >
              <Eye className="w-4 h-4 mr-1" />
              {showAuditLog ? 'Hide' : 'View'} Log
            </button>
            <button onClick={handleDownloadAuditLog} className="btn-secondary text-sm">
              <Download className="w-4 h-4 mr-1" />
              Export
            </button>
          </div>
        </div>

        {showAuditLog && (
          <div className="mt-4 space-y-2 max-h-96 overflow-y-auto">
            {auditLog.map((entry, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg text-sm">
                <Clock className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900">{entry.event}</span>
                    <span className="text-xs text-gray-500">
                      {new Date(entry.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-gray-600 mt-1">{entry.details}</p>
                  <p className="text-xs text-gray-500 mt-1">Agent: {entry.agent}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {!showAuditLog && (
          <div className="text-center py-4 text-gray-500 text-sm">
            Click "View Log" to see complete audit trail with {auditLog.length} events
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex justify-between items-center">
        <button
          onClick={() => navigate('/')}
          className="btn-secondary"
        >
          Back to Dashboard
        </button>
        <div className="text-sm text-gray-500">
          Report generated by watsonx.ai Agentic Automation Factory
        </div>
      </div>
    </div>
  )
}

export default Report

// Made with Bob
