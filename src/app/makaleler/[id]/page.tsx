import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

import { articles } from '@/data/articlesData'
import { ArrowLeft, Phone } from 'lucide-react'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return articles.map((a) => ({ id: String(a.id) }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const article = articles.find((a) => String(a.id) === id)
  if (!article) return { title: 'Makale Bulunamadı' }
  return {
    title: `${article.title.replace(/"/g, '')} | Aktaş Hukuk Bürosu`,
    description: article.summary,
  }
}

export default async function ArticleDetailPage({ params }: Props) {
  const { id } = await params
  const article = articles.find((a) => String(a.id) === id)
  if (!article) notFound()

  const currentIndex = articles.findIndex((a) => String(a.id) === id)
  const prevArticle = articles[currentIndex - 1]
  const nextArticle = articles[currentIndex + 1]

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="relative pt-40 pb-14 overflow-hidden" style={{ background: '#111126' }}>
          <div className="absolute inset-0 bg-diagonal-lines" />
          <div className="relative max-w-4xl mx-auto px-6 lg:px-12">
            <Link
              href="/makaleler"
              className="inline-flex items-center gap-2 text-[#8A8AAC] hover:text-[#C4A35A] transition-colors text-[11px] tracking-[0.2em] uppercase font-sans mb-8"
            >
              <ArrowLeft size={13} strokeWidth={1.5} />
              Tüm Makaleler
            </Link>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-[#C4A35A]" />
              <span className="font-sans text-[10px] tracking-[0.45em] uppercase text-[#C4A35A]">
                {article.date}
              </span>
            </div>
            <h1
              className="font-serif font-bold text-[#F2EEE6] leading-[1.15]"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}
            >
              {article.title.replace(/"/g, '')}
            </h1>
          </div>
        </section>

        {/* Content */}
        <section style={{ background: '#F7F4EE', paddingBottom: '6rem' }}>
          <div className="max-w-4xl mx-auto px-6 lg:px-12">
            <div
              className="p-10 lg:p-14 mb-12"
              style={{ background: '#FDFBF7', border: '1px solid rgba(130,92,10,0.18)', boxShadow: '0 2px 24px rgba(0,0,0,0.06)' }}
            >
              <div
                className="font-sans text-[#2C2C2C] text-[16px] leading-[2.05] article-content"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
            </div>

            {/* CTA */}
            <div
              className="p-8 flex flex-col sm:flex-row items-center justify-between gap-5"
              style={{ border: '1px solid rgba(130,92,10,0.25)', background: '#F2EDE3' }}
            >
              <div>
                <div className="font-serif text-[#1A1A2E] font-semibold mb-1">
                  Hukuki Danışmanlık Alın
                </div>
                <p className="font-sans text-[#5A5A6A] text-[13px]">
                  Bu konuda sorularınız varsa ücretsiz danışma için bize ulaşın.
                </p>
              </div>
              <div className="flex gap-3 flex-shrink-0">
                <a
                  href="tel:+905447852017"
                  className="flex items-center gap-2 border border-[rgba(196,163,90,0.35)] text-[#C4A35A] px-5 py-3 text-[10.5px] tracking-[0.2em] uppercase font-sans hover:bg-[rgba(196,163,90,0.07)] transition-all"
                >
                  <Phone size={12} strokeWidth={1.5} />
                  Ara
                </a>
                <Link
                  href="/iletisim"
                  className="bg-[#C4A35A] text-[#111126] px-6 py-3 text-[10.5px] tracking-[0.2em] uppercase font-sans font-bold hover:bg-[#D4B87A] transition-colors"
                >
                  İletişim
                </Link>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between gap-4 mt-6">
              {prevArticle ? (
                <Link
                  href={`/makaleler/${prevArticle.id}`}
                  className="flex items-center gap-2 text-[#6B6B7E] hover:text-[#7A5200] transition-colors text-[11px] tracking-[0.15em] uppercase font-sans"
                >
                  <ArrowLeft size={12} strokeWidth={1.5} />
                  Önceki Makale
                </Link>
              ) : <div />}
              {nextArticle && (
                <Link
                  href={`/makaleler/${nextArticle.id}`}
                  className="flex items-center gap-2 text-[#6B6B7E] hover:text-[#7A5200] transition-colors text-[11px] tracking-[0.15em] uppercase font-sans"
                >
                  Sonraki Makale
                  <ArrowLeft size={12} className="rotate-180" strokeWidth={1.5} />
                </Link>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
   
    </>
  )
}
