import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import Link from 'next/link'
import { MapPin, Scale, ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'İletişim | Aktaş Hukuk Bürosu',
  description: 'Av. Fatih Aktaş ile iletişime geçin. Biga, Çanakkale ofisimizde ücretsiz danışma randevusu alın.',
}

export default function IletisimPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section
          className="relative pt-40 pb-16 overflow-hidden"
          style={{ background: '#111126' }}
        >
          <div className="absolute inset-0 bg-diagonal-lines" />
          <div
            className="absolute inset-0"
            style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(196,163,90,0.05) 0%, transparent 55%)' }}
          />
          <div className="relative max-w-7xl mx-auto px-6 lg:px-12 text-center">
           
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-10 bg-[#C4A35A]" />
              <span className="font-sans text-[10px] tracking-[0.45em] uppercase text-[#C4A35A]">
                Bize Ulaşın
              </span>
              <div className="h-px w-10 bg-[#C4A35A]" />
            </div>
            <h1
              className="font-serif font-bold text-[#F2EEE6] mb-5"
              style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)' }}
            >
              İletişim
            </h1>
            <p className="font-sans text-[#8A8A9E] text-[15px] max-w-md mx-auto leading-relaxed">
              Tüm hukuki sorunlarınızın çözümünü görüşmek için bize ulaşabilirsiniz.
            </p>
          </div>
        </section>

        <Contact hideHeader />

        {/* Map placeholder */}
        <section
          className="py-16"
          style={{ background: '#F0EBE0', borderTop: '1px solid rgba(110,74,0,0.12)' }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div
              className="relative flex items-center justify-center"
              style={{
                height: 280,
                background: '#FDFBF7',
                border: '1px solid rgba(110,74,0,0.2)',
              }}
            >
              <div className="absolute top-4 left-4 w-6 h-6 border-t border-l border-[#7A5200]" style={{ opacity: 0.35 }} />
              <div className="absolute bottom-4 right-4 w-6 h-6 border-b border-r border-[#7A5200]" style={{ opacity: 0.35 }} />

              <div className="text-center">
                <div
                  className="w-12 h-12 flex items-center justify-center mx-auto mb-4"
                  style={{ border: '1px solid rgba(110,74,0,0.28)' }}
                >
                  <MapPin size={20} style={{ color: '#BFA243' }} strokeWidth={1.3} />
                </div>
                <p className="font-sans text-[#5A5A6A] text-[13px]">Biga, Çanakkale</p>
                <a
                  href="https://maps.google.com/?q=Biga,Çanakkale"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 text-[#7A5200] text-[11px] tracking-[0.2em] uppercase font-sans hover:text-[#5A3800] transition-colors duration-200"
                >
                  <Scale size={11} strokeWidth={1.5} />
                  Google Maps&apos;te Görüntüle
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
