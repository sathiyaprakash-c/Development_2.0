import './globals.css'
import type { Metadata, Viewport } from 'next'

export const metadata: Metadata = {
  title: 'BugBoard Pro v2',
  description: 'Modern bug tracking learning app',
  manifest: '/manifest.json'
}

export const viewport: Viewport = { themeColor: '#6366f1' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
