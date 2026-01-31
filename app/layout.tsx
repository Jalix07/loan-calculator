import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Loan Calculator - Free Mortgage, Auto & Personal Loan Calculator with Amortization',
  description: 'Calculate monthly payments for mortgage, car loan, and personal loans. View detailed amortization schedule, compare loans, and make smart financial decisions. Free online calculator!',
  keywords: 'loan calculator, mortgage calculator, car loan calculator, amortization schedule, payment calculator, interest calculator, loan comparison',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
