'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { CheckCircle, ArrowRight, GraduationCap, MapPin } from 'lucide-react'

const qualifications = [
  'İstanbul Ticaret Üniversitesi Hukuk Fakültesi Mezunu',
  'Çanakkale Barosu Aktif Üyesi',
  'Aile ve Boşanma Hukukunda Uzman',
  'Ceza Hukukunda Derin Deneyim',
  'Her Duruşmada Bizzat Temsil Garantisi',
  'Müvekkil Odaklı İletişim ve Şeffaflık',
  'Çanakkale, Biga ve Çevre İllerde Tam Kapsam',
  'Dürüstlük, İlke ve Çalışkanlık',
]

export default function About() {
  return (
    <section
      id="hakkimda"
      className="relative section-py overflow-hidden"
      style={{ background: '#F7F4EE' }}
    >
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 70% 80% at 100% 50%, rgba(196,163,90,0.05) 0%, transparent 60%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left: Photo */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative overflow-hidden" style={{ border: '1px solid rgba(110,74,0,0.25)', boxShadow: '0 4px 24px rgba(0,0,0,0.07)' }}>
              <div className="absolute top-3 left-3 w-6 h-6 border-t border-l border-[#C4A35A] z-10" style={{ opacity: 0.6 }} />
              <div className="absolute top-3 right-3 w-6 h-6 border-t border-r border-[#C4A35A] z-10" style={{ opacity: 0.6 }} />
              <div className="absolute bottom-3 left-3 w-6 h-6 border-b border-l border-[#C4A35A] z-10" style={{ opacity: 0.6 }} />
              <div className="absolute bottom-3 right-3 w-6 h-6 border-b border-r border-[#C4A35A] z-10" style={{ opacity: 0.6 }} />
              <Image
                src="/fotoF.jpg"
                alt="Av. Fatih Aktaş"
                width={600}
                height={700}
                className="w-full object-cover"
                style={{ filter: 'grayscale(15%) contrast(1.05)' }}
              />
              <div
                className="absolute bottom-0 left-0 right-0 p-5"
                style={{ background: 'linear-gradient(to top, rgba(9,9,26,0.97) 0%, transparent 100%)' }}
              >
                <div className="font-serif text-[#F2EEE6] text-xl font-bold">Av. Fatih Aktaş</div>
                <div className="flex items-center gap-1.5 mt-1">
                  <GraduationCap size={11} style={{ color: '#C4A35A' }} strokeWidth={1.5} />
                  <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#C4A35A]">Hukuk Avukatı</span>
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <MapPin size={10} style={{ color: '#8A8AAC' }} strokeWidth={1.5} />
                  <span className="font-sans text-[10px] text-[#8A8AAC]">İstiklal Mah., Biga / Çanakkale</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-px mt-px bg-[rgba(130,92,10,0.18)]">
              {[
                { number: '5+', label: 'Yıl Deneyim' },
                { number: '100+', label: 'Dava' },
                { number: '%98', label: 'Memnuniyet' },
              ].map((stat) => (
                <div key={stat.label} className="bg-[#FDFBF7] py-4 text-center">
                  <div className="font-serif text-xl font-bold text-gradient-gold leading-none mb-0.5">{stat.number}</div>
                  <div className="font-sans text-[9.5px] tracking-[0.2em] uppercase text-[#44445A]">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="absolute -bottom-4 -right-4 w-28 h-28 -z-10" style={{ border: '1px solid rgba(110,74,0,0.15)', background: '#EDE8DF' }} />
          </motion.div>

          {/* Right: Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-10 bg-[#BFA243]" />
              <span className="font-sans text-[10px] tracking-[0.45em] uppercase text-[#7A5200]">Hakkımda</span>
            </div>

            <h2
              className="font-serif font-bold text-[#1A1A1A] leading-[1.12] mb-6"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)' }}
            >
              Haklarınız İçin <br />
              <span className="text-gradient-gold italic">Kararlı Bir Savunuculuk</span>
            </h2>

            <div className="flex flex-col gap-4 font-sans text-[15px] text-[#26263C] leading-[1.9] mb-8">
              <p>
                Avukat Fatih Aktaş, <strong className="text-[#1A1A1A]">İstanbul Ticaret Üniversitesi Hukuk Fakültesi</strong> mezunu
                olup hukuk alanında geniş bir uzmanlık yelpazesine sahiptir. Altı yılı aşkın süredir kendi
                ofisinde faaliyet gösteren Fatih Bey, Çanakkale ve çevre illerde müvekkillerine profesyonel ve
                güvenilir hukuk hizmeti sunmaktadır.
              </p>
              <p>
                Uzmanlık alanları arasında <strong className="text-[#1A1A1A]">aile hukuku, ceza hukuku, ticaret hukuku ve iş hukuku</strong> bulunmaktadır.
                Dürüstlük, ilke ve çalışkanlığı meslek yaşamının temel taşları olarak benimseyen Avukat Fatih Aktaş,
                her davaya ayrı bir titizlikle yaklaşmakta ve hak kayıplarının önüne geçmek için azimle mücadele etmektedir.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-x-5 gap-y-3 mb-10">
              {qualifications.map((q) => (
                <div key={q} className="flex items-start gap-2.5">
                  <CheckCircle size={13} style={{ color: '#BFA243', flexShrink: 0, marginTop: 3 }} strokeWidth={1.5} />
                  <span className="font-sans text-[12.5px] text-[#32324A] leading-snug">{q}</span>
                </div>
              ))}
            </div>

          
          </motion.div>
        </div>
      </div>
    </section>
  )
}
