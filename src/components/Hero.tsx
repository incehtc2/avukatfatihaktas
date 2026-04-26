'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Scale, Shield, Award } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, delay, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden text-center">

      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[#14142C]" />

        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.05 }}
          animate={{ scale: 1.12 }}
          transition={{
            duration: 14,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
          }}
          style={{
            backgroundImage: 'url(/banner.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.95,
            filter: 'contrast(1.05) brightness(1.1)',
          }}
        />

        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl px-6 flex flex-col items-center translate-y-0 sm:translate-y-24">

        {/* çizgi */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 70, opacity: 1 }}
          transition={{ duration: 1 }}
          className="h-px mb-6"
          style={{ background: 'linear-gradient(90deg, #C4A35A, transparent)' }}
        />

        {/* BUTON */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.3}
        >
          <Link
            href="/iletisim"
            className="inline-flex w-fit items-center justify-center gap-3 bg-[#C4A35A] text-[#09091A] px-5 py-3 text-[10px] sm:text-[11px] tracking-[0.25em] uppercase font-bold hover:bg-[#D4B87A] transition-all duration-300 group"
          >
            RANDEVU AL
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </motion.div>

        {/* ALT BİLGİLER */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.5}
          className="flex flex-row items-center justify-center gap-4 sm:gap-6 mt-10 pt-6 border-t border-[rgba(196,163,90,0.12)] w-full flex-wrap"
        >
          {[ 
            { icon: Scale, label: 'Biga Barosu' },
            { icon: Shield, label: 'Gizlilik' },
            { icon: Award, label: '6+ Yıl' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-1.5">
              <Icon size={12} className="text-[#C4A35A]" strokeWidth={1.5} />
              <span className="text-[9px] sm:text-[10.5px] tracking-[0.12em] text-[#A0A0B5] uppercase whitespace-nowrap">
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <span className="text-[8px] tracking-[0.4em] uppercase text-[#8A8AAC]">Keşfet</span>
        <ChevronDown size={14} className="text-[#C4A35A]" />
      </motion.div>
    </section>
  )
}