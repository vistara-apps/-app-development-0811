import React from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js'
import { Line, Bar, Doughnut } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
)

interface ChartProps {
  variant: 'line' | 'bar' | 'doughnut'
  data: any
  options?: any
  className?: string
}

const defaultOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom' as const,
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: {
        color: 'hsl(210, 30%, 95%)',
      },
    },
    x: {
      grid: {
        color: 'hsl(210, 30%, 95%)',
      },
    },
  },
}

export default function Chart({ variant, data, options, className }: ChartProps) {
  const mergedOptions = { ...defaultOptions, ...options }

  const chartComponents = {
    line: Line,
    bar: Bar,
    doughnut: Doughnut,
  }

  const ChartComponent = chartComponents[variant]

  return (
    <div className={className}>
      <ChartComponent data={data} options={mergedOptions} />
    </div>
  )
}