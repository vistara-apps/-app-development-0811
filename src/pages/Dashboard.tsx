import React from 'react'
import { TrendingUp, TrendingDown, Activity, DollarSign, BarChart3, AlertTriangle } from 'lucide-react'
import DashboardCard from '../components/ui/DashboardCard'
import Chart from '../components/ui/Chart'
import { mockCapitalFlows, mockTransactions, formatCurrency, formatPercentage, formatAddress, formatNumber } from '../services/mockData'

export default function Dashboard() {
  // Chart data for capital flows
  const flowChartData = {
    labels: mockCapitalFlows.map(flow => flow.network),
    datasets: [
      {
        label: 'Net Flow (24h)',
        data: mockCapitalFlows.map(flow => flow.netFlow / 1e6),
        backgroundColor: mockCapitalFlows.map(flow => 
          flow.netFlow >= 0 ? 'hsl(140, 60%, 50%)' : 'hsl(0, 70%, 50%)'
        ),
        borderColor: mockCapitalFlows.map(flow => 
          flow.netFlow >= 0 ? 'hsl(140, 60%, 40%)' : 'hsl(0, 70%, 40%)'
        ),
        borderWidth: 1,
      },
    ],
  }

  // Time series data for market overview
  const timeSeriesData = {
    labels: ['6h', '5h', '4h', '3h', '2h', '1h', 'Now'],
    datasets: [
      {
        label: 'Total Volume',
        data: [1200, 1150, 1280, 1320, 1180, 1250, 1300],
        borderColor: 'hsl(210, 90%, 55%)',
        backgroundColor: 'hsl(210, 90%, 55%, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  }

  const totalVolume = mockCapitalFlows.reduce((sum, flow) => sum + flow.volume24h, 0)
  const totalNetFlow = mockCapitalFlows.reduce((sum, flow) => sum + flow.netFlow, 0)

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-neutral-900">Cross-Chain Dashboard</h1>
          <p className="mt-1 text-gray-500">Real-time capital flow insights across multiple blockchains</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-success/10 text-success">
            <Activity className="w-4 h-4 mr-1" />
            Live Data
          </span>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <DashboardCard className="p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <DollarSign className="w-8 h-8 text-primary" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-semibold text-neutral-900">
                {formatCurrency(totalVolume)}
              </div>
              <div className="text-sm text-gray-500">24h Volume</div>
              <div className="text-sm text-success">+12.5%</div>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard className="p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <TrendingUp className="w-8 h-8 text-success" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-semibold text-neutral-900">
                {formatCurrency(totalNetFlow)}
              </div>
              <div className="text-sm text-gray-500">Net Inflow</div>
              <div className="text-sm text-success">+8.2%</div>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard className="p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <BarChart3 className="w-8 h-8 text-warning" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-semibold text-neutral-900">5</div>
              <div className="text-sm text-gray-500">Active Chains</div>
              <div className="text-sm text-success">All Online</div>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard className="p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <AlertTriangle className="w-8 h-8 text-accent" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-semibold text-neutral-900">3</div>
              <div className="text-sm text-gray-500">Active Alerts</div>
              <div className="text-sm text-warning">2 Triggered</div>
            </div>
          </div>
        </DashboardCard>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Net Flow by Chain */}
        <DashboardCard className="p-6">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-neutral-900">Net Flow by Chain (24h)</h3>
            <p className="text-sm text-gray-500">Capital movement across different networks</p>
          </div>
          <Chart 
            variant="bar" 
            data={flowChartData}
            className="h-64"
            options={{
              scales: {
                y: {
                  title: {
                    display: true,
                    text: 'Net Flow (Millions USD)'
                  }
                }
              }
            }}
          />
        </DashboardCard>

        {/* Volume Trend */}
        <DashboardCard className="p-6">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-neutral-900">Volume Trend</h3>
            <p className="text-sm text-gray-500">Total trading volume over time</p>
          </div>
          <Chart 
            variant="line" 
            data={timeSeriesData}
            className="h-64"
            options={{
              scales: {
                y: {
                  title: {
                    display: true,
                    text: 'Volume (Millions USD)'
                  }
                }
              }
            }}
          />
        </DashboardCard>
      </div>

      {/* Capital Flow Table */}
      <DashboardCard className="overflow-hidden">
        <div className="px-6 py-4 border-b border-neutral-100">
          <h3 className="text-lg font-semibold text-neutral-900">Cross-Chain Capital Flows</h3>
          <p className="text-sm text-gray-500">Detailed breakdown by network</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Network
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  24h Volume
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Inflow
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Outflow
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Net Flow
                </th>
              </tr>
            </thead>
            <tbody className="bg-surface divide-y divide-neutral-100">
              {mockCapitalFlows.map((flow) => (
                <tr key={flow.network} className="hover:bg-neutral-100/50 transition-fast">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                        <span className="text-primary font-medium text-sm">
                          {flow.network.substring(0, 2).toUpperCase()}
                        </span>
                      </div>
                      <span className="font-medium text-neutral-900">{flow.network}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
                    {formatCurrency(flow.volume24h)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-success">
                    +{formatCurrency(flow.inflow)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-danger">
                    -{formatCurrency(flow.outflow)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`text-sm font-medium ${
                      flow.netFlow >= 0 ? 'text-success' : 'text-danger'
                    }`}>
                      {flow.netFlow >= 0 ? '+' : ''}{formatCurrency(flow.netFlow)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashboardCard>

      {/* Recent Transactions */}
      <DashboardCard className="overflow-hidden">
        <div className="px-6 py-4 border-b border-neutral-100">
          <h3 className="text-lg font-semibold text-neutral-900">Recent Large Transactions</h3>
          <p className="text-sm text-gray-500">Significant on-chain movements</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Transaction
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Network
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  From
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  To
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Value
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Time
                </th>
              </tr>
            </thead>
            <tbody className="bg-surface divide-y divide-neutral-100">
              {mockTransactions.map((tx) => (
                <tr key={tx.transactionId} className="hover:bg-neutral-100/50 transition-fast">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-mono text-primary">{tx.transactionId}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm capitalize text-neutral-900">{tx.networkId}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-mono text-neutral-900">{formatAddress(tx.fromAddress)}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-mono text-neutral-900">{formatAddress(tx.toAddress)}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-neutral-900">
                      {formatNumber(tx.value)} {tx.token}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(tx.timestamp).toLocaleTimeString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashboardCard>
    </div>
  )
}