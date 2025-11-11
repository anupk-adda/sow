import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Upload as UploadIcon, FileText, CheckCircle, X } from 'lucide-react'
import axios from 'axios'

const Upload = () => {
  const navigate = useNavigate()
  const [clientInfo, setClientInfo] = useState({
    name: 'Alexander Chen',
    age: '52',
    residency: 'Singapore',
    occupation: 'Founder & CEO, Pacific Holdings Pte Ltd',
    declaredSoW: 'Sale of equity stake (2021), dividends, rental income, directorship fees'
  })
  const [files, setFiles] = useState([])
  const [uploading, setUploading] = useState(false)
  const [classifying, setClassifying] = useState(false)

  const loadMockDocuments = () => {
    const mockFiles = [
      { name: 'Tax Return YA2023.pdf', size: 2456789, type: null, confidence: null, status: 'pending' },
      { name: 'UOB Bank Statement.pdf', size: 1234567, type: null, confidence: null, status: 'pending' },
      { name: 'Share Purchase Agreement.pdf', size: 3456789, type: null, confidence: null, status: 'pending' },
      { name: 'Trust Deed.pdf', size: 1876543, type: null, confidence: null, status: 'pending' },
      { name: 'Property Record.pdf', size: 987654, type: null, confidence: null, status: 'pending' }
    ]
    setFiles(mockFiles)
  }

  const handleFileChange = (e) => {
    const newFiles = Array.from(e.target.files).map(file => ({
      file,
      name: file.name,
      size: file.size,
      type: null,
      confidence: null,
      status: 'pending'
    }))
    setFiles([...files, ...newFiles])
  }

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index))
  }

  const classifyDocuments = async () => {
    setClassifying(true)
    
    // Simulate classification with mock data
    const documentTypes = [
      { type: 'TAX_RETURN', confidence: 0.97 },
      { type: 'BANK_STATEMENT', confidence: 0.95 },
      { type: 'SHARE_SALE_AGREEMENT', confidence: 0.92 },
      { type: 'TRUST_DEED', confidence: 0.89 },
      { type: 'PROPERTY_RECORD', confidence: 0.94 }
    ]

    for (let i = 0; i < files.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 500))
      setFiles(prevFiles => {
        const newFiles = [...prevFiles]
        newFiles[i] = {
          ...newFiles[i],
          type: documentTypes[i % documentTypes.length].type,
          confidence: documentTypes[i % documentTypes.length].confidence,
          status: 'classified'
        }
        return newFiles
      })
    }

    setClassifying(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setUploading(true)

    try {
      // Create case via API
      const caseData = {
        clientInfo,
        documents: files.map(f => ({ name: f.name, type: f.type }))
      }

      const response = await axios.post('/api/cases', caseData)
      const caseId = response.data.id
      
      // Navigate to verification page
      navigate(`/verification/${caseId}`)
    } catch (error) {
      console.error('Error uploading case:', error)
      // Fallback to mock case ID
      navigate('/verification/CASE-001')
    } finally {
      setUploading(false)
    }
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
  }

  const getDocumentTypeLabel = (type) => {
    const labels = {
      'TAX_RETURN': 'Tax Return',
      'BANK_STATEMENT': 'Bank Statement',
      'SHARE_SALE_AGREEMENT': 'Share Sale Agreement',
      'TRUST_DEED': 'Trust Deed',
      'PROPERTY_RECORD': 'Property Record',
      'OTHER': 'Other Document'
    }
    return labels[type] || type
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">New SoW Verification Case</h2>
        <p className="text-gray-600 mt-1">Upload client documents and information</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Client Information */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Client Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Client Name *
              </label>
              <input
                type="text"
                value={clientInfo.name}
                onChange={(e) => setClientInfo({ ...clientInfo, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Age
              </label>
              <input
                type="text"
                value={clientInfo.age}
                onChange={(e) => setClientInfo({ ...clientInfo, age: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Residency
              </label>
              <input
                type="text"
                value={clientInfo.residency}
                onChange={(e) => setClientInfo({ ...clientInfo, residency: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Occupation
              </label>
              <input
                type="text"
                value={clientInfo.occupation}
                onChange={(e) => setClientInfo({ ...clientInfo, occupation: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Declared Source of Wealth *
              </label>
              <textarea
                value={clientInfo.declaredSoW}
                onChange={(e) => setClientInfo({ ...clientInfo, declaredSoW: e.target.value })}
                rows="3"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                required
              />
            </div>
          </div>
        </div>

        {/* Document Upload */}
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Supporting Documents</h3>
            <button
              type="button"
              onClick={loadMockDocuments}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              Load Demo Documents
            </button>
          </div>
          
          {/* Upload Area */}
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-500 transition-colors">
            <UploadIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <label className="cursor-pointer">
              <span className="text-primary-600 hover:text-primary-700 font-medium">
                Click to upload
              </span>
              <span className="text-gray-600"> or drag and drop</span>
              <input
                type="file"
                multiple
                onChange={handleFileChange}
                className="hidden"
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
              />
            </label>
            <p className="text-xs text-gray-500 mt-2">
              PDF, DOC, DOCX, JPG, PNG up to 10MB each
            </p>
          </div>

          {/* File List */}
          {files.length > 0 && (
            <div className="mt-6 space-y-3">
              {files.map((fileObj, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3 flex-1">
                    <FileText className="w-8 h-8 text-gray-400" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {fileObj.name}
                      </p>
                      <div className="flex items-center space-x-2 mt-1">
                        <p className="text-xs text-gray-500">
                          {formatFileSize(fileObj.size)}
                        </p>
                        {fileObj.type && (
                          <>
                            <span className="text-gray-300">•</span>
                            <span className="badge badge-info text-xs">
                              {getDocumentTypeLabel(fileObj.type)}
                            </span>
                            <span className="text-xs text-gray-500">
                              ({Math.round(fileObj.confidence * 100)}% confidence)
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFile(index)}
                    className="ml-4 text-gray-400 hover:text-red-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Classify Button */}
          {files.length > 0 && !files.every(f => f.status === 'classified') && (
            <div className="mt-4">
              <button
                type="button"
                onClick={classifyDocuments}
                disabled={classifying}
                className="btn-secondary w-full"
              >
                {classifying ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900 mr-2 inline-block"></div>
                    Classifying Documents...
                  </>
                ) : (
                  'Auto-Classify Documents'
                )}
              </button>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={uploading || files.length === 0 || !files.every(f => f.status === 'classified')}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {uploading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2 inline-block"></div>
                Creating Case...
              </>
            ) : (
              'Create Case & Start Verification'
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

export default Upload

// Made with Bob
