import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'

import './globals.css'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { BackToTop } from '@/components/back-to-top'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  title: 'Riad Zaytouna | Modern Moroccan Fusion Restaurant in Marrakech',
  description:
    'Experience traditional Moroccan cuisine reimagined with modern elegance at Riad Zaytouna. Located in the heart of Marrakech\'s Medina, we offer an unforgettable dining experience.',
  keywords: 'Moroccan restaurant, Marrakech, Riad, tagine, couscous, fine dining, Medina',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <BackToTop />
      </body>
    </html>
  )
}
