import React, { useState } from 'react'
import { Plus, Bell, Settings, Trash2, Eye, EyeOff } from 'lucide-react'
import DashboardCard from '../components/ui/DashboardCard'
import { mockAlerts, Alert } from '../services/mockData'
import clsx from 'clsx'

export default function Alerts() {
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newAlert, setNewAlert] = useState({
    type: 'Large Transaction',
    criteria: '',
    threshold: 0,
    network: 'ethereum'
  })

  const handleCreateAlert = (e: React.FormEvent) => {
    e.preventDefault()
    const alert: Alert = {
      alertId: `alert-${Date.now()}`,
      type: newAlert.type,
      criteria: newAlert.criteria,
      threshold: newAlert.threshold,
      status: 'active',
      createdAt: new Date().toISOString()
    }
    setAlerts([...alerts, alert])
    setNewAlert({ type: 'Large Transaction', criteria: '', threshold: 0, network: 'ethereum' })
    setShowCreateForm(false)
  }

  const toggleAlertStatus = (alertId: string) => {
    setAlerts(alerts.map(alert => 
      alert.alertId === alertId 
        ? { ...alert, status: alert.status === 'active' ? 'inactive' : 'active' }
        : alert
    ))
  }

  const deleteAlert = (alertId: string) => {
    setAlerts(alerts.filter(alert => alert.alertId !== alertId))
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-neutral-900">Alert Management</h1>
          <p className="mt-1 text-gray-500">Configure alerts for critical on-chain events</p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 transition-fast"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Alert
        </button>
      </div>

      {/* Alert Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <DashboardCard className="p-6">
          <div className="flex items-center">
            <Bell className="w-8 h-8 text-primary mr-4" />
            <div>
              <div className="text-2xl font-semibold text-neutral-900">{alerts.length}</div>
              <div className="text-sm text-gray-500">Total Alerts</div>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard className="p-6">
          <div className="flex items-center">
            <Eye className="w-8 h-8 text-success mr-4" />
            <div>
              <div className="text-2xl font-semibold text-neutral-900">
                {alerts.filter(a => a.status === 'active').length}
              </div>
              <div className="text-sm text-gray-500">Active Alerts</div>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard className="p-6">
          <div className="flex items-center">
            <Settings className="w-8 h-8 text-warning mr-4" />
            <div>
              <div className="text-2xl font-semibold text-neutral-900">
                {alerts.filter(a => a.lastTriggered).length}
              </div>
              <div className="text-sm text-gray-500">Recently Triggered</div>
            </div>
          </div>
        </DashboardCard>
      </div>

      {/* Create Alert Form */}
      {showCreateForm && (
        <DashboardCard className="p-6">
          <h3 className="text-lg font-semibold text-neutral-900 mb-4">Create New Alert</h3>
          <form onSubmit={handleCreateAlert} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Alert Type
                </label>
                <select
                  value={newAlert.type}
                  onChange={(e) => setNewAlert({ ...newAlert, type: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                >
                  <option>Large Transaction</option>
                  <option>Whale Activity</option>
                  <option>Protocol Deposits</option>
                  <option>Unusual Volume</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Network
                </label>
                <select
                  value={newAlert.network}
                  onChange={(e) => setNewAlert({ ...newAlert, network: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                >
                  <option value="ethereum">Ethereum</option>
                  <option value="polygon">Polygon</option>
                  <option value="arbitrum">Arbitrum</option>
                  <option value="optimism">Optimism</option>
                  <option value="base">Base</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Criteria
              </label>
              <input
                type="text"
                value={newAlert.criteria}
                onChange={(e) => setNewAlert({ ...newAlert, criteria: e.target.value })}
                placeholder="e.g., ETH > 100 or USDC transfer > 1M"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Threshold Value
              </label>
              <input
                type="number"
                value={newAlert.threshold}
                onChange={(e) => setNewAlert({ ...newAlert, threshold: Number(e.target.value) })}
                placeholder="Enter threshold amount"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                required
              />
            </div>

            <div className="flex space-x-3">
              <button
                type="submit"
                className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-fast"
              >
                Create Alert
              </button>
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-fast"
              >
                Cancel
              </button>
            </div>
          </form>
        </DashboardCard>
      )}

      {/* Alerts List */}
      <DashboardCard className="overflow-hidden">
        <div className="px-6 py-4 border-b border-neutral-100">
          <h3 className="text-lg font-semibold text-neutral-900">Your Alerts</h3>
          <p className="text-sm text-gray-500">Manage and monitor your configured alerts</p>
        </div>
        
        {alerts.length === 0 ? (
          <div className="p-8 text-center">
            <Bell className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No alerts configured</h3>
            <p className="text-gray-500 mb-4">Create your first alert to get started with notifications</p>
            <button
              onClick={() => setShowCreateForm(true)}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 transition-fast"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Alert
            </button>
          </div>
        ) : (
          <div className="divide-y divide-neutral-100">
            {alerts.map((alert) => (
              <div key={alert.alertId} className="p-6 hover:bg-neutral-100/50 transition-fast">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <div className={clsx(
                        'w-3 h-3 rounded-full',
                        alert.status === 'active' ? 'bg-success' : 'bg-gray-400'
                      )} />
                      <h4 className="text-lg font-medium text-neutral-900">{alert.type}</h4>
                      <span className={clsx(
                        'px-2 py-1 rounded-full text-xs font-medium',
                        alert.status === 'active' 
                          ? 'bg-success/10 text-success' 
                          : 'bg-gray-100 text-gray-600'
                      )}>
                        {alert.status}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-gray-600">
                      <strong>Criteria:</strong> {alert.criteria}
                    </p>
                    <p className="mt-1 text-sm text-gray-600">
                      <strong>Threshold:</strong> {alert.threshold.toLocaleString()}
                    </p>
                    <div className="mt-2 flex items-center space-x-4 text-xs text-gray-500">
                      <span>Created: {new Date(alert.createdAt).toLocaleDateString()}</span>
                      {alert.lastTriggered && (
                        <span>Last triggered: {new Date(alert.lastTriggered).toLocaleDateString()}</span>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => toggleAlertStatus(alert.alertId)}
                      className={clsx(
                        'p-2 rounded-lg transition-fast',
                        alert.status === 'active'
                          ? 'text-success hover:bg-success/10'
                          : 'text-gray-400 hover:bg-gray-100'
                      )}
                      title={alert.status === 'active' ? 'Disable alert' : 'Enable alert'}
                    >
                      {alert.status === 'active' ? (
                        <Eye className="w-5 h-5" />
                      ) : (
                        <EyeOff className="w-5 h-5" />
                      )}
                    </button>
                    <button
                      onClick={() => deleteAlert(alert.alertId)}
                      className="p-2 text-danger hover:bg-danger/10 rounded-lg transition-fast"
                      title="Delete alert"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </DashboardCard>
    </div>
  )
}