import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Scale, GraduationCap, MapPin } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Av. Fatih Aktaş Hakkında | Aktaş Hukuk Bürosu',
  description:
    'Av. Fatih Aktaş\'ın kariyer hikayesi, uzmanlık alanları ve hukuki yaklaşımı hakkında bilgi alın.',
}

const timeline = [
  { year: '2019', event: 'Hukuk Fakültesi mezuniyeti ve stajın tamamlanması' },
  { year: '2020', event: 'Çanakkale (Biga) Barosu\'na kayıt ve kariyerin başlangıcı' },
  { year: '2020', event: 'Aktaş Hukuk Bürosu\'nun Biga\'da kurulması' },
  { year: '2022', event: 'Ceza ve aile hukukunda yoğun uzmanlık kazanımı' },
  
  { year: '2023', event: 'Ticaret ve gayrimenkul hukuku portföyünün genişletilmesi' },
  { year: '2026', event: '75+ başarılı dava ve %98 müvekkil memnuniyeti' },
]

const values = [
  { title: 'Dürüstlük', desc: 'Her müvekkile gerçekçi ve şeffaf bir hukuki değerlendirme.' },
  { title: 'Kararlılık', desc: 'Haklarınız için her hukuki yolu sonuna kadar kullanma.' },
  { title: 'Ulaşılabilirlik', desc: 'Sorularınıza her zaman, zamanında yanıt.' },
  { title: 'Gizlilik', desc: 'Paylaştığınız her bilgi tam güvence altında.' },
]

const stats = [
  { value: '6+', label: 'Yıl Deneyim' },
  { value: '75+', label: 'Başarılı Dava' },
  { value: '%98', label: 'Müvekkil Memnuniyeti' },
]

export default function HakkimdaPage() {
  return (
    <>
      <Header />
      <main>

        {/* ── Hero ── */}
        <section
          className="relative pt-40 pb-20 overflow-hidden"
          style={{ background: '#111126' }}
        >
          <div className="absolute inset-0 bg-diagonal-lines" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(196,163,90,0.05) 0%, transparent 60%)',
            }}
          />
          <div className="relative max-w-5xl mx-auto px-6 lg:px-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[#8A8AAC] hover:text-[#C4A35A] transition-colors text-[11px] tracking-[0.2em] uppercase font-sans mb-10"
            >
              <ArrowLeft size={13} strokeWidth={1.5} />
              Ana Sayfa
            </Link>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-10 bg-[#C4A35A]" />
              <span className="font-sans text-[10px] tracking-[0.45em] uppercase text-[#C4A35A]">
                Hakkımda
              </span>
            </div>
            <h1
              className="font-serif font-bold text-[#F2EEE6] mb-3"
              style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)' }}
            >
              Av. Fatih Aktaş
            </h1>
            <div className="flex items-center gap-2">
              <Scale size={12} strokeWidth={1.5} style={{ color: '#C4A35A' }} />
              <span className="font-sans text-[#8A8AAC] text-[13px] tracking-[0.15em]">
                Hukuk Avukatı — Biga, Çanakkale
              </span>
            </div>
          </div>
        </section>

        {/* ── Photo + Bio ── */}
        <section className="section-py" style={{ background: '#F7F4EE' }}>
          <div className="max-w-5xl mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-[360px_1fr] gap-14 lg:gap-20 items-start">

              {/* Photo */}
              <div className="relative">
                <div
                  className="relative overflow-hidden"
                  style={{
                    border: '1px solid rgba(110,74,0,0.22)',
                    boxShadow: '0 4px 24px rgba(0,0,0,0.07)',
                  }}
                >
                  <div className="absolute top-3 left-3 w-5 h-5 border-t border-l border-[#C4A35A] z-10" style={{ opacity: 0.55 }} />
                  <div className="absolute top-3 right-3 w-5 h-5 border-t border-r border-[#C4A35A] z-10" style={{ opacity: 0.55 }} />
                  <div className="absolute bottom-3 left-3 w-5 h-5 border-b border-l border-[#C4A35A] z-10" style={{ opacity: 0.55 }} />
                  <div className="absolute bottom-3 right-3 w-5 h-5 border-b border-r border-[#C4A35A] z-10" style={{ opacity: 0.55 }} />
                  <Image
                    src="/fotoF.jpg"
                    alt="Av. Fatih Aktaş"
                    width={600}
                    height={720}
                    className="w-full object-cover"
                    style={{ filter: 'grayscale(10%) contrast(1.04)' }}
                  />
                
                </div>

                {/* Stats below photo */}
                <div
                  className="grid grid-cols-3 gap-px mt-px"
                  style={{ background: 'rgba(130,92,10,0.18)' }}
                >
                  {stats.map((s) => (
                    <div key={s.label} className="bg-[#FDFBF7] py-4 text-center">
                      <div className="font-serif font-bold text-gradient-gold leading-none mb-1" style={{ fontSize: 20 }}>
                        {s.value}
                      </div>
                      <div className="font-sans text-[9px] tracking-[0.2em] uppercase text-[#44445A]">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bio */}
              <div>
                <h2
                  className="font-serif font-bold text-[#1A1A1A] leading-[1.2] mb-7"
                  style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)' }}
                >
                  Hukuka Adanmış <br />
                  <span className="text-gradient-gold italic">Bir Kariyer</span>
                </h2>

                <div className="flex flex-col gap-5 font-sans text-[#26263C] leading-[1.95] mb-10" style={{ fontSize: 14.5 }}>
                  <p>
                    Av. Fatih Aktaş, hukuk mesleğine başladığı ilk günden itibaren müvekkillerinin
                    haklarını en kararlı ve etkin biçimde savunmayı temel ilke olarak benimsemiştir.
                    Biga&apos;da kurduğu ofisinde bölge insanının hukuki ihtiyaçlarına özgün ve kişisel
                    çözümler üretmektedir.
                  </p>
                  <p>
                    Ceza, aile, iş, gayrimenkul ve ticaret hukuku alanlarında yüzlerce davayı başarıyla
                    sonuçlandırmıştır. Çanakkale ve çevre ilçelerin yargı yapısını derinlemesine tanıması,
                    müvekkillerine rakipsiz bir yerel avantaj sağlamaktadır.
                  </p>
                  <p>
                    Her müvekkile özel hazırladığı savunma stratejileri ve hukuki süreçleri sade bir dille
                    aktarma yaklaşımı, müvekkil memnuniyetinin %98&apos;in üzerinde seyretmesinin temel nedenidir.
                  </p>
                </div>

                {/* Values */}
                <div className="grid sm:grid-cols-2 gap-3 mb-10">
                  {values.map((v) => (
                    <div
                      key={v.title}
                      className="p-5 hover:bg-[#F0EAD8] transition-colors duration-300"
                      style={{
                        background: '#FDFBF7',
                        border: '1px solid rgba(110,74,0,0.13)',
                      }}
                    >
                      <div className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#7A5200] mb-2">
                        {v.title}
                      </div>
                      <p className="font-sans text-[13px] text-[#32324A] leading-relaxed">
                        {v.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/iletisim"
                    className="inline-flex items-center gap-3 bg-[#BFA243] text-[#FDFBF7] px-7 py-3.5 text-[10.5px] tracking-[0.25em] uppercase font-sans font-bold hover:bg-[#9A7A20] transition-colors duration-300 group"
                  >
                    Randevu Al
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    href="/hizmetler"
                    className="inline-flex items-center gap-3 border border-[rgba(110,74,0,0.3)] text-[#2C2C2C] px-7 py-3.5 text-[10.5px] tracking-[0.25em] uppercase font-sans hover:border-[rgba(110,74,0,0.55)] hover:text-[#7A5200] transition-all duration-300"
                  >
                    Hizmetlerim
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Timeline ── */}
        <section
          className="section-py"
          style={{
            background: '#FDFBF7',
            borderTop: '1px solid rgba(110,74,0,0.1)',
            borderBottom: '1px solid rgba(110,74,0,0.1)',
          }}
        >
          <div className="max-w-5xl mx-auto px-6 lg:px-12">
            <div className="flex items-center gap-4 mb-12">
              <div className="h-px w-10 bg-[#C4A35A]" />
              <span className="font-sans text-[10px] tracking-[0.45em] uppercase text-[#7A5200]">
                Kariyer
              </span>
            </div>

            <div className="max-w-2xl">
              {timeline.map((item, i) => (
                <div key={item.year} className="flex gap-8 group">
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div
                      className="w-7 h-7 flex items-center justify-center group-hover:border-[rgba(110,74,0,0.45)] transition-colors duration-300"
                      style={{ border: '1px solid rgba(110,74,0,0.22)' }}
                    >
                      <div className="w-1.5 h-1.5 bg-[#BFA243]" />
                    </div>
                    {i < timeline.length - 1 && (
                      <div
                        className="w-px flex-1 my-1"
                        style={{ background: 'rgba(110,74,0,0.1)' }}
                      />
                    )}
                  </div>
                  <div className="pb-8">
                    <div className="font-sans text-[10px] tracking-[0.28em] uppercase text-[#7A5200] mb-1.5">
                      {item.year}
                    </div>
                    <p className="font-sans text-[14px] text-[#26263C] leading-relaxed">
                      {item.event}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Bottom CTA ── */}
        <section
          className="relative py-20 overflow-hidden text-center"
          style={{ background: '#111126' }}
        >
          <div className="absolute inset-0 bg-diagonal-lines" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(196,163,90,0.05) 0%, transparent 65%)',
            }}
          />
          <div className="relative max-w-xl mx-auto px-6">
            <p
              className="font-serif text-[#F2EEE6] font-bold mb-3"
              style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)' }}
            >
              Hukuki bir sorunuz mu var?
            </p>
            <p className="font-sans text-[#8A8AAC] text-[14px] leading-relaxed mb-8">
              İlk görüşme için bizimle iletişime geçin.
            </p>
            <Link
              href="/iletisim"
              className="inline-flex items-center gap-3 bg-[#C4A35A] text-[#09091A] px-8 py-4 text-[11px] tracking-[0.25em] uppercase font-sans font-bold hover:bg-[#D4B87A] transition-colors duration-300 group"
            >
              İletişime Geç
              <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
