import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { articles } from '@/data/articlesData'
import { ArrowRight, ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Makaleler | Aktaş Hukuk Bürosu',
  description: 'Av. Fatih Aktaş tarafından kaleme alınan hukuki makaleler ve bilgilendirici içerikler.',
}

export default function MakalelerPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="relative pt-40 pb-20 overflow-hidden" style={{ background: '#111126' }}>
          <div className="absolute inset-0 bg-diagonal-lines" />
          <div
            className="absolute inset-0"
            style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(196,163,90,0.05) 0%, transparent 55%)' }}
          />
          <div className="relative max-w-7xl mx-auto px-6 lg:px-12 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[#8A8AAC] hover:text-[#C4A35A] transition-colors text-[11px] tracking-[0.2em] uppercase font-sans mb-8"
            >
              <ArrowLeft size={13} strokeWidth={1.5} />
              Ana Sayfa
            </Link>
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-10 bg-[#C4A35A]" />
              <span className="font-sans text-[10px] tracking-[0.45em] uppercase text-[#C4A35A]">Blog & Makaleler</span>
              <div className="h-px w-10 bg-[#C4A35A]" />
            </div>
            <h1
              className="font-serif font-bold text-[#F2EEE6] mb-5"
              style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)' }}
            >
              Hukuki Makaleler
            </h1>
         
          </div>
        </section>

        {/* Articles Grid */}
        <section className="section-py" style={{ background: '#F7F4EE' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[rgba(130,92,10,0.15)]">
              {articles.map((article, i) => (
                <Link
                  key={article.id}
                  href={`/makaleler/${article.id}`}
                  className="group bg-[#FDFBF7] p-8 hover:bg-[#F5F0E8] transition-colors duration-300 flex flex-col relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-0 group-hover:w-full h-px bg-[#7A5200] transition-all duration-500" />

                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className="font-sans text-[9px] tracking-[0.35em] uppercase px-3 py-1"
                      style={{ border: '1px solid rgba(110,74,0,0.3)', color: '#BFA243' }}
                    >
                      Makale #{String(i + 1).padStart(2, '0')}
                    </div>
                    <div className="h-px flex-1 bg-[rgba(110,74,0,0.12)]" />
                  </div>

                  <h2 className="font-serif text-[#1A1A1A] text-[18px] font-semibold leading-[1.4] mb-3 group-hover:text-[#5A3800] transition-colors duration-300">
                    {article.title.replace(/"/g, '')}
                  </h2>

                  <p className="font-sans text-[#32324A] text-[13.5px] leading-[1.8] flex-1 mb-5">
                    {article.summary}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="font-sans text-[10.5px] text-[#525265]">{article.date}</span>
                    <div className="flex items-center gap-1.5 text-[#7A5200] text-[10px] tracking-[0.2em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span>Oku</span>
                      <ArrowRight size={11} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
  
    </>
  )
}
