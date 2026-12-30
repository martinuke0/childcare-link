import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ChildCare Link | Find Trusted Childcare in Shortage Areas',
  description: 'Match parents with licensed and home-based childcare providers in US deserts — rural areas, Arizona, and high-demand suburbs.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
