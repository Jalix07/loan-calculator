'use client'

import { Line, Pie } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { LoanData, LoanResults } from '@/app/page'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
)

interface ResultsProps {
  results: LoanResults
  loanData: LoanData
}

export default function Results({ results, loanData }: ResultsProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value)
  }

  // Pie chart data
  const pieData = {
    labels: ['Principal', 'Interest'],
    datasets: [
      {
        data: [loanData.amount, results.totalInterest],
        backgroundColor: ['#9333ea', '#a855f7'],
        borderWidth: 2,
        borderColor: '#fff',
      },
    ],
  }

  // Line chart data (balance over time)
  const lineData = {
    labels: results.amortizationSchedule.filter((_, i) => i % 12 === 0).map((item) => `Year ${Math.floor(item.month / 12)}`),
    datasets: [
      {
        label: 'Remaining Balance',
        data: results.amortizationSchedule.filter((_, i) => i % 12 === 0).map((item) => item.balance),
        borderColor: '#9333ea',
        backgroundColor: 'rgba(147, 51, 234, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  }

  return (
    <div className="space-y-6 mb-8">
      {/* Payment Card */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg shadow-lg p-8 text-white">
        <h2 className="text-sm font-medium opacity-90 mb-2">Monthly Payment</h2>
        <p className="text-5xl font-bold">{formatCurrency(results.monthlyPayment)}</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-sm font-medium text-gray-600 mb-1">Total Payment</h3>
          <p className="text-2xl font-bold text-gray-900">{formatCurrency(results.totalPayment)}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-sm font-medium text-gray-600 mb-1">Total Interest</h3>
          <p className="text-2xl font-bold text-red-600">{formatCurrency(results.totalInterest)}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-sm font-medium text-gray-600 mb-1">Loan Term</h3>
          <p className="text-2xl font-bold text-gray-900">{loanData.term} years</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-bold mb-4">Principal vs Interest</h3>
          <Pie data={pieData} />
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-bold mb-4">Balance Over Time</h3>
          <Line data={lineData} options={{ maintainAspectRatio: true }} />
        </div>
      </div>
    </div>
  )
}
