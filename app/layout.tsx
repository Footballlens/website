import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'The Football Lens — See Football Differently',
    template: '%s | The Football Lens',
  },
  description: 'AI-powered football news, live scores, transfers and analysis in English and Arabic.',
  keywords: ['football', 'soccer', 'news', 'transfers', 'live scores', 'Premier League', 'La Liga', 'Champions League'],
  openGraph: {
    type: 'website',
    url: 'https://thefootballlens.com',
    siteName: 'The Football Lens',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'The Football Lens' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ThefootballLens',
    creator: '@ThefootballLens',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:wght@400;700;800;900&family=Barlow:wght@400;600;700&family=Cairo:wght@400;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>{children}</body>
    </html>
  )
}
