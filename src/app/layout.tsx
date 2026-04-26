import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Aktaş Hukuk Bürosu | Av. Fatih Aktaş — Çanakkale & Biga',
  description:
    'Av. Fatih Aktaş, Çanakkale-Biga ve çevre illerinde ceza, aile, iş, gayrimenkul ve ticaret hukukunda profesyonel hukuki danışmanlık ve dava takibi hizmetleri sunmaktadır.',
  keywords:
    'avukat, hukuk bürosu, Çanakkale avukat, Biga avukat, Fatih Aktaş, hukuki danışmanlık, ceza hukuku, aile hukuku',
  openGraph: {
    title: 'Aktaş Hukuk Bürosu | Av. Fatih Aktaş',
    description: 'Çanakkale-Biga ve çevre illerinde güvenilir hukuk hizmeti',
    locale: 'tr_TR',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${playfair.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  )
}
