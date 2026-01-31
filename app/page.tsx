'use client'

import { useState } from 'react'
import { FaCalculator, FaHome, FaCar, FaMoneyBillWave } from 'react-icons/fa'
import LoanForm from '@/components/LoanForm'
import Results from '@/components/Results'
import AmortizationTable from '@/components/AmortizationTable'

export interface LoanData {
  amount: number
  interestRate: number
  term: number
  loanType: 'mortgage' | 'auto' | 'personal'
}

export interface LoanResults {
  monthlyPayment: number
  totalPayment: number
  totalInterest: number
  amortizationSchedule: Array<{
    month: number
    payment: number
    principal: number
    interest: number
    balance: number
  }>
}

export default function Home() {
  const [loanData, setLoanData] = useState<LoanData>({
    amount: 250000,
    interestRate: 4.5,
    term: 30,
    loanType: 'mortgage',
  })
  const [results, setResults] = useState<LoanResults | null>(null)

  const calculateLoan = (data: LoanData) => {
    const principal = data.amount
    const monthlyRate = data.interestRate / 100 / 12
    const numPayments = data.term * 12

    // Monthly payment formula: P * [r(1+r)^n] / [(1+r)^n - 1]
    const monthlyPayment =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
      (Math.pow(1 + monthlyRate, numPayments) - 1)

    const totalPayment = monthlyPayment * numPayments
    const totalInterest = totalPayment - principal

    // Generate amortization schedule
    const schedule = []
    let balance = principal

    for (let month = 1; month <= numPayments; month++) {
      const interestPayment = balance * monthlyRate
      const principalPayment = monthlyPayment - interestPayment
      balance -= principalPayment

      schedule.push({
        month,
        payment: monthlyPayment,
        principal: principalPayment,
        interest: interestPayment,
        balance: Math.max(0, balance),
      })
    }

    setResults({
      monthlyPayment,
      totalPayment,
      totalInterest,
      amortizationSchedule: schedule,
    })
  }

  return (
    <main className="min-h-screen py-8 px-4">
      {/* Header */}
      <header className="max-w-7xl mx-auto mb-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h1 className="text-4xl font-bold text-gray-900 text-center mb-2">
            <FaCalculator className="inline-block mr-3 text-purple-600" />
            Loan Calculator
          </h1>
          <p className="text-center text-gray-600">
            Calculate mortgage, auto, and personal loans with detailed amortization schedules
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto">
        {/* Loan Types */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <button
            onClick={() => setLoanData({ ...loanData, loanType: 'mortgage' })}
            className={`p-6 rounded-lg shadow-md text-center transition-all ${
              loanData.loanType === 'mortgage'
                ? 'bg-purple-600 text-white shadow-xl scale-105'
                : 'bg-white text-gray-700 hover:shadow-lg'
            }`}
          >
            <FaHome className="text-4xl mx-auto mb-3" />
            <h3 className="font-bold text-lg">Mortgage</h3>
            <p className="text-sm mt-1 opacity-80">Home loans</p>
          </button>

          <button
            onClick={() => setLoanData({ ...loanData, loanType: 'auto', term: 5, amount: 30000 })}
            className={`p-6 rounded-lg shadow-md text-center transition-all ${
              loanData.loanType === 'auto'
                ? 'bg-purple-600 text-white shadow-xl scale-105'
                : 'bg-white text-gray-700 hover:shadow-lg'
            }`}
          >
            <FaCar className="text-4xl mx-auto mb-3" />
            <h3 className="font-bold text-lg">Auto Loan</h3>
            <p className="text-sm mt-1 opacity-80">Car financing</p>
          </button>

          <button
            onClick={() => setLoanData({ ...loanData, loanType: 'personal', term: 3, amount: 15000 })}
            className={`p-6 rounded-lg shadow-md text-center transition-all ${
              loanData.loanType === 'personal'
                ? 'bg-purple-600 text-white shadow-xl scale-105'
                : 'bg-white text-gray-700 hover:shadow-lg'
            }`}
          >
            <FaMoneyBillWave className="text-4xl mx-auto mb-3" />
            <h3 className="font-bold text-lg">Personal Loan</h3>
            <p className="text-sm mt-1 opacity-80">General purpose</p>
          </button>
        </div>

        {/* Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <LoanForm
              loanData={loanData}
              onChange={setLoanData}
              onCalculate={() => calculateLoan(loanData)}
            />
          </div>

          <div className="lg:col-span-2">
            {results ? (
              <>
                <Results results={results} loanData={loanData} />
                <AmortizationTable schedule={results.amortizationSchedule} />
              </>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <p className="text-gray-600 text-lg">
                  Enter your loan details and click "Calculate" to see results
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto mt-16">
        <div className="bg-white rounded-lg shadow-md p-6 text-center text-gray-600">
          <p className="mb-2">© 2026 Loan Calculator. Free financial planning tool.</p>
          <p className="text-sm">
            Results are estimates. Consult with a financial advisor for personalized advice.
          </p>
        </div>
      </footer>
    </main>
  )
}
