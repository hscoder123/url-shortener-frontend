import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SNIP — URL Shortener',
  description: 'Shorten URLs. Track clicks. Share smarter.',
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
