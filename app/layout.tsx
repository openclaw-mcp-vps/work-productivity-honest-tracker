import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'HonestTrack — Anonymous Productivity Reality Tracker',
  description: 'Privately track actual productive work time vs reported time. Local-first, anonymous, and brutally honest about your real productivity.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4d203565-6087-4eba-940c-1e469a7c03aa"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
