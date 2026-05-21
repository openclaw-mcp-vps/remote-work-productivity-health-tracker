import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'WorkWell — Remote Work Health & Productivity Tracker',
  description: 'Track screen time, breaks, and posture. Correlate health metrics with productivity scores and get personalized recommendations for remote workers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="7bd18b70-0748-4a65-907b-fee6cb15c06a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
