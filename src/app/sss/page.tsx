'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { Plus, Minus, ArrowLeft } from 'lucide-react'

const sssData = [
  {
    soru: "Avukata danışmadan önce randevu almak zorunlu mu?",
    cevap: "Evet, daha sağlıklı ve verimli bir görüşme için önceden randevu alınması tavsiye edilir."
  },
  {
    soru: "Avukat danışmanlık ücreti ne kadar?",
    cevap: "Danışmanlık ücretleri Türkiye Barolar Birliği'nin belirlediği asgari ücret tarifesine göre belirlenir."
  },
  {
    soru: "Hangi davalara bakıyorsunuz?",
    cevap: "Aile hukuku, ceza hukuku, iş hukuku, miras hukuku, gayrimenkul hukuku gibi birçok alanda hizmet veriyoruz."
  },
  {
    soru: "Dava açmak için hangi belgeler gerekli?",
    cevap: "Davanın türüne göre değişmekle birlikte, kimlik fotokopisi, olayla ilgili belgeler ve varsa sözleşmeler gereklidir."
  },
  {
    soru: "Avukat vekaletnamesi nasıl çıkartılır?",
    cevap: "Noterden kolayca çıkartılabilir. Vekalet vereceğiniz avukatın adı-soyadı ve baro sicil numarası gereklidir."
  },
  {
    soru: "İcra takibi ne kadar sürede başlatılır?",
    cevap: "Belgeler tam ise genellikle aynı gün içinde başlatılabilir."
  },
  {
    soru: "Boşanma davası ne kadar sürer?",
    cevap: "Çekişmeli boşanmalarda dava süresi 1-2 yıl sürebilirken, anlaşmalı boşanmalarda birkaç hafta içinde sonuçlanabilir."
  },
  {
    soru: "Online hukuki danışmanlık alabilir miyim?",
    cevap: "Evet, e-posta veya görüntülü görüşme yoluyla online danışmanlık hizmeti sunmaktayız."
  },
  {
    soru: "Ceza davalarında avukat tutmak zorunlu mu?",
    cevap: "Bazı davalarda zorunlu olmasa da, hak kaybı yaşamamak adına avukat ile temsil önerilir."
  },
  {
    soru: "Avukatla yapılan görüşmeler gizli midir?",
    cevap: "Evet, avukatlık kanunu gereği tüm görüşmeler gizlilik ilkesi çerçevesinde yürütülür."
  },
  {
    soru: "Avukat ücretleri nasıl ödenir?",
    cevap: "Genellikle dava öncesinde belirlenir ve taraflar arasında yapılan sözleşmeye göre ödemeler planlanır."
  },
  {
    soru: "Miras paylaşımı nasıl yapılır?",
    cevap: "Yasal mirasçılar arasında eşit paylaşım esas alınır, ancak vasiyetname varsa öncelikli olarak dikkate alınır."
  },
  {
    soru: "Evlilik sözleşmesi nedir?",
    cevap: "Evlilikten önce veya sonra yapılan, mal rejimini belirleyen resmi sözleşmedir."
  },
  {
    soru: "İşten haksız yere çıkarıldım, ne yapmalıyım?",
    cevap: "Derhal bir avukata başvurarak işe iade davası veya tazminat davası açabilirsiniz."
  },
  {
    soru: "Ticari alacaklar için hangi yol izlenir?",
    cevap: "Önce ihtarname gönderilir, sonuç alınamazsa icra takibi veya alacak davası açılır."
  },
  {
    soru: "Hukuki belgeler nasıl hazırlanır?",
    cevap: "Sözleşme, dilekçe, dava dilekçesi gibi belgeler avukatınız tarafından hazırlanır ve kontrol edilir."
  },
  {
    soru: "İcra takibinden sonra ne olur?",
    cevap: "Borçlu ödemezse, taşınır ve taşınmaz mallara haciz konabilir veya iflas işlemleri başlatılabilir."
  },
  {
    soru: "Vasiyetname nasıl geçerlilik kazanır?",
    cevap: "Noter huzurunda veya resmi şekilde düzenlenmeli ve miras hukuku mevzuatına uygun olmalıdır."
  },
  {
    soru: "Mahkeme kararlarına itiraz edebilir miyim?",
    cevap: "Evet, karara göre temyiz, itiraz veya yeniden yargılama talebi yapılabilir."
  },
  {
    soru: "İş kazası durumunda ne yapmalıyım?",
    cevap: "Kazayı derhal işvereninize bildirin ve bir avukata danışarak tazminat talebinde bulunun."
  },
  {
    soru: "Hukuki süreçlerde zaman aşımı ne kadar sürer?",
    cevap: "Her dava türünün zaman aşımı süresi farklıdır, bunun için erken danışmanlık önemlidir."
  },
  {
    soru: "Aile hukuku ile ilgili hangi hizmetleri veriyorsunuz?",
    cevap: "Boşanma, velayet, nafaka, mal paylaşımı gibi konularda profesyonel destek sağlıyoruz."
  },
]

function AccordionItem({ soru, cevap, index }: { soru: string; cevap: string; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <div
      className="border-b"
      style={{ borderColor: 'rgba(110,74,0,0.12)' }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-6 py-6 text-left group"
      >
        <div className="flex items-center gap-5 flex-1 min-w-0">
          <span
            className="font-sans text-[10px] tracking-[0.3em] flex-shrink-0"
            style={{ color: 'rgba(110,74,0,0.5)' }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="font-serif text-[#1A1A1A] text-[15px] font-medium leading-snug group-hover:text-[#5A3800] transition-colors duration-200">
            {soru}
          </span>
        </div>
        <div
          className="flex-shrink-0 w-7 h-7 flex items-center justify-center"
          style={{ border: `1px solid ${open ? 'rgba(110,74,0,0.5)' : 'rgba(110,74,0,0.2)'}` }}
        >
          {open
            ? <Minus size={13} style={{ color: '#BFA243' }} strokeWidth={1.5} />
            : <Plus size={13} style={{ color: '#BFA243' }} strokeWidth={1.5} />
          }
        </div>
      </button>

      {open && (
        <div className="pb-6 pl-10 pr-14">
          <p className="font-sans text-[#26263C] text-[14px] leading-[1.9]">
            {cevap}
          </p>
        </div>
      )}
    </div>
  )
}

export default function SssPage() {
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
                Sıkça Sorulan Sorular
              </span>
              <div className="h-px w-10 bg-[#C4A35A]" />
            </div>
            <h1
              className="font-serif font-bold text-[#F2EEE6] mb-5"
              style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)' }}
            >
              Merak Ettikleriniz
            </h1>
            <p className="font-sans text-[#A0A0BC] text-[15px] max-w-lg mx-auto leading-relaxed">
              Hukuki süreçler hakkında en çok sorulan soruları ve yanıtlarını aşağıda bulabilirsiniz.
            </p>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="section-py" style={{ background: '#F7F4EE' }}>
          <div className="max-w-3xl mx-auto px-6 lg:px-12">
            <div
              style={{ border: '1px solid rgba(110,74,0,0.18)', background: '#FDFBF7', boxShadow: '0 2px 20px rgba(0,0,0,0.05)' }}
              className="p-8 lg:p-12"
            >
              {sssData.map((item, i) => (
                <AccordionItem
                  key={i}
                  index={i}
                  soru={item.soru}
                  cevap={item.cevap}
                />
              ))}
            </div>

            {/* CTA */}
            <div
              className="mt-8 p-8 flex flex-col sm:flex-row items-center justify-between gap-5"
              style={{ border: '1px solid rgba(110,74,0,0.2)', background: '#F2EDE3' }}
            >
              <div>
                <div className="font-serif text-[#1A1A1A] font-semibold mb-1">
                  Sorunuz yanıtsız mı kaldı?
                </div>
                <p className="font-sans text-[#32324A] text-[13px]">
                  Tüm hukuki sorunlarınız için bizimle iletişime geçin.
                </p>
              </div>
              <a
                href="tel:+905447852017"
                className="flex-shrink-0 bg-[#BFA243] text-[#FDFBF7] px-7 py-3 text-[10.5px] tracking-[0.2em] uppercase font-sans font-bold hover:bg-[#9A7A20] transition-colors"
              >
                Hemen Ara
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />

    </>
  )
}
