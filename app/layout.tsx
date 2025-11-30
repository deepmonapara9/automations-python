import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { LenisProvider } from '@/components/layout/LenisProvider'
import { MotionWrapper } from '@/components/layout/MotionWrapper'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter'
})

export const metadata: Metadata = {
  title: {
    default: 'AutoSyncer Dark Core',
    template: '%s | AutoSyncer Dark Core'
  },
  description: 'Production-ready automation sync for modern teams. Build faster, deploy smarter, scale seamlessly.',
  keywords: ['automation', 'sync', 'saas', 'productivity', 'development'],
  authors: [{ name: 'AutoSyncer Team' }],
  creator: 'AutoSyncer',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://autosyncer.com',
    title: 'AutoSyncer Dark Core',
    description: 'Production-ready automation sync for modern teams.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'AutoSyncer Dark Core',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AutoSyncer Dark Core',
    description: 'Production-ready automation sync for modern teams.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
  themeColor: '#000000',
  colorScheme: 'dark',
  manifest: '/manifest.json',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`min-h-screen bg-background font-sans antialiased ${inter.variable}`}>
        <LenisProvider>
          <MotionWrapper>
            {children}
          </MotionWrapper>
        </LenisProvider>
      </body>
    </html>
  )
}