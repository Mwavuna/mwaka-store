import type { Metadata } from 'next'
import '../index.css'
import '../App.css'

// Required Next.js route metadata export.
// oxlint-disable-next-line react/only-export-components
export const metadata: Metadata = {
  title: 'Mwaka Store - Deras and Mabuyu',
  description: 'Shop beautiful Deras and delicious Mabuyu from Mwaka Store.',
  applicationName: 'Mwaka Store',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
