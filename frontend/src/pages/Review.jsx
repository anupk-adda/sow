import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { CheckCircle, AlertTriangle, FileText, ExternalLink, Sparkles } from 'lucide-react'
import axios from 'axios'

const Review = () => {
  const { caseId } = useParams()
  const navigate = useNavigate()
  const [caseData, setCaseData] = useState(null)
  const [narrative, setNarrative] = useState(null)
  const [generating, setGenerating] = useState(true)
  const [approving, setApproving] = useState(false)

  useEffect(() => {
    fetchCaseData()
    generateNarrative()
  }, [caseId])

  const fetchCaseData = async () => {
    try {
      const response = await axios.get(`/api/cases/${caseId}`)
      setCaseData(response.data)
    } catch (error) {
      console.error('Error fetching case:', error)
      // Mock data
      setCaseData({
        id: caseId,
        clientName: 'Alexander Chen',
        age: 52,
        residency: 'Singapore',
        occupation: 'Founder & CEO, Pacific Holdings Pte Ltd',
        declaredSoW: 'Sale of equity stake (2021), dividends, rental income, directorship fees',
        riskScore: 0.18,
        riskLevel: 'LOW'
      })
    }
  }

  const generateNarrative = async () => {
    setGenerating(true)
    
    // Simulate watsonx.ai narrative generation
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    setNarrative({
      narrative: `Alexander Chen, a 52-year-old Singapore resident and Founder & CEO of Pacific Holdings Pte Ltd, has declared his source of wealth as proceeds from the sale of an equity stake in 2021, supplemented by dividends, rental income, and directorship fees.

Our verification process has confirmed the following:

1. **Equity Sale (2021)**: Documentation provided includes a Share Purchase Agreement showing the sale of a 35% stake in Pacific Holdings Pte Ltd for SGD 8.5 million. The transaction was properly documented and tax returns for YA2023 reflect the capital gains.

2. **Dividends**: Bank statements from UOB show regular dividend payments totaling SGD 450,000 annually, consistent with the client's shareholding in Pacific Holdings and two other private companies.

3. **Rental Income**: Property records confirm ownership of three commercial properties in Singapore CBD, generating approximately SGD 180,000 annually in rental income.

4. **Directorship Fees**: The client serves on the boards of three companies, with disclosed directorship fees totaling SGD 120,000 annually.

All sources have been cross-verified against external registries (ACRA), tax documentation, and bank statements. No adverse media or sanctions hits were identified.`,
      
      key_evidence: [
        {
          source: 'Share Purchase Agreement',
          snippet: 'Sale of 35% equity stake for SGD 8.5M, completed 15-Mar-2021'
        },
        {
          source: 'Tax Return YA2023',
          snippet: 'Capital gains declared: SGD 8,500,000'
        },
        {
          source: 'UOB Bank Statement',
          snippet: 'Regular dividend payments: SGD 450,000 p.a.'
        },
        {
          source: 'ACRA Registry',
          snippet: 'Pacific Holdings Pte Ltd - Director since 2010'
        }
      ],
      
      risk_label: 'LOW',
      
      gaps: [],
      
      recommended_actions: [
        'Approve for baseline verification pathway',
        'Generate final SoW report',
        'Archive case documentation'
      ],
      
      confidence_0_1: 0.93
    })
    
    setGenerating(false)
  }

  const handleApprove = async () => {
    setApproving(true)
    
    try {
      await axios.post(`/api/cases/${caseId}/approve`)
      
      // Simulate approval process
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      navigate(`/report/${caseId}`)
    } catch (error) {
      console.error('Error approving case:', error)
      // Continue to report anyway for demo
      setTimeout(() => navigate(`/report/${caseId}`), 1500)
    }
  }

  const handleQuery = () => {
    alert('Query functionality would allow analyst to request additional information from client')
  }

  if (!caseData) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Human-in-the-Loop Review</h2>
        <p className="text-gray-600 mt-1">Case ID: {caseId} - {caseData.clientName}</p>
      </div>

      {/* Risk Summary */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Risk Assessment</h3>
            <p className="text-sm text-gray-600 mt-1">Automated risk scoring completed</p>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-2">
              <span className="text-3xl font-bold text-green-600">{caseData.riskScore}</span>
              <span className="badge badge-success text-lg">{caseData.riskLevel}</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">Risk Score (0-1 scale)</p>
          </div>
        </div>
      </div>

      {/* AI-Generated Narrative */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-primary-600" />
            <h3 className="text-lg font-semibold text-gray-900">
              watsonx.ai Generated Narrative
            </h3>
          </div>
          {narrative && (
            <span className="badge badge-info">
              Confidence: {Math.round(narrative.confidence_0_1 * 100)}%
            </span>
          )}
        </div>

        {generating ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Generating narrative with Granite Instruct model...</p>
              <p className="text-sm text-gray-500 mt-2">Analyzing evidence and creating summary</p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="prose max-w-none">
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                {narrative.narrative.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-sm text-gray-700 mb-3 last:mb-0">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Key Evidence */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Key Evidence</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {narrative.key_evidence.map((evidence, index) => (
                  <div key={index} className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                    <p className="text-xs font-medium text-blue-900">{evidence.source}</p>
                    <p className="text-xs text-blue-700 mt-1">{evidence.snippet}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Actions */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Recommended Actions</h4>
              <ul className="space-y-2">
                {narrative.recommended_actions.map((action, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{action}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Gaps (if any) */}
            {narrative.gaps.length > 0 && (
              <div className="mt-6">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Identified Gaps</h4>
                <ul className="space-y-2">
                  {narrative.gaps.map((gap, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <AlertTriangle className="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{gap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Verification Details */}
      {!generating && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Verification Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <div className="flex items-center space-x-2 mb-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-green-900">ACRA Verified</span>
              </div>
              <p className="text-xs text-green-700">Company registration confirmed</p>
            </div>
            
            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <div className="flex items-center space-x-2 mb-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-green-900">No Adverse Media</span>
              </div>
              <p className="text-xs text-green-700">Clean news search results</p>
            </div>
            
            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <div className="flex items-center space-x-2 mb-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-green-900">Sanctions Clear</span>
              </div>
              <p className="text-xs text-green-700">No matches in sanctions lists</p>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      {!generating && (
        <div className="flex justify-end space-x-4">
          <button
            onClick={handleQuery}
            className="btn-secondary"
          >
            Request Clarification
          </button>
          <button
            onClick={handleApprove}
            disabled={approving}
            className="btn-primary disabled:opacity-50"
          >
            {approving ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Approving...
              </>
            ) : (
              'Approve & Generate Report'
            )}
          </button>
        </div>
      )}
    </div>
  )
}

export default Review

// Made with Bob
