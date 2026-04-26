'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Scale, Heart, Briefcase, Building2,
  TrendingUp, Landmark, ShieldCheck, FileText, ArrowRight,
} from 'lucide-react'

const services = [
  { icon: Scale, title: 'Ceza Hukuku', description: 'Ceza davalarında güçlü savunma stratejileriyle sanık haklarını ve hukuki güvenceleri en üst düzeyde koruyoruz.', slug: 'ceza-hukuku' },
  { icon: Heart, title: 'Aile ve Boşanma Hukuku', description: 'Boşanma, velayet, nafaka ve mal paylaşımı konularında hassas, anlayışlı ve sonuç odaklı hukuki destek sağlıyoruz.', slug: 'aile-hukuku' },
  { icon: Briefcase, title: 'İş ve Sosyal Güvenlik', description: 'Kıdem tazminatı, ihbar tazminatı, işe iade ve iş kazası davalarında işçi ve işveren uyuşmazlıklarını çözüyoruz.', slug: 'is-hukuku' },
  { icon: Building2, title: 'Gayrimenkul ve Kira', description: 'Tapu iptali, kira uyuşmazlıkları, ecrimisil ve kentsel dönüşüm konularında kapsamlı hukuki hizmet sunuyoruz.', slug: 'gayrimenkul-hukuku' },
  { icon: TrendingUp, title: 'Ticaret Hukuku', description: 'Şirket kuruluşu, ticari sözleşme müzakereleri ve ticari uyuşmazlıklarda etkin hukuki çözümler üretiyoruz.', slug: 'ticaret-hukuku' },
  { icon: Landmark, title: 'Miras Hukuku', description: 'Miras paylaşımı, vasiyetname düzenlenmesi ve miras davalarında hak kayıplarının önüne geçmek için çalışıyoruz.', slug: 'miras-hukuku' },
  { icon: ShieldCheck, title: 'Tüketici Hukuku', description: 'Tüketici hakları ihlallerinde, ayıplı mal ve hizmet davalarında müvekkillerimizin yanındayız.', slug: 'tuketici-hukuku' },
  { icon: FileText, title: 'İcra ve İflas Hukuku', description: 'Alacak takibi, haciz işlemleri ve iflas davalarında hızlı ve etkili hukuki süreç yönetimiyle sonuç odaklanıyoruz.', slug: 'icra-iflas-hukuku' },
]

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  show: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

export default function Services() {
  return (
    <section id="hizmetler" className="relative section-py" style={{ background: '#F7F4EE' }}>
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16"
        style={{ background: 'linear-gradient(to bottom, rgba(110,74,0,0.4), transparent)' }}
      />
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(196,163,90,0.05) 0%, transparent 60%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="h-px w-10 bg-[#BFA243]" />
            <span className="font-sans text-[10px] tracking-[0.45em] uppercase text-[#7A5200]">Uzmanlık Alanlarımız</span>
            <div className="h-px w-10 bg-[#BFA243]" />
          </div>
          <h2 className="font-serif font-bold text-[#1A1A1A] mb-5" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Hizmet Alanlarımız
          </h2>
          <p className="font-sans text-[#32324A] text-[15px] leading-relaxed max-w-lg mx-auto">
            Hukuki ihtiyaçlarınıza yönelik kapsamlı ve uzman çözümler sunuyoruz.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[rgba(130,92,10,0.15)]">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <Link key={service.slug} href="/hizmetler" className="block">
              <motion.div
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-60px' }}
                className="relative group bg-[#FDFBF7] p-8 hover:bg-[#F5F0E8] transition-colors duration-300 h-full overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-0 group-hover:w-full h-[1px] bg-[#BFA243] transition-all duration-500" />

                <div className="relative inline-flex mb-6">
                  <div className="w-11 h-11 flex items-center justify-center" style={{ border: '1px solid rgba(110,74,0,0.3)' }}>
                    <Icon size={20} style={{ color: '#BFA243' }} strokeWidth={1.3} />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-11 h-11 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ border: '1px solid rgba(110,74,0,0.2)' }} />
                </div>

                <h3 className="font-serif text-[#1A1A1A] font-semibold text-[17px] mb-3 group-hover:text-[#5A3800] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="font-sans text-[#32324A] text-[13.5px] leading-[1.8] mb-5">
                  {service.description}
                </p>

                <div className="flex items-center gap-2 text-[#7A5200] text-[10.5px] tracking-[0.2em] uppercase font-sans opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>Detaylı Bilgi</span>
                  <ArrowRight size={12} />
                </div>
              </motion.div>
              </Link>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-14"
        >
          <Link
            href="/hizmetler"
            className="inline-flex items-center gap-3 border border-[rgba(110,74,0,0.45)] text-[#7A5200] px-9 py-4 text-[11px] tracking-[0.25em] uppercase font-sans hover:bg-[rgba(110,74,0,0.07)] transition-all duration-300 group"
          >
            Tüm Hizmetleri İncele
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
