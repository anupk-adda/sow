import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { CheckCircle, Clock, AlertCircle, ExternalLink, Loader } from 'lucide-react'
import axios from 'axios'

const Verification = () => {
  const { caseId } = useParams()
  const navigate = useNavigate()
  const [caseData, setCaseData] = useState(null)
  const [verificationSteps, setVerificationSteps] = useState([])
  const [currentStep, setCurrentStep] = useState(0)
  const [processing, setProcessing] = useState(true)

  useEffect(() => {
    fetchCaseData()
    startVerification()
  }, [caseId])

  const fetchCaseData = async () => {
    try {
      const response = await axios.get(`/api/cases/${caseId}`)
      setCaseData(response.data)
    } catch (error) {
      console.error('Error fetching case:', error)
      // Mock data for demo
      setCaseData({
        id: caseId,
        clientName: 'Alexander Chen',
        declaredSoW: 'Sale of equity stake (2021), dividends, rental income, directorship fees',
        documents: [
          { type: 'TAX_RETURN', name: 'Tax Return YA2023.pdf' },
          { type: 'BANK_STATEMENT', name: 'UOB Statement.pdf' },
          { type: 'SHARE_SALE_AGREEMENT', name: 'Share Purchase Agreement.pdf' },
          { type: 'TRUST_DEED', name: 'Trust Deed.pdf' },
          { type: 'PROPERTY_RECORD', name: 'Property Record.pdf' }
        ]
      })
    }
  }

  const startVerification = async () => {
    const steps = [
      {
        id: 1,
        name: 'Document Intake',
        agent: 'Document Intake Agent',
        status: 'pending',
        description: 'Classifying documents and extracting metadata'
      },
      {
        id: 2,
        name: 'Data Extraction',
        agent: 'IDP Agent',
        status: 'pending',
        description: 'Extracting entities from PDFs using watsonx.ai'
      },
      {
        id: 3,
        name: 'Preliminary Risk Assessment',
        agent: 'Preliminary Risk Agent',
        status: 'pending',
        description: 'Applying risk rules and scoring'
      },
      {
        id: 4,
        name: 'External Research',
        agent: 'Research Orchestration Agent',
        status: 'pending',
        description: 'Querying ACRA, news sources, and sanctions lists'
      },
      {
        id: 5,
        name: 'Route Determination',
        agent: 'SoW Routing Agent',
        status: 'pending',
        description: 'Determining verification pathway'
      },
      {
        id: 6,
        name: 'Compliance Check',
        agent: 'Compliance Check Agent',
        status: 'pending',
        description: 'Validating against policies'
      }
    ]

    setVerificationSteps(steps)

    // Simulate step-by-step processing
    for (let i = 0; i < steps.length; i++) {
      setCurrentStep(i)
      setVerificationSteps(prev => {
        const updated = [...prev]
        updated[i] = { ...updated[i], status: 'processing' }
        return updated
      })

      await new Promise(resolve => setTimeout(resolve, 2000))

      setVerificationSteps(prev => {
        const updated = [...prev]
        updated[i] = { ...updated[i], status: 'completed' }
        return updated
      })
    }

    setProcessing(false)
    
    // Navigate to review after completion
    setTimeout(() => {
      navigate(`/review/${caseId}`)
    }, 1500)
  }

  const getStepIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-6 h-6 text-green-600" />
      case 'processing':
        return <Loader className="w-6 h-6 text-blue-600 animate-spin" />
      default:
        return <Clock className="w-6 h-6 text-gray-400" />
    }
  }

  const getStepColor = (status) => {
    switch (status) {
      case 'completed':
        return 'border-green-600 bg-green-50'
      case 'processing':
        return 'border-blue-600 bg-blue-50'
      default:
        return 'border-gray-300 bg-white'
    }
  }

  if (!caseData) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader className="w-8 h-8 text-primary-600 animate-spin" />
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Verification in Progress</h2>
        <p className="text-gray-600 mt-1">Case ID: {caseId} - {caseData.clientName}</p>
      </div>

      {/* Case Summary */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Case Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Client Name</p>
            <p className="text-base font-medium text-gray-900 mt-1">{caseData.clientName}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Documents Uploaded</p>
            <p className="text-base font-medium text-gray-900 mt-1">{caseData.documents.length} files</p>
          </div>
          <div className="md:col-span-2">
            <p className="text-sm text-gray-600">Declared Source of Wealth</p>
            <p className="text-base font-medium text-gray-900 mt-1">{caseData.declaredSoW}</p>
          </div>
        </div>
      </div>

      {/* Verification Steps */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Agentic Verification Pipeline</h3>
        <div className="space-y-4">
          {verificationSteps.map((step, index) => (
            <div
              key={step.id}
              className={`border-2 rounded-lg p-4 transition-all ${getStepColor(step.status)}`}
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  {getStepIcon(step.status)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-semibold text-gray-900">
                      {step.name}
                    </h4>
                    {step.status === 'completed' && (
                      <span className="badge badge-success">Completed</span>
                    )}
                    {step.status === 'processing' && (
                      <span className="badge badge-info">Processing...</span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                  <p className="text-xs text-gray-500 mt-2">
                    <span className="font-medium">Agent:</span> {step.agent}
                  </p>
                  
                  {/* Show mock results for completed steps */}
                  {step.status === 'completed' && step.id === 3 && (
                    <div className="mt-3 p-3 bg-white rounded border border-gray-200">
                      <p className="text-sm font-medium text-gray-900">Risk Score: 0.18 (Low)</p>
                      <p className="text-xs text-gray-600 mt-1">No adverse media hits detected</p>
                    </div>
                  )}
                  
                  {step.status === 'completed' && step.id === 4 && (
                    <div className="mt-3 p-3 bg-white rounded border border-gray-200">
                      <p className="text-sm font-medium text-gray-900">External Verification Results:</p>
                      <ul className="text-xs text-gray-600 mt-2 space-y-1">
                        <li>✓ ACRA: Pacific Holdings Pte Ltd verified</li>
                        <li>✓ News Search: No adverse findings</li>
                        <li>✓ Sanctions: No matches found</li>
                      </ul>
                    </div>
                  )}
                  
                  {step.status === 'completed' && step.id === 5 && (
                    <div className="mt-3 p-3 bg-white rounded border border-gray-200">
                      <p className="text-sm font-medium text-gray-900">
                        Route: <span className="text-green-600">Baseline Verification</span>
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        Case meets criteria for streamlined processing
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Progress Indicator */}
      {processing && (
        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Overall Progress</span>
            <span className="text-sm font-medium text-gray-700">
              {Math.round(((currentStep + 1) / verificationSteps.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${((currentStep + 1) / verificationSteps.length) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Completion Message */}
      {!processing && (
        <div className="card bg-green-50 border-green-200">
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-8 h-8 text-green-600" />
            <div>
              <h3 className="text-lg font-semibold text-green-900">Verification Complete</h3>
              <p className="text-sm text-green-700 mt-1">
                Redirecting to review panel...
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Verification

// Made with Bob
