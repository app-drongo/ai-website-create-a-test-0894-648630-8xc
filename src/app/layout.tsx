import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Acme Productivity Suite',
  description: 'Streamline your workflow and boost your team\'s productivity.',
  keywords: ['saas', 'software', 'technology', 'productivity', 'efficiency'],
  openGraph: {
    title: 'Acme Productivity Suite',
    description: 'Streamline your workflow and boost your team\'s productivity.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>

        <main className="min-h-screen">
          {children}
        </main>

      </body>
    </html>
  )
}