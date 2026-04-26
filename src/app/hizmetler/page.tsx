import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import {
  Scale, Heart, Briefcase, Building2,
  TrendingUp, Landmark, ShieldCheck, FileText,
  BookOpen, Users, ShoppingCart, Lightbulb,
  ArrowRight, ArrowLeft,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Hizmet Alanları | Aktaş Hukuk Bürosu',
  description: 'Ceza, aile, iş, gayrimenkul, ticaret, idare, tazminat, icra, miras, tüketici ve fikri mülkiyet hukukunda kapsamlı hukuki hizmetler.',
}

const services = [
  {
    icon: Scale,
    title: 'Ceza Hukuku',
    description: `Ceza yargılamasının her aşamasında güçlü ve sistematik bir savunma stratejisi kuruyoruz.
    Müvekkillerimizin haklarını soruşturmadan infaza kadar her adımda aktif biçimde koruyoruz.`,
    bullets: [
      'Ağır ceza davaları savunması',
      'Terör ve organize suç davaları',
      'Ekonomik suçlar (dolandırıcılık, zimmet, sahtecilik)',
      'Trafik suçları ve taksirle yaralama/öldürme',
      'Bilişim suçları',
      'Uzlaşma müzakereleri',
    ],
  },
  {
    icon: Heart,
    title: 'Aile ve Boşanma Hukuku',
    description: `Aile hukukunun duygusal açıdan zorlu süreçlerini hukuki uzmanlık ve insani anlayışla yönetiyoruz.
    Velayet, nafaka, mal paylaşımı ve boşanma davalarında müvekkillerimizin çıkarlarını öncelikli tutuyoruz.`,
    bullets: [
      'Anlaşmalı ve çekişmeli boşanma davaları',
      'Velayet ve kişisel ilişki tesisi',
      'Nafaka talep ve iptali',
      'Mal rejimi tasfiyesi',
      'Nişan bozma ve hediyelerin iadesi',
      'Evlat edinme prosedürleri',
    ],
  },
  {
    icon: Briefcase,
    title: 'İş ve Sosyal Güvenlik Hukuku',
    description: `İşçi-işveren uyuşmazlıklarında hem bireysel hem toplu iş hukuku kapsamında etkin savunuculuk yapıyoruz.
    Haklarınızın korunması için hızlı ve kararlı hukuki adımlar atıyoruz.`,
    bullets: [
      'Haksız fesih ve işe iade davaları',
      'Kıdem ve ihbar tazminatı',
      'Fazla mesai ve ücret alacakları',
      'İş kazası ve meslek hastalığı tazminatları',
      'Toplu iş sözleşmesi uyuşmazlıkları',
      'SGK prim uyuşmazlıkları',
    ],
  },
  {
    icon: Building2,
    title: 'Gayrimenkul ve Kira Hukuku',
    description: `Taşınmaz edinimi ve kira ilişkilerinde her türlü hukuki uyuşmazlıkta güvenilir çözümler sunuyoruz.
    Mülkiyet haklarınızı en güçlü biçimde savunuyoruz.`,
    bullets: [
      'Tapu iptali ve tescil davaları',
      'Kira tespit ve tahliye davaları',
      'Ecrimisil (işgal tazminatı) davaları',
      'Kat mülkiyeti uyuşmazlıkları',
      'Kentsel dönüşüm hakları',
      'Önalım (şufa) hakları',
    ],
  },
  {
    icon: TrendingUp,
    title: 'Ticaret Hukuku',
    description: `Şirket yaşam döngüsünün her aşamasında, sözleşme güvenliğinden ticari anlaşmazlıklara kadar
    kapsamlı hukuki destek sağlıyoruz.`,
    bullets: [
      'Şirket kuruluşu ve ana sözleşme hazırlığı',
      'Ticari sözleşme müzakeresi ve incelemesi',
      'Ortaklık uyuşmazlıkları',
      'Haksız rekabet davaları',
      'Ticari alacak takibi',
      'Şirket birleşme ve devir işlemleri',
    ],
  },
  {
    icon: Landmark,
    title: 'İdare Hukuku',
    description: `Kamu idaresinin hukuka aykırı eylem ve işlemlerine karşı vatandaş haklarını güçlü savunuculukla
    koruyoruz. İdari davaların tüm aşamalarında yanınızdayız.`,
    bullets: [
      'İdari işlem iptali davaları',
      'Tam yargı (tazminat) davaları',
      'Kamu ihale uyuşmazlıkları',
      'Disiplin cezası itirazları',
      'İmar ve ruhsat uyuşmazlıkları',
      'Vergi davaları',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Tazminat Hukuku',
    description: `Her türlü maddi ve manevi zarar taleplerinde hızlı değerlendirme yaparak tazminat haklarınızı
    en üst düzeyde tahsil ediyoruz.`,
    bullets: [
      'Trafik kazası tazminatları',
      'Tıbbi hata (malpraktis) davaları',
      'İş kazası tazminatları',
      'Manevi tazminat davaları',
      'Haksız fiil kaynaklı tazminatlar',
      'Sigorta şirketlerine karşı davalar',
    ],
  },
  {
    icon: FileText,
    title: 'İcra ve İflas Hukuku',
    description: `Alacaklarınızın tahsilinde hızlı ve etkili icra takibi başlatıyor, borçluların itirazlarına
    karşı kararlı hukuki mücadele yürütüyoruz.`,
    bullets: [
      'İlamlı ve ilamsız icra takibi',
      'İtirazın iptali ve kaldırılması',
      'Haciz ve değerleme işlemleri',
      'İflas ve konkordato süreçleri',
      'Menfi tespit davaları',
      'İstihkak davaları',
    ],
  },
  {
    icon: BookOpen,
    title: 'Miras Hukuku',
    description: `Miras süreçlerinin her aşamasında varisler ve lehdarlar adına haklarınızı etkin biçimde
    koruyoruz. Veraset ilamından taksim davasına kadar tüm işlemler güvenli ellerde.`,
    bullets: [
      'Veraset ilamı alınması',
      'Vasiyetname hazırlama ve iptali',
      'Miras taksim (paylaşım) davaları',
      'Tenkis (saklı pay) davaları',
      'Miras sözleşmeleri',
      'Reddi miras ve mirasçılık belgesi',
    ],
  },
  {
    icon: Users,
    title: 'Hukuki Danışmanlık',
    description: `Bireyler ve işletmeler için sürekli hukuki danışmanlık hizmeti sunuyoruz. Sorun büyümeden
    önce doğru adımı atmanızı sağlıyoruz.`,
    bullets: [
      'Sözleşme hazırlama ve inceleme',
      'Hukuki risk analizi',
      'Şirket içi uyum danışmanlığı',
      'Yazılı hukuki görüş (mütalaa)',
      'Arabuluculuk ve uzlaşı süreçleri',
      'Düzenli hukuki destek paketi',
    ],
  },
  {
    icon: ShoppingCart,
    title: 'Tüketici Hukuku',
    description: `Tüketici haklarının ihlal edildiği her durumda hızlı ve kararlı hukuki destek sağlıyoruz.
    Ayıplı mal, haksız sözleşme şartları ve mesafeli satış uyuşmazlıklarında yanınızdayız.`,
    bullets: [
      'Ayıplı mal ve hizmet davaları',
      'Tüketici hakem heyeti başvuruları',
      'Haksız ticari uygulamalar',
      'Mesafeli satış ve e-ticaret uyuşmazlıkları',
      'Abonelik ve cayma hakkı ihlalleri',
      'Tüketici mahkemesi davaları',
    ],
  },
  {
    icon: Lightbulb,
    title: 'Fikri Mülkiyet Hukuku',
    description: `Yaratıcı çalışmalarınızın ve marka kimliğinizin korunması için kapsamlı fikri mülkiyet
    hizmetleri sunuyoruz. Haklarınızı tescil ettirin, ihlallere karşı koruma altına alın.`,
    bullets: [
      'Marka tescil ve itiraz süreçleri',
      'Telif hakkı ihlali davaları',
      'Patent ve faydalı model danışmanlığı',
      'Tasarım tescili ve korunması',
      'Know-how ve ticari sır gizlilik sözleşmeleri',
      'Haksız rekabet ve markaya tecavüz davaları',
    ],
  },
]

export default function HizmetlerPage() {
  return (
    <>
      <Header />
      <main>
        {/* Page Hero */}
        <section
          className="relative pt-40 pb-20 overflow-hidden"
          style={{ background: '#111126' }}
        >
          <div className="absolute inset-0 bg-diagonal-lines" />
          <div
            className="absolute inset-0"
            style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(196,163,90,0.06) 0%, transparent 60%)' }}
          />
          <div className="relative max-w-7xl mx-auto px-6 lg:px-12 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[#6A6A82] hover:text-[#C4A35A] transition-colors text-[11px] tracking-[0.2em] uppercase font-sans mb-8"
            >
              <ArrowLeft size={13} strokeWidth={1.5} />
              Ana Sayfa
            </Link>
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-10 bg-[#C4A35A]" />
              <span className="font-sans text-[10px] tracking-[0.45em] uppercase text-[#C4A35A]">
                Uzmanlık Alanlarımız
              </span>
              <div className="h-px w-10 bg-[#C4A35A]" />
            </div>
            <h1
              className="font-serif font-bold text-[#F2EEE6] mb-5"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 3.8rem)' }}
            >
              Hizmet Alanlarımız
            </h1>
            
          </div>
        </section>

        {/* Services Detail */}
        <section className="section-py" style={{ background: '#F7F4EE' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="flex flex-col gap-1">
              {services.map((service, i) => {
                const Icon = service.icon
                return (
                  <div
                    key={service.title}
                    className="group relative p-10 lg:p-12 bg-[#FDFBF7] hover:bg-[#F5F0E8] transition-colors duration-300"
                    style={{ border: '1px solid rgba(110,74,0,0.15)', marginTop: i === 0 ? 0 : -1 }}
                  >
                    <div className="absolute top-0 left-0 w-0 group-hover:w-full h-px bg-[#BFA243] transition-all duration-700" />

                    <div className="grid lg:grid-cols-[56px_1fr_300px] gap-8 lg:gap-12 items-start">
                      {/* Icon */}
                      <div
                        className="w-14 h-14 flex items-center justify-center flex-shrink-0"
                        style={{ border: '1px solid rgba(110,74,0,0.28)' }}
                      >
                        <Icon size={22} style={{ color: '#BFA243' }} strokeWidth={1.3} />
                      </div>

                      {/* Main content */}
                      <div>
                        <h2 className="font-serif text-[#1A1A1A] font-bold text-2xl mb-4 group-hover:text-[#5A3800] transition-colors duration-300">
                          {service.title}
                        </h2>
                        <p className="font-sans text-[#26263C] text-[14.5px] leading-[1.9] mb-6 max-w-xl">
                          {service.description}
                        </p>
                        <Link
                          href="/iletisim"
                          className="inline-flex items-center gap-2 text-[#7A5200] text-[10.5px] tracking-[0.2em] uppercase font-sans hover:gap-3 transition-all duration-200"
                        >
                          Bu Konuda Danışın
                          <ArrowRight size={12} />
                        </Link>
                      </div>

                      {/* Bullets */}
                      <div className="border-l border-[rgba(110,74,0,0.15)] pl-8 hidden lg:block">
                        <ul className="flex flex-col gap-2.5">
                          {service.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-2.5">
                              <div className="w-1 h-1 rounded-full bg-[#BFA243] flex-shrink-0 mt-[7px]" />
                              <span className="font-sans text-[12.5px] text-[#32324A]">{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
