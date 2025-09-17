import React from 'react'
import { TrendingUp, TrendingDown, PieChart, DollarSign, Percent } from 'lucide-react'
import DashboardCard from '../components/ui/DashboardCard'
import Chart from '../components/ui/Chart'
import { mockPortfolio, formatCurrency, formatPercentage } from '../services/mockData'

export default function Portfolio() {
  const portfolio = mockPortfolio

  // Portfolio allocation chart data
  const allocationData = {
    labels: portfolio.assets.map(asset => asset.symbol),
    datasets: [
      {
        data: portfolio.assets.map(asset => asset.value),
        backgroundColor: [
          'hsl(210, 90%, 55%)',
          'hsl(170, 80%, 50%)',
          'hsl(140, 60%, 50%)',
          'hsl(40, 80%, 50%)',
          'hsl(0, 70%, 50%)',
        ],
        borderWidth: 2,
        borderColor: '#ffffff',
      },
    ],
  }

  // Performance trend data (mock)
  const performanceData = {
    labels: ['30d', '25d', '20d', '15d', '10d', '5d', 'Today'],
    datasets: [
      {
        label: 'Portfolio Value',
        data: [118000, 121000, 119000, 123000, 125000, 122000, 125000],
        borderColor: 'hsl(210, 90%, 55%)',
        backgroundColor: 'hsl(210, 90%, 55%, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-neutral-900">Portfolio Analytics</h1>
          <p className="mt-1 text-gray-500">Track performance and manage risk across your holdings</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-fast">
            <PieChart className="w-4 h-4 mr-2" />
            Rebalance
          </button>
        </div>
      </div>

      {/* Portfolio Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <DashboardCard className="p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <DollarSign className="w-8 h-8 text-primary" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-semibold text-neutral-900">
                {formatCurrency(portfolio.totalValue)}
              </div>
              <div className="text-sm text-gray-500">Total Value</div>
              <div className={`text-sm ${portfolio.change24h >= 0 ? 'text-success' : 'text-danger'}`}>
                {formatPercentage(portfolio.change24h)}
              </div>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard className="p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <TrendingUp className="w-8 h-8 text-success" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-semibold text-neutral-900">+15.2%</div>
              <div className="text-sm text-gray-500">30-Day Return</div>
              <div className="text-sm text-success">Outperforming</div>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard className="p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Percent className="w-8 h-8 text-warning" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-semibold text-neutral-900">0.72</div>
              <div className="text-sm text-gray-500">Sharpe Ratio</div>
              <div className="text-sm text-success">Good Risk/Return</div>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard className="p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <TrendingDown className="w-8 h-8 text-danger" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-semibold text-neutral-900">-12.5%</div>
              <div className="text-sm text-gray-500">Max Drawdown</div>
              <div className="text-sm text-warning">Moderate Risk</div>
            </div>
          </div>
        </DashboardCard>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Portfolio Performance */}
        <DashboardCard className="p-6">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-neutral-900">Portfolio Performance</h3>
            <p className="text-sm text-gray-500">Value trend over the last 30 days</p>
          </div>
          <Chart 
            variant="line" 
            data={performanceData}
            className="h-64"
            options={{
              scales: {
                y: {
                  title: {
                    display: true,
                    text: 'Portfolio Value (USD)'
                  }
                }
              }
            }}
          />
        </DashboardCard>

        {/* Asset Allocation */}
        <DashboardCard className="p-6">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-neutral-900">Asset Allocation</h3>
            <p className="text-sm text-gray-500">Current portfolio distribution</p>
          </div>
          <Chart 
            variant="doughnut" 
            data={allocationData}
            className="h-64"
            options={{
              plugins: {
                legend: {
                  position: 'bottom' as const,
                },
              },
              maintainAspectRatio: false,
            }}
          />
        </DashboardCard>
      </div>

      {/* Holdings Table */}
      <DashboardCard className="overflow-hidden">
        <div className="px-6 py-4 border-b border-neutral-100">
          <h3 className="text-lg font-semibold text-neutral-900">Current Holdings</h3>
          <p className="text-sm text-gray-500">Detailed breakdown of your assets</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Asset
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Value
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  24h Change
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Allocation
                </th>
              </tr>
            </thead>
            <tbody className="bg-surface divide-y divide-neutral-100">
              {portfolio.assets.map((asset) => {
                const allocation = (asset.value / portfolio.totalValue) * 100
                return (
                  <tr key={asset.symbol} className="hover:bg-neutral-100/50 transition-fast">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                          <span className="text-primary font-medium text-sm">
                            {asset.symbol.substring(0, 2)}
                          </span>
                        </div>
                        <span className="font-medium text-neutral-900">{asset.symbol}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
                      {asset.amount.toLocaleString(undefined, { 
                        maximumFractionDigits: asset.symbol === 'USDC' ? 0 : 4 
                      })}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-neutral-900">
                      {formatCurrency(asset.value)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-sm font-medium ${
                        asset.change24h >= 0 ? 'text-success' : 'text-danger'
                      }`}>
                        {formatPercentage(asset.change24h)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                          <div 
                            className="bg-primary h-2 rounded-full"
                            style={{ width: `${allocation}%` }}
                          />
                        </div>
                        <span className="text-sm text-neutral-900">
                          {allocation.toFixed(1)}%
                        </span>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </DashboardCard>

      {/* Risk Metrics */}
      <DashboardCard className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 mb-4">Risk Analysis</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-neutral-100 rounded-lg p-4">
            <div className="text-sm text-gray-500 mb-1">Volatility (30d)</div>
            <div className="text-xl font-semibold text-neutral-900">18.5%</div>
            <div className="text-xs text-warning">Moderate</div>
          </div>
          <div className="bg-neutral-100 rounded-lg p-4">
            <div className="text-sm text-gray-500 mb-1">Beta</div>
            <div className="text-xl font-semibold text-neutral-900">1.15</div>
            <div className="text-xs text-success">Market correlation</div>
          </div>
          <div className="bg-neutral-100 rounded-lg p-4">
            <div className="text-sm text-gray-500 mb-1">VaR (95%)</div>
            <div className="text-xl font-semibold text-neutral-900">-8.2%</div>
            <div className="text-xs text-danger">Daily risk</div>
          </div>
          <div className="bg-neutral-100 rounded-lg p-4">
            <div className="text-sm text-gray-500 mb-1">Diversification</div>
            <div className="text-xl font-semibold text-neutral-900">0.68</div>
            <div className="text-xs text-success">Well diversified</div>
          </div>
        </div>
      </DashboardCard>
    </div>
  )
}