import type { Metadata } from 'next'
import { Instrument_Serif, DM_Mono, Inter } from 'next/font/google'
import './globals.css'

const serif = Instrument_Serif({ weight: '400', style: ['normal', 'italic'], subsets: ['latin'], variable: '--font-serif' })
const mono = DM_Mono({ weight: ['400', '500'], subsets: ['latin'], variable: '--font-mono' })
const sans = Inter({ subsets: ['latin'], variable: '--font-sans' })

export const metadata: Metadata = {
  title: 'Liang-Chieh (Nia) Lee',
  description:
    'Undergraduate researcher at National Taiwan University working on the reliability and evaluation of language and speech-language models.',
  icons: { icon: '/favicon.svg' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${mono.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  )
}
