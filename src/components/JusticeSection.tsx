'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Scale, Shield, BookOpen } from 'lucide-react'

const pillars = [
  { icon: Scale, label: 'Tarafsızlık' },
  { icon: Shield, label: 'Güven' },
  { icon: BookOpen, label: 'Uzmanlık' },
]

export default function JusticeSection() {
  return (
    <section className="relative overflow-hidden" style={{ background: '#111126' }}>

   

      <div className="lg:grid lg:grid-cols-2" style={{ minHeight: 580 }}>

        {/* — Image — */}
        <motion.div
          className="relative overflow-hidden"
          style={{ minHeight: 400,  }}
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <Image
            src="/heykel1.png"
            alt="Adalet Heykeli"
            fill
            className="object-cover object-center"
            style={{
              filter: 'url(#remove-white-bg) brightness(0.9) contrast(1.05)',
            }}
            sizes="(max-width: 1024px) 100vw, 50vw"
          />

     
        </motion.div>

        {/* — Text — */}
        <div
          className="relative flex flex-col justify-center px-10 lg:px-16 py-16"
          style={{
            
            borderLeft: '1px solid rgba(196,163,90,0.08)',
          }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 90% 70% at 20% 60%, rgba(196,163,90,0.05) 0%, transparent 65%)',
            }}
          />

          <div className="relative">
            <motion.div
              className="flex items-center gap-4 mb-7"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div className="h-px w-10 bg-[#C4A35A]" />
              <span className="font-sans text-[10px] tracking-[0.45em] uppercase text-[#C4A35A]">
                Adalet & Hukuk
              </span>
            </motion.div>

            <motion.blockquote
              className="font-serif text-[#F2EEE6] mb-6"
              style={{ fontSize: 'clamp(1.55rem, 2.8vw, 2.15rem)', lineHeight: 1.42 }}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.25 }}
            >
              "Hukukun üstünlüğü,
              <br />
              <span className="text-gradient-gold">adaletin güvencesidir.</span>"
            </motion.blockquote>

            <motion.p
              className="font-sans text-[#ababb0] leading-[1.9] mb-9 max-w-[380px]"
              style={{ fontSize: 14 }}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.35 }}
            >
              Her müvekkilin davası, bize emanet edilen bir güven ve sorumluluktur.
              Çanakkale-Biga ve çevre illerde haklarınızı kararlılıkla savunuyoruz.
            </motion.p>

            <motion.div
              className="flex gap-5 mb-10"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.45 }}
            >
              {pillars.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2">
                  <Icon size={12} strokeWidth={1.5} style={{ color: '#C4A35A' }} />
                  <span className="font-sans text-[11px] tracking-[0.15em] uppercase text-[#6666A0]">
                    {label}
                  </span>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.55 }}
            >
              <Link
                href="/hakkimda"
                className="inline-flex items-center gap-3 font-sans text-[11px] tracking-[0.28em] uppercase text-[#C4A35A] hover:text-[#F2EEE6] transition-colors duration-300 group"
              >
                Avukatı Tanıyın
                <ArrowRight
                  size={13}
                  strokeWidth={1.5}
                  className="group-hover:translate-x-1 transition-transform duration-200"
                />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
