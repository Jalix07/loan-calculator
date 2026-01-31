'use client'

import { LoanData } from '@/app/page'

interface LoanFormProps {
  loanData: LoanData
  onChange: (data: LoanData) => void
  onCalculate: () => void
}

export default function LoanForm({ loanData, onChange, onCalculate }: LoanFormProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6">Loan Details</h2>

      <div className="space-y-6">
        {/* Loan Amount */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Loan Amount
          </label>
          <div className="relative">
            <span className="absolute left-3 top-3 text-gray-500">$</span>
            <input
              type="number"
              value={loanData.amount}
              onChange={(e) => onChange({ ...loanData, amount: Number(e.target.value) })}
              className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          <input
            type="range"
            min="1000"
            max="1000000"
            step="1000"
            value={loanData.amount}
            onChange={(e) => onChange({ ...loanData, amount: Number(e.target.value) })}
            className="w-full mt-2"
          />
        </div>

        {/* Interest Rate */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Interest Rate (Annual)
          </label>
          <div className="relative">
            <input
              type="number"
              step="0.1"
              value={loanData.interestRate}
              onChange={(e) => onChange({ ...loanData, interestRate: Number(e.target.value) })}
              className="w-full pr-8 pl-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            <span className="absolute right-3 top-3 text-gray-500">%</span>
          </div>
          <input
            type="range"
            min="0.1"
            max="20"
            step="0.1"
            value={loanData.interestRate}
            onChange={(e) => onChange({ ...loanData, interestRate: Number(e.target.value) })}
            className="w-full mt-2"
          />
        </div>

        {/* Loan Term */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Loan Term
          </label>
          <div className="relative">
            <input
              type="number"
              value={loanData.term}
              onChange={(e) => onChange({ ...loanData, term: Number(e.target.value) })}
              className="w-full pr-20 pl-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            <span className="absolute right-3 top-3 text-gray-500">years</span>
          </div>
          <input
            type="range"
            min="1"
            max="30"
            step="1"
            value={loanData.term}
            onChange={(e) => onChange({ ...loanData, term: Number(e.target.value) })}
            className="w-full mt-2"
          />
        </div>

        {/* Calculate Button */}
        <button
          onClick={onCalculate}
          className="w-full bg-purple-600 text-white py-3 rounded-lg font-bold hover:bg-purple-700 transition-colors"
        >
          Calculate Payment
        </button>
      </div>
    </div>
  )
}
