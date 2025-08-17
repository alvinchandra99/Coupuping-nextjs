import type { Metadata } from 'next'
import { Baloo_2, Lato } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const baloo2 = Baloo_2({
  subsets: ['latin'],
  variable: '--font-baloo2',
  display: 'swap',
})

const lato = Lato({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-lato',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Copuping - Top Up Robux Tercepat, Termurah, dan Aman',
  description: 'Proses instan, harga bersahabat, dan pastinya terpercaya.',
  keywords: 'robux, top up, roblox, copuping, murah, cepat, aman',
  authors: [{ name: 'Copuping' }],
  openGraph: {
    title: 'Copuping - Top Up Robux Tercepat, Termurah, dan Aman',
    description: 'Proses instan, harga bersahabat, dan pastinya terpercaya.',
    url: 'https://copuping.com',
    siteName: 'Copuping',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Copuping - Top Up Robux Tercepat, Termurah, dan Aman',
    description: 'Proses instan, harga bersahabat, dan pastinya terpercaya.',
    creator: '@copupings',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className={`${baloo2.variable} ${lato.variable}`}>
      <body className="font-body antialiased bg-bg-primary text-text-primary">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
