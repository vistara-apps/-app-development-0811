// Mock data service simulating real blockchain APIs
export interface Transaction {
  transactionId: string
  networkId: string
  fromAddress: string
  toAddress: string
  value: number
  token: string
  timestamp: string
  blockNumber: number
  gasUsed: number
  gasPrice: number
}

export interface Alert {
  alertId: string
  type: string
  criteria: string
  threshold: number
  status: 'active' | 'inactive'
  createdAt: string
  lastTriggered?: string
}

export interface Portfolio {
  portfolioId: string
  name: string
  totalValue: number
  change24h: number
  assets: Array<{
    symbol: string
    amount: number
    value: number
    change24h: number
  }>
}

export interface CapitalFlow {
  network: string
  inflow: number
  outflow: number
  netFlow: number
  volume24h: number
}

export const mockTransactions: Transaction[] = [
  {
    transactionId: '0x1a2b3c4d',
    networkId: 'ethereum',
    fromAddress: '0x742d35cc6c',
    toAddress: '0x853d955ac',
    value: 1500000,
    token: 'USDC',
    timestamp: new Date().toISOString(),
    blockNumber: 18500000,
    gasUsed: 21000,
    gasPrice: 25
  },
  {
    transactionId: '0x2b3c4d5e',
    networkId: 'polygon',
    fromAddress: '0x963d855bc',
    toAddress: '0x174d945cc',
    value: 250000,
    token: 'MATIC',
    timestamp: new Date(Date.now() - 300000).toISOString(),
    blockNumber: 48500000,
    gasUsed: 21000,
    gasPrice: 30
  },
  {
    transactionId: '0x3c4d5e6f',
    networkId: 'ethereum',
    fromAddress: '0x285d755ac',
    toAddress: '0x396d845bc',
    value: 50.5,
    token: 'ETH',
    timestamp: new Date(Date.now() - 600000).toISOString(),
    blockNumber: 18500001,
    gasUsed: 21000,
    gasPrice: 28
  }
]

export const mockAlerts: Alert[] = [
  {
    alertId: 'alert-1',
    type: 'Large Transaction',
    criteria: 'ETH > 100',
    threshold: 100,
    status: 'active',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    lastTriggered: new Date(Date.now() - 3600000).toISOString()
  },
  {
    alertId: 'alert-2',
    type: 'Whale Activity',
    criteria: 'USDC > 1M',
    threshold: 1000000,
    status: 'active',
    createdAt: new Date(Date.now() - 172800000).toISOString()
  }
]

export const mockPortfolio: Portfolio = {
  portfolioId: 'portfolio-1',
  name: 'Main Portfolio',
  totalValue: 125000,
  change24h: 2.5,
  assets: [
    { symbol: 'ETH', amount: 25, value: 62500, change24h: 3.2 },
    { symbol: 'BTC', amount: 1.5, value: 45000, change24h: 1.8 },
    { symbol: 'USDC', amount: 17500, value: 17500, change24h: 0.1 }
  ]
}

export const mockCapitalFlows: CapitalFlow[] = [
  { network: 'Ethereum', inflow: 250000000, outflow: 180000000, netFlow: 70000000, volume24h: 1200000000 },
  { network: 'Polygon', inflow: 45000000, outflow: 38000000, netFlow: 7000000, volume24h: 85000000 },
  { network: 'Arbitrum', inflow: 35000000, outflow: 42000000, netFlow: -7000000, volume24h: 65000000 },
  { network: 'Optimism', inflow: 28000000, outflow: 25000000, netFlow: 3000000, volume24h: 48000000 },
  { network: 'Base', inflow: 22000000, outflow: 19000000, netFlow: 3000000, volume24h: 38000000 }
]

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount)
}

export function formatPercentage(value: number): string {
  return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`
}

export function formatAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

export function formatNumber(num: number): string {
  if (num >= 1e9) return `${(num / 1e9).toFixed(1)}B`
  if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`
  if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`
  return num.toString()
}