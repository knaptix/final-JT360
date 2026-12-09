import type { Metadata, Viewport } from 'next'
import { Inter, Manrope } from 'next/font/google'
import { SiteMotion } from '@/components/site-motion'
import './globals.css'
import './redesign.css'
import './motion.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' })
export const metadata: Metadata = { title: 'JUSTTRAVEL360 | We build through travel', description: 'Discover thoughtfully curated journeys, meaningful connections and adventures worth remembering.' }
export const viewport: Viewport = { themeColor: '#173F35' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background"><body className={`${inter.variable} ${manrope.variable} font-sans antialiased`}><SiteMotion/>{children}</body></html>
}
