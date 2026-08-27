import type { Metadata, Viewport } from 'next';
import { Providers } from '@/components/Providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'FitBox AI - Your Personal AI Fitness Trainer',
  description: 'Get personalized nutrition plans, workout programs, and AI-powered food scanning. Your pocket personal trainer.',
  keywords: ['fitness', 'nutrition', 'workout', 'calorie calculator', 'meal plan', 'AI trainer', 'personal trainer'],
  authors: [{ name: 'FitBox AI' }],
  creator: 'FitBox AI',
  publisher: 'FitBox AI',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://fitbox.ai',
    siteName: 'FitBox AI',
    title: 'FitBox AI - Your Personal AI Fitness Trainer',
    description: 'Get personalized nutrition plans, workout programs, and AI-powered food scanning.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'FitBox AI',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FitBox AI',
    description: 'Your Personal AI Fitness Trainer',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/icon-192.png',
    shortcut: '/icon-192.png',
    apple: '/icon-192.png',
  },
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'FitBox AI',
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  backgroundColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;900&family=Montserrat:wght@400;500;600;700;800;900&display=swap" 
          rel="stylesheet" 
        />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0A0A0A" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="FitBox AI" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/icon-512.png" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body className="min-h-screen bg-dark-500 text-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}