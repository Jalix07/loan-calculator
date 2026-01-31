'use client'

import { useState } from 'react'

interface AmortizationTableProps {
  schedule: Array<{
    month: number
    payment: number
    principal: number
    interest: number
    balance: number
  }>
}

export default function AmortizationTable({ schedule }: AmortizationTableProps) {
  const [showFull, setShowFull] = useState(false)

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value)
  }

  const displaySchedule = showFull ? schedule : schedule.slice(0, 12)

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold mb-4">Amortization Schedule</h3>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-gray-700">Month</th>
              <th className="px-4 py-3 text-right font-medium text-gray-700">Payment</th>
              <th className="px-4 py-3 text-right font-medium text-gray-700">Principal</th>
              <th className="px-4 py-3 text-right font-medium text-gray-700">Interest</th>
              <th className="px-4 py-3 text-right font-medium text-gray-700">Balance</th>
            </tr>
          </thead>
          <tbody>
            {displaySchedule.map((row) => (
              <tr key={row.month} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{row.month}</td>
                <td className="px-4 py-3 text-right">{formatCurrency(row.payment)}</td>
                <td className="px-4 py-3 text-right text-green-600">{formatCurrency(row.principal)}</td>
                <td className="px-4 py-3 text-right text-red-600">{formatCurrency(row.interest)}</td>
                <td className="px-4 py-3 text-right font-medium">{formatCurrency(row.balance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {!showFull && schedule.length > 12 && (
        <button
          onClick={() => setShowFull(true)}
          className="mt-4 w-full py-2 text-purple-600 hover:text-purple-700 font-medium"
        >
          Show Full Schedule ({schedule.length} months)
        </button>
      )}
      {showFull && (
        <button
          onClick={() => setShowFull(false)}
          className="mt-4 w-full py-2 text-purple-600 hover:text-purple-700 font-medium"
        >
          Show Less
        </button>
      )}
    </div>
  )
}
