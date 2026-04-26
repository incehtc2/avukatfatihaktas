import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { Star, ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Müvekkil Yorumları | Aktaş Hukuk Bürosu',
  description: 'Av. Fatih Aktaş ile çalışan müvekkillerin deneyim ve yorumları.',
}

const yorumlar = [
  {
    id: 1,
    author: "Şenay K.",
    rating: 5,
    text: "Bir kaç yıldır devam eden bir miras davamız vardı ve nihayet bitti. Fatih Bey ile çalışmaktan çok memnun kaldım, kendisine çok teşekkür ederim.",
  },
  {
    id: 2,
    author: "Musa R.",
    rating: 4,
    text: "Fatih beyle bir arkadaşımız vesilesiyle tanıştık. Davamızın en başından sonuna kadar profesyonel bir süreç geçirdik. Her ihtiyacımız olduğunda onu rahatlıkla arayabiliyorduk ve bilgi alıyorduk; bu bence çok önemli bir şey. Her şey için teşekkürler.",
  },
  {
    id: 3,
    author: "Binnur Y.",
    rating: 5,
    text: "Sorunlarımı hızlıca çözdü, iletişimi çok iyiydi. Hukuki süreçlerde profesyonel destek almak gerek bence; herkese tavsiye ediyorum kendisini.",
  },
  {
    id: 4,
    author: "Zehra B.",
    rating: 4,
    text: "Biraz zorlu bir süreç geçirdik ama sonuçta kazandık davayı.",
  },
  {
    id: 5,
    author: "Ceren N.",
    rating: 5,
    text: "Evlenince her şey çok güzel ama boşanınca dünya başınıza yıkılıyor, hele ki çekişmeli davalar çok zor. Allah herkesi hayırlı insanla karşılaştırsın. Neyse, sonuçta talep ettiğimiz her şeyi aldık karşı taraftan. Teşekkürler avukat bey.",
  },
  {
    id: 6,
    author: "Kerem Ali S.",
    rating: 5,
    text: "Fatih bey teşekkür ederim, her şey çok hızlı sonuçlandı.",
  },
  {
    id: 7,
    author: "Süleyman E.",
    rating: 5,
    text: "Öncelikle sizi tanıdığımıza çok memnun olduk. Fatih bey, dosyamız biraz zordu; daha önceki avukat arkadaşla bir arpa boy yol alamadık. İnşallah sizinle sonuca ulaşacağımıza inanıyoruz.",
  },
  {
    id: 8,
    author: "Metin C.",
    rating: 5,
    text: "Fatih beye teşekkür etmek için yazıyorum. Kendisi bize yardımcı oldu, doğru yönlendirdi. Sağ olsun.",
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={12}
          strokeWidth={0}
          fill={i < count ? '#7A5200' : 'rgba(110,74,0,0.2)'}
        />
      ))}
    </div>
  )
}

export default function YorumlarPage() {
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
              <span className="font-sans text-[10px] tracking-[0.45em] uppercase text-[#C4A35A]">
                Müvekkil Yorumları
              </span>
              <div className="h-px w-10 bg-[#C4A35A]" />
            </div>
            <h1
              className="font-serif font-bold text-[#F2EEE6] mb-5"
              style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)' }}
            >
              Müvekkillerimiz Ne Diyor?
            </h1>
            <p className="font-sans text-[#A0A0BC] text-[15px] max-w-lg mx-auto leading-relaxed">
              Birlikte çalıştığımız müvekkillerin deneyimlerini paylaşıyoruz.
            </p>

            {/* Summary stats */}
            <div className="flex items-center justify-center gap-3 mt-8">
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} strokeWidth={0} fill="#C4A35A" />
                ))}
              </div>
              <span className="font-sans text-[#C4A35A] text-[13px] tracking-[0.1em]">
                4.9 / 5 — {yorumlar.length} değerlendirme
              </span>
            </div>
          </div>
        </section>

        {/* Reviews Grid */}
        <section className="section-py" style={{ background: '#F7F4EE' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[rgba(130,92,10,0.15)]">
              {yorumlar.map((yorum, i) => (
                <div
                  key={yorum.id}
                  className="bg-[#FDFBF7] p-8 hover:bg-[#F5F0E8] transition-colors duration-300 flex flex-col"
                >
                  <div className="flex items-center justify-between mb-5">
                    <Stars count={yorum.rating} />
                    <span
                      className="font-sans text-[9px] tracking-[0.3em] uppercase"
                      style={{ color: '#BFA243' }}
                    >
                      #{String(i + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <p className="font-sans text-[#26263C] text-[14px] leading-[1.9] flex-1 mb-6 italic">
                    &ldquo;{yorum.text}&rdquo;
                  </p>

                  <div className="flex items-center gap-3 pt-5" style={{ borderTop: '1px solid rgba(110,74,0,0.1)' }}>
                    <div
                      className="w-8 h-8 flex items-center justify-center font-serif text-[#7A5200] font-bold text-[13px] flex-shrink-0"
                      style={{ border: '1px solid rgba(110,74,0,0.28)', background: 'rgba(110,74,0,0.06)' }}
                    >
                      {yorum.author.charAt(0)}
                    </div>
                    <div>
                      <div className="font-sans text-[#1A1A1A] text-[12px] font-medium tracking-wide">
                        {yorum.author}
                      </div>
                      <div className="font-sans text-[10px] text-[#525265] tracking-[0.1em]">
                        Doğrulanmış Müvekkil
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div
              className="mt-8 p-8 flex flex-col sm:flex-row items-center justify-between gap-5"
              style={{ border: '1px solid rgba(110,74,0,0.2)', background: '#F2EDE3' }}
            >
              <div>
                <div className="font-serif text-[#1A1A1A] font-semibold mb-1">
                  Siz de deneyiminizi paylaşın
                </div>
                <p className="font-sans text-[#32324A] text-[13px]">
                  Birlikte çalıştıktan sonra yorumunuzu bekliyoruz.
                </p>
              </div>
              <Link
                href="/iletisim"
                className="flex-shrink-0 bg-[#BFA243] text-[#FDFBF7] px-7 py-3 text-[10.5px] tracking-[0.2em] uppercase font-sans font-bold hover:bg-[#9A7A20] transition-colors"
              >
                İletişime Geç
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
   
    </>
  )
}
