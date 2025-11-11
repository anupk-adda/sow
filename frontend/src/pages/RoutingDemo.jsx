import { useState } from 'react'
import { GitBranch, CheckCircle, AlertTriangle, Shield, FileText, TrendingUp } from 'lucide-react'

const RoutingDemo = () => {
  const [selectedScenario, setSelectedScenario] = useState('baseline')

  const scenarios = {
    baseline: {
      name: 'Baseline Verification',
      client: 'Alexander Chen',
      riskScore: 0.18,
      triggers: [],
      pathway: 'Baseline',
      color: 'green',
      icon: CheckCircle,
      conditions: {
        riskScore: { value: 0.18, threshold: 0.25, pass: true },
        adverseMedia: { value: 0, threshold: 0, pass: true },
        sanctions: { value: 0, threshold: 0, pass: true },
        pep: { value: false, threshold: false, pass: true },
        acra: { value: 'VERIFIED', threshold: 'VERIFIED', pass: true }
      },
      actions: [
        'Auto-classify documents',
        'Extract entities',
        'Verify external sources',
        'Calculate risk score',
        'Generate narrative',
        'Auto-approve',
        'Generate report',
        'Archive case'
      ],
      sla: '30 minutes',
      approval: 'System (Automated)',
      reasoning: 'Case meets all criteria for baseline verification. Risk score is low, no adverse findings, and all external checks passed. Proceeding with automated approval.'
    },
    enhanced_risk: {
      name: 'Enhanced - High Risk Score',
      client: 'Robert Martinez',
      riskScore: 0.42,
      triggers: ['Risk score exceeds baseline threshold'],
      pathway: 'Enhanced',
      color: 'orange',
      icon: AlertTriangle,
      conditions: {
        riskScore: { value: 0.42, threshold: 0.25, pass: false },
        adverseMedia: { value: 0, threshold: 0, pass: true },
        sanctions: { value: 0, threshold: 0, pass: true },
        pep: { value: false, threshold: false, pass: true },
        acra: { value: 'VERIFIED', threshold: 'VERIFIED', pass: true }
      },
      actions: [
        'Auto-classify documents',
        'Extract entities',
        'Verify external sources',
        'Calculate risk score',
        'Deep background check',
        'Generate narrative',
        'HITL review',
        'Client query',
        'Senior approval',
        'Generate report',
        'Archive case'
      ],
      sla: '48 hours',
      approval: 'Senior Analyst (Manual)',
      reasoning: 'Case requires enhanced due diligence due to: Risk score exceeds baseline threshold. Manual review and additional verification steps are required.'
    },
    enhanced_pep: {
      name: 'Enhanced - PEP Identified',
      client: 'Dr. Sarah Williams',
      riskScore: 0.15,
      triggers: ['PEP identified', 'Adverse media hits detected'],
      pathway: 'Enhanced',
      color: 'red',
      icon: Shield,
      conditions: {
        riskScore: { value: 0.15, threshold: 0.25, pass: true },
        adverseMedia: { value: 2, threshold: 0, pass: false },
        sanctions: { value: 0, threshold: 0, pass: true },
        pep: { value: true, threshold: false, pass: false },
        acra: { value: 'VERIFIED', threshold: 'VERIFIED', pass: true }
      },
      actions: [
        'Auto-classify documents',
        'Extract entities',
        'Verify external sources',
        'Calculate risk score',
        'Deep background check',
        'Generate narrative',
        'HITL review',
        'Client query',
        'Senior approval',
        'Generate report',
        'Archive case'
      ],
      sla: '48 hours',
      approval: 'Senior Analyst + Compliance Manager',
      reasoning: 'Case requires enhanced due diligence due to: PEP identified, Adverse media hits detected. Manual review and additional verification steps are required.'
    },
    enhanced_sanctions: {
      name: 'Enhanced - Sanctions Match',
      client: 'Michael Thompson',
      riskScore: 0.22,
      triggers: ['Sanctions match found', 'ACRA verification failed'],
      pathway: 'Enhanced',
      color: 'red',
      icon: AlertTriangle,
      conditions: {
        riskScore: { value: 0.22, threshold: 0.25, pass: true },
        adverseMedia: { value: 0, threshold: 0, pass: true },
        sanctions: { value: 1, threshold: 0, pass: false },
        pep: { value: false, threshold: false, pass: true },
        acra: { value: 'FAILED', threshold: 'VERIFIED', pass: false }
      },
      actions: [
        'Auto-classify documents',
        'Extract entities',
        'Verify external sources',
        'Calculate risk score',
        'Deep background check',
        'Generate narrative',
        'HITL review',
        'Client query',
        'Senior approval',
        'Generate report',
        'Archive case'
      ],
      sla: '48 hours',
      approval: 'Compliance Manager + MLRO + Legal Team',
      reasoning: 'Case requires enhanced due diligence due to: Sanctions match found, ACRA verification failed. Manual review and additional verification steps are required.'
    }
  }

  const scenario = scenarios[selectedScenario]
  const Icon = scenario.icon

  const getConditionColor = (pass) => pass ? 'text-green-600' : 'text-red-600'
  const getConditionBg = (pass) => pass ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Policy-Based Routing Demo</h2>
        <p className="text-gray-600 mt-1">
          Explore how different risk factors trigger Baseline vs Enhanced verification pathways
        </p>
      </div>

      {/* Scenario Selector */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Test Scenario</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(scenarios).map(([key, s]) => {
            const ScenarioIcon = s.icon
            return (
              <button
                key={key}
                onClick={() => setSelectedScenario(key)}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  selectedScenario === key
                    ? s.color === 'green' ? 'border-green-600 bg-green-50' :
                      s.color === 'orange' ? 'border-orange-600 bg-orange-50' :
                      'border-red-600 bg-red-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <ScenarioIcon className={`w-6 h-6 mb-2 ${
                  s.color === 'green' ? 'text-green-600' :
                  s.color === 'orange' ? 'text-orange-600' :
                  'text-red-600'
                }`} />
                <h4 className="font-semibold text-gray-900 text-sm">{s.name}</h4>
                <p className="text-xs text-gray-600 mt-1">{s.client}</p>
              </button>
            )
          })}
        </div>
      </div>

      {/* Routing Decision Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Conditions Check */}
        <div className="lg:col-span-2 space-y-4">
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <FileText className="w-5 h-5 mr-2" />
              Policy Conditions Evaluation
            </h3>
            <div className="space-y-3">
              {Object.entries(scenario.conditions).map(([key, condition]) => (
                <div
                  key={key}
                  className={`p-3 rounded-lg border ${getConditionBg(condition.pass)}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        Value: <span className="font-mono">{String(condition.value)}</span>
                        {' | '}
                        Threshold: <span className="font-mono">{String(condition.threshold)}</span>
                      </p>
                    </div>
                    <div className={`font-bold ${getConditionColor(condition.pass)}`}>
                      {condition.pass ? '✓ PASS' : '✗ FAIL'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Routing Logic */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <GitBranch className="w-5 h-5 mr-2" />
              Routing Logic
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-sm font-medium text-gray-900 mb-2">Decision Tree:</p>
                <div className="text-xs text-gray-700 space-y-1 font-mono">
                  <div>IF risk_score {'>'} 0.25 → Enhanced</div>
                  <div>OR adverse_media_hits {'>'} 0 → Enhanced</div>
                  <div>OR sanctions_matches {'>'} 0 → Enhanced</div>
                  <div>OR pep_status == true → Enhanced</div>
                  <div>OR acra_verification != VERIFIED → Enhanced</div>
                  <div className="mt-2 pt-2 border-t border-gray-300">
                    ELSE → Baseline
                  </div>
                </div>
              </div>

              {scenario.triggers.length > 0 && (
                <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                  <p className="text-sm font-medium text-red-900 mb-2">
                    Triggered Conditions ({scenario.triggers.length}):
                  </p>
                  <ul className="text-xs text-red-700 space-y-1">
                    {scenario.triggers.map((trigger, idx) => (
                      <li key={idx}>• {trigger}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className={`p-4 bg-${scenario.color}-50 rounded-lg border border-${scenario.color}-200`}>
                <p className="text-sm font-medium text-gray-900 mb-2">Reasoning:</p>
                <p className="text-xs text-gray-700">{scenario.reasoning}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Routing Result */}
        <div className="space-y-4">
          <div className={`card ${
            scenario.color === 'green' ? 'bg-green-50 border-green-200' :
            scenario.color === 'orange' ? 'bg-orange-50 border-orange-200' :
            'bg-red-50 border-red-200'
          }`}>
            <div className="text-center">
              <Icon className={`w-16 h-16 mx-auto mb-4 ${
                scenario.color === 'green' ? 'text-green-600' :
                scenario.color === 'orange' ? 'text-orange-600' :
                'text-red-600'
              }`} />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {scenario.pathway}
              </h3>
              <p className="text-sm text-gray-600 mb-4">Verification Pathway</p>
              
              <div className="space-y-3 text-left">
                <div className="p-3 bg-white rounded-lg border border-gray-200">
                  <p className="text-xs text-gray-600">Risk Score</p>
                  <p className="text-lg font-bold text-gray-900">{scenario.riskScore}</p>
                </div>
                
                <div className="p-3 bg-white rounded-lg border border-gray-200">
                  <p className="text-xs text-gray-600">Target SLA</p>
                  <p className="text-lg font-bold text-gray-900">{scenario.sla}</p>
                </div>
                
                <div className="p-3 bg-white rounded-lg border border-gray-200">
                  <p className="text-xs text-gray-600">Approval Authority</p>
                  <p className="text-sm font-medium text-gray-900">{scenario.approval}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="card">
            <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
              <TrendingUp className="w-4 h-4 mr-2" />
              Workflow Actions
            </h3>
            <div className="space-y-2">
              {scenario.actions.map((action, idx) => (
                <div
                  key={idx}
                  className="flex items-center text-xs text-gray-700 p-2 bg-gray-50 rounded"
                >
                  <span className="w-6 h-6 flex items-center justify-center bg-primary-100 text-primary-700 rounded-full mr-2 font-semibold">
                    {idx + 1}
                  </span>
                  {action}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Policy Configuration Reference */}
      <div className="card bg-gray-50">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          📋 Policy Configuration (routing_policy.yaml)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Baseline Thresholds:</h4>
            <ul className="space-y-1 text-gray-700 font-mono text-xs">
              <li>• risk_score_max: 0.25</li>
              <li>• adverse_media_hits: 0</li>
              <li>• sanctions_matches: 0</li>
              <li>• pep_status: false</li>
              <li>• document_completeness_min: 0.90</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Enhanced Triggers:</h4>
            <ul className="space-y-1 text-gray-700 text-xs">
              <li>• Risk score {'>'} 0.25</li>
              <li>• Adverse media hits detected</li>
              <li>• Sanctions list match found</li>
              <li>• PEP identified</li>
              <li>• ACRA verification failed</li>
              <li>• Multiple document inconsistencies</li>
              <li>• High-value transaction ({'>'} $10M)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RoutingDemo

// Made with Bob