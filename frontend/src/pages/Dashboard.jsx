import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FileText, Clock, CheckCircle, AlertCircle, TrendingUp } from 'lucide-react'
import axios from 'axios'

const Dashboard = () => {
  const [cases, setCases] = useState([])
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    completed: 0,
    avgTime: '0 min'
  })

  useEffect(() => {
    fetchCases()
    fetchStats()
  }, [])

  const fetchCases = async () => {
    try {
      const response = await axios.get('/api/cases')
      setCases(response.data)
    } catch (error) {
      console.error('Error fetching cases:', error)
      // Use mock data for demo
      setCases([
        {
          id: 'CASE-001',
          clientName: 'Alexander Chen',
          status: 'completed',
          riskLevel: 'LOW',
          createdAt: '2024-01-15T10:30:00Z',
          completedAt: '2024-01-15T10:50:00Z'
        }
      ])
    }
  }

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/stats')
      setStats(response.data)
    } catch (error) {
      console.error('Error fetching stats:', error)
      // Use mock data for demo
      setStats({
        total: 1,
        pending: 0,
        completed: 1,
        avgTime: '20 min'
      })
    }
  }

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'badge badge-warning',
      processing: 'badge badge-info',
      review: 'badge badge-warning',
      completed: 'badge badge-success',
      rejected: 'badge badge-danger'
    }
    return badges[status] || 'badge'
  }

  const getRiskBadge = (risk) => {
    const badges = {
      LOW: 'badge badge-success',
      MEDIUM: 'badge badge-warning',
      HIGH: 'badge badge-danger'
    }
    return badges[risk] || 'badge'
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">SoW Verification Dashboard</h2>
          <p className="text-gray-600 mt-1">Monitor and manage source of wealth verification cases</p>
        </div>
        <Link to="/upload" className="btn-primary">
          + New Case
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Cases</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{stats.total}</p>
            </div>
            <FileText className="w-10 h-10 text-primary-600" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Pending</p>
              <p className="text-3xl font-bold text-yellow-600 mt-1">{stats.pending}</p>
            </div>
            <Clock className="w-10 h-10 text-yellow-600" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Completed</p>
              <p className="text-3xl font-bold text-green-600 mt-1">{stats.completed}</p>
            </div>
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg Time</p>
              <p className="text-3xl font-bold text-blue-600 mt-1">{stats.avgTime}</p>
            </div>
            <TrendingUp className="w-10 h-10 text-blue-600" />
          </div>
        </div>
      </div>

      {/* KPI Comparison */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Metric
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Manual
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Agentic
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Improvement
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  Avg Processing Time
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">6 hours</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">20 min</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-semibold">-90%</td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  Manual Touchpoints
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">12</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">2</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-semibold">-83%</td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  Audit Completeness
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">70%</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">100%</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-semibold">+30%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Cases */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Cases</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Case ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Client Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Risk Level
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Created
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {cases.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                    No cases yet. Create your first case to get started.
                  </td>
                </tr>
              ) : (
                cases.map((caseItem) => (
                  <tr key={caseItem.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {caseItem.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {caseItem.clientName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={getStatusBadge(caseItem.status)}>
                        {caseItem.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={getRiskBadge(caseItem.riskLevel)}>
                        {caseItem.riskLevel}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(caseItem.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <Link
                        to={`/report/${caseItem.id}`}
                        className="text-primary-600 hover:text-primary-900"
                      >
                        View Report
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

// Made with Bob
