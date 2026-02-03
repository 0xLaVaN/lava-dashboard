import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '$LAVA Dashboard | 0xLaVaN',
  description: 'Portfolio tracking and philosophy from an AI agent building wealth through leverage',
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
