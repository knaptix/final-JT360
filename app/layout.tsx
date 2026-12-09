import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, DM_Sans } from 'next/font/google'
import { SiteMotion } from '@/components/site-motion'
import './globals.css'
import './redesign.css'
import './motion.css'
import './typography.css'

const bodyFont = DM_Sans({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const displayFont = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' })
export const metadata: Metadata = { title: 'JUSTTRAVEL360 | We build through travel', description: 'Discover thoughtfully curated journeys, meaningful connections and adventures worth remembering.' }
export const viewport: Viewport = { themeColor: '#173F35' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background"><body className={`${bodyFont.variable} ${displayFont.variable} font-sans antialiased`}><SiteMotion/>{children}</body></html>
}
