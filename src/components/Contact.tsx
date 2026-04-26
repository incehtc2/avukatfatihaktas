'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react'

const topics = [
  'Boşanma Davaları', 'Aile Hukuku', 'Ceza Hukuku', 'İş Hukuku',
  'Ticaret Hukuku', 'Gayrimenkul Hukuku', 'Miras Hukuku', 'İcra ve İflas Hukuku',
  'Hukuk Danışmanlığı', 'Tüketici Hukuku', 'Fikri Mülkiyet', 'Diğer',
]

const contactInfo = [
  { icon: MapPin, label: 'Adres', value: 'İstiklal Mah. Müçteba Şallı Sk. No:6-10 Akasya Apt. Kat:3 D:8', sub: 'Biga / Çanakkale' },
  { icon: Phone, label: 'Telefon', value: '+90 544 785 20 17', sub: 'WhatsApp da aktif', href: 'tel:+905447852017' },
  { icon: Mail, label: 'E-posta', value: 'info@avukatfatihaktas.av.tr', sub: '24 saat içinde dönüş', href: 'mailto:info@avukatfatihaktas.av.tr' },
  { icon: Clock, label: 'Çalışma Saatleri', value: 'Pzt – Cum: 09:00 – 18:00', sub: 'Cumartesi randevuyla' },
]

export default function Contact({ hideHeader = false }: { hideHeader?: boolean }) {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', topic: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true) }

  const inputClass =
    'w-full bg-[#FDFBF7] border border-[rgba(110,74,0,0.22)] text-[#1A1A1A] font-sans text-[14px] px-4 py-3.5 outline-none focus:border-[rgba(110,74,0,0.55)] transition-colors duration-200 placeholder-[#9A9AAA]'

  return (
    <section id="iletisim" className="relative section-py overflow-hidden" style={{ background: '#F7F4EE' }}>
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 100%, rgba(196,163,90,0.05) 0%, transparent 60%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {!hideHeader && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-4 mb-5">
              <div className="h-px w-10 bg-[#BFA243]" />
              <span className="font-sans text-[10px] tracking-[0.45em] uppercase text-[#7A5200]">İletişim</span>
              <div className="h-px w-10 bg-[#BFA243]" />
            </div>
            <h2 className="font-serif font-bold text-[#1A1A1A] mb-5" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}>
             
            </h2>
            <p className="font-sans text-[#32324A] text-[15px] max-w-md mx-auto">
              Tüm hukuki sorunlarınız çözümü için bize kolayca ulaşabilirsiniz.
            </p>
          </motion.div>
        )}

        <div className="grid lg:grid-cols-[1fr_400px] gap-10 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {submitted ? (
              <div
                className="flex flex-col items-center justify-center text-center p-14"
                style={{ border: '1px solid rgba(110,74,0,0.25)', background: '#FDFBF7', minHeight: 400 }}
              >
                <div className="w-14 h-14 flex items-center justify-center mb-5" style={{ border: '1px solid rgba(110,74,0,0.35)' }}>
                  <CheckCircle size={26} style={{ color: '#BFA243' }} strokeWidth={1.3} />
                </div>
                <h3 className="font-serif text-[#1A1A1A] text-2xl font-bold mb-3">Mesajınız Alındı</h3>
                <p className="font-sans text-[#32324A] text-[14px] leading-relaxed">
                  En kısa sürede sizinle iletişime geçeceğiz.<br />Teşekkür ederiz.
                </p>
              </div>
            ) : (
              <form
                action="https://formsubmit.co/info@avukatfatihaktas.av.tr"
                method="post"
                onSubmit={handleSubmit}
                className="flex flex-col gap-4"
              >
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_next" value="https://avukatfatihaktas.av.tr/tesekkur" />
                <input type="text" name="_honey" style={{ display: 'none' }} />

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-sans text-[10px] tracking-[0.2em] uppercase text-[#44445A] mb-2">Ad Soyad *</label>
                    <input type="text" name="name" required placeholder="Adınız ve soyadınız" className={inputClass}
                      value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div>
                    <label className="block font-sans text-[10px] tracking-[0.2em] uppercase text-[#44445A] mb-2">Telefon</label>
                    <input type="tel" name="phone" placeholder="05XX XXX XX XX" className={inputClass}
                      value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </div>
                </div>

                <div>
                  <label className="block font-sans text-[10px] tracking-[0.2em] uppercase text-[#44445A] mb-2">E-posta *</label>
                  <input type="email" name="email" required placeholder="ornek@mail.com" className={inputClass}
                    value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>

                <div>
                  <label className="block font-sans text-[10px] tracking-[0.2em] uppercase text-[#44445A] mb-2">Konu</label>
                  <select name="subject" className={inputClass} value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                    style={{ appearance: 'none', cursor: 'pointer' }}>
                    <option value="" disabled>Hukuki konu seçiniz</option>
                    {topics.map((t) => (
                      <option key={t} value={t} style={{ background: '#FDFBF7' }}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-sans text-[10px] tracking-[0.2em] uppercase text-[#44445A] mb-2">Mesaj *</label>
                  <textarea required rows={5} name="message" placeholder="Hukuki sorununuzu kısaca açıklayınız..."
                    className={inputClass} style={{ resize: 'vertical', minHeight: 120 }}
                    value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                </div>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-3 bg-[#BFA243] text-[#FDFBF7] py-4 text-[11px] tracking-[0.25em] uppercase font-sans font-bold hover:bg-[#9A7A20] transition-colors duration-300 group mt-1"
                >
                  <Send size={13} className="group-hover:translate-x-0.5 transition-transform" />
                  Mesaj Gönder
                </button>

                <p className="font-sans text-[11px] text-[#525265] text-center">
                  Bilgileriniz KVKK kapsamında korunmaktadır.
                </p>
              </form>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col gap-3"
          >
            {contactInfo.map((item) => {
              const Icon = item.icon
              const inner = (
                <div
                  className="flex gap-4 p-5 group bg-[#FDFBF7] hover:bg-[#F5F0E8] transition-colors duration-300"
                  style={{ border: '1px solid rgba(110,74,0,0.18)' }}
                >
                  <div className="w-9 h-9 flex items-center justify-center flex-shrink-0" style={{ border: '1px solid rgba(110,74,0,0.25)' }}>
                    <Icon size={15} style={{ color: '#BFA243' }} strokeWidth={1.3} />
                  </div>
                  <div>
                    <div className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#44445A] mb-0.5">{item.label}</div>
                    <div className="font-sans text-[13.5px] text-[#1A1A1A] group-hover:text-[#5A3800] transition-colors duration-200 font-medium">
                      {item.value}
                    </div>
                    <div className="font-sans text-[11px] text-[#525265] mt-0.5">{item.sub}</div>
                  </div>
                </div>
              )
              return item.href ? <a key={item.label} href={item.href}>{inner}</a> : <div key={item.label}>{inner}</div>
            })}

            <a
              href="https://wa.me/905447852017"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 py-3.5 text-[11px] tracking-[0.2em] uppercase font-sans font-semibold transition-all duration-300 hover:opacity-90"
              style={{ background: 'rgba(37,211,102,0.08)', border: '1px solid rgba(37,211,102,0.22)', color: '#25d366' }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp&apos;tan Yazın
            </a>

            <div className="p-5 mt-1" style={{ border: '1px solid rgba(110,74,0,0.2)', background: '#F5F0E8' }}>
              <div className="h-px w-7 bg-[#BFA243] mb-4" style={{ opacity: 0.6 }} />
              <p className="font-sans text-[12px] text-[#26263C] leading-[1.85] italic">
                &ldquo;İlk görüşmemizde tüm süreci size net biçimde açıklar, hukuki haklarınız
                konusunda samimi ve dürüst bir değerlendirme sunarım.&rdquo;
              </p>
              <div className="font-serif text-[#5A3800] text-[12.5px] mt-3 font-semibold">
                — Av. Fatih Aktaş
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
