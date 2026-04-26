'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  { id: 1, author: 'Şenay K.', rating: 5, text: 'Bir kaç yıldır devam eden bir miras davamız vardı ve nihayet bitti. Fatih Bey ile çalışmaktan çok memnun kaldım, kendisine çok teşekkür ederim.', topic: 'Miras Hukuku' },
  { id: 2, author: 'Musa R.', rating: 4, text: 'Fatih beyle bir arkadaşımız vesilesiyle tanıştık. Davamızın en başından sonuna kadar profesyonel bir süreç geçirdik. Her ihtiyacımız olduğunda onu rahatlıkla arayabiliyorduk ve bilgi alıyorduk. Bu bence çok önemli bir şey. Her şey için teşekkürler.', topic: 'Hukuki Danışmanlık' },
  { id: 3, author: 'Binnur Y.', rating: 5, text: 'Sorunlarımı hızlıca çözdü, iletişimi çok iyiydi. Hukuki süreçlerde profesyonel destek almak gerek bence. Herkese tavsiye ediyorum kendisini.', topic: 'Hukuki Danışmanlık' },
  { id: 4, author: 'Ceren N.', rating: 5, text: 'Çekişmeli davalar çok zor ama sonuçta talep ettiğimiz her şeyi aldık karşı taraftan. Teşekkürler avukat bey.', topic: 'Aile ve Boşanma Hukuku' },
  { id: 5, author: 'Kerem Ali S.', rating: 5, text: 'Fatih bey teşekkür ederim, her şey çok hızlı sonuçlandı.', topic: 'Hızlı Çözüm' },
  { id: 6, author: 'Süleyman E.', rating: 5, text: 'Öncelikle sizi tanıdığımıza çok memnun olduk. Dosyamız biraz zordu, daha önceki avukat arkadaşla bir arpa boy yol alamadık. İnşallah sizinle sonuca ulaşacağımıza inanıyoruz.', topic: 'Karmaşık Dava' },
  { id: 7, author: 'Metin C.', rating: 5, text: 'Fatih beye teşekkür etmek için yazıyorum. Kendisi bize yardımcı oldu, doğru yönlendirdi. Sağ olsun.', topic: 'Yönlendirme' },
]

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)
  const prev = () => setActiveIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1))
  const next = () => setActiveIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1))

  return (
    <section className="relative section-py overflow-hidden" style={{ background: '#F7F4EE' }}>
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 20% 70%, rgba(196,163,90,0.05) 0%, transparent 60%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="h-px w-10 bg-[#7A5200]" />
            <span className="font-sans text-[10px] tracking-[0.45em] uppercase text-[#7A5200]">Müvekkil Görüşleri</span>
            <div className="h-px w-10 bg-[#7A5200]" />
          </div>
          <h2 className="font-serif font-bold text-[#1A1A1A]" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}>
            Müvekkillerimiz Ne Diyor?
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="relative" style={{ minHeight: 260 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <div
                  className="relative p-10 lg:p-12"
                  style={{ background: '#FDFBF7', border: '1px solid rgba(130,92,10,0.22)', boxShadow: '0 2px 20px rgba(0,0,0,0.05)' }}
                >
                  <div className="absolute top-4 left-4 w-5 h-5 border-t border-l border-[#7A5200]" style={{ opacity: 0.4 }} />
                  <div className="absolute bottom-4 right-4 w-5 h-5 border-b border-r border-[#7A5200]" style={{ opacity: 0.4 }} />

                  <div className="inline-flex items-center gap-2 mb-6">
                    <div className="h-px w-5 bg-[rgba(110,74,0,0.5)]" />
                    <span className="font-sans text-[9.5px] tracking-[0.3em] uppercase text-[#525265]">
                      {testimonials[activeIndex].topic}
                    </span>
                  </div>

                  <Quote size={32} className="mb-5" style={{ color: 'rgba(110,74,0,0.2)' }} strokeWidth={1} />

                  <p className="font-sans text-[#26263C] text-[15.5px] leading-[1.9] mb-8 italic">
                    &ldquo;{testimonials[activeIndex].text}&rdquo;
                  </p>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-serif text-[#1A1A1A] font-semibold text-[16px]">
                        {testimonials[activeIndex].author}
                      </div>
                      <div className="font-sans text-[10px] text-[#525265] tracking-wider mt-0.5">Doğrulanmış Müvekkil</div>
                    </div>
                    <div className="flex gap-1.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div
                          key={i}
                          className="w-[7px] h-[7px] rotate-45"
                          style={{ background: i < testimonials[activeIndex].rating ? '#7A5200' : 'rgba(110,74,0,0.15)' }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between mt-7">
            <div className="flex gap-1.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className="transition-all duration-300"
                  style={{
                    width: i === activeIndex ? 22 : 7,
                    height: 2,
                    background: i === activeIndex ? '#7A5200' : 'rgba(110,74,0,0.2)',
                  }}
                />
              ))}
            </div>
            <div className="flex gap-2.5">
              {[{ fn: prev, Icon: ChevronLeft }, { fn: next, Icon: ChevronRight }].map(({ fn, Icon }, i) => (
                <button
                  key={i}
                  onClick={fn}
                  className="w-10 h-10 flex items-center justify-center text-[#525265] hover:text-[#7A5200] transition-all duration-200"
                  style={{ border: '1px solid rgba(110,74,0,0.2)' }}
                >
                  <Icon size={16} strokeWidth={1.5} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
