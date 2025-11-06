import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Project Tracker Dashboard',
  description: 'Track your projects and tasks efficiently',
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
