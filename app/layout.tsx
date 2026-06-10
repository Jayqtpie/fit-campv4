import type { Metadata } from 'next'
import { Cormorant_Garamond, Jost, Pinyon_Script } from 'next/font/google'
import CursorFollower from '../components/CursorFollower'
import ScrollProgress from '../components/ScrollProgress'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant-var',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-jost-var',
})

const pinyonScript = Pinyon_Script({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-pinyon-var',
})

export const metadata: Metadata = {
  title: 'Grooms Get Ready — Bespoke Personal Training for Your Big Day',
  description: 'Elite, bespoke personal training to get grooms in peak shape for their wedding. Training, nutrition and full support, built around you.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable} ${pinyonScript.variable}`}>
      <body>
        <ScrollProgress />
        <CursorFollower />
        {children}
      </body>
    </html>
  )
}
