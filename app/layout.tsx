import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Invoice Payment Tracker — Chase Overdue Contractor Payments',
  description: 'Monitor invoice payment status, send automated follow-ups, and track payment patterns by client. Built for freelancers, consultants, and agencies.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="52e9e0fd-3814-4511-98da-fe1ab51e3bbd"></script>
      </head>
      <body style={{ backgroundColor: '#0d1117', color: '#c9d1d9', fontFamily: 'system-ui, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
