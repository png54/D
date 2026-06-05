import type { Metadata } from 'next'
import { Cairo } from 'next/font/google'
import { ThemeProvider } from '@/components/ui/theme-provider'
import { Toaster } from '@/components/ui/toaster'
import './globals.css'

const cairo = Cairo({ 
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cairo',
})

export const metadata: Metadata = {
  title: 'خدماتي - منصة الحرفيين المحترفين في الجزائر',
  description: 'ابحث عن حرفي محترف قريب منك في الجزائر. كهربائي، سباك، نجار، دهان وأكثر. تقييمات حقيقية وأسعار تنافسية.',
  keywords: 'حرفي, خدمات منزلية, صيانة, كهربائي, سباك, نجار, الجزائر',
  authors: [{ name: 'Khadamati Platform' }],
  openGraph: {
    title: 'خدماتي - منصة الحرفيين المحترفين',
    description: 'أفضل الحرفيين في الجزائر في مكان واحد',
    url: 'https://khadamati.com',
    siteName: 'خدماتي',
    images: [
      {
        url: 'https://khadamati.com/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'ar_DZ',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'خدماتي - منصة الحرفيين المحترفين',
    description: 'ابحث عن حرفي محترف في الجزائر',
    images: ['https://khadamati.com/twitter-image.jpg'],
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
  verification: {
    google: 'your-google-verification-code',
  },
  alternates: {
    canonical: 'https://khadamati.com',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={`${cairo.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}