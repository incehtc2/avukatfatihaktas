'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

interface StatItem {
  value: number; suffix: string; prefix?: string; label: string; sublabel: string
}

const stats: StatItem[] = [
  { value: 75, suffix: '+', label: 'Başarılı Dava', sublabel: 'Tamamlanan & Kazanılan' },
  { value: 98, suffix: '%',  label: 'Müvekkil Memnuniyeti', sublabel: 'Ortalama Değerlendirme' },
  { value: 6, suffix: '+', label: 'Yıl Deneyim', sublabel: 'Aktif Hukuki Pratik' },
  { value: 3, suffix: '+', label: 'Hizmet Bölgesi', sublabel: 'Çanakkale, Biga ve Çevre İller' },
]

function Counter({ value, suffix, prefix = '' }: { value: number; suffix: string; prefix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 1800
    const step = (value / duration) * 16
    const timer = setInterval(() => {
      start += step
      if (start >= value) { setCount(value); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [inView, value])

  return (
    <div ref={ref} className="font-serif font-bold text-gradient-gold" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.8rem)', lineHeight: 1 }}>
      {prefix}{count}{suffix}
    </div>
  )
}

export default function Stats() {
  return (
    <section
      className="relative py-24 overflow-hidden"
      style={{
        background: '#F0EBE0',
        borderTop: '1px solid rgba(130,92,10,0.2)',
        borderBottom: '1px solid rgba(130,92,10,0.2)',
      }}
    >
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 100% 100% at 50% 50%, rgba(196,163,90,0.06) 0%, transparent 70%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[rgba(130,92,10,0.2)]">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative group bg-[#F7F4EE] hover:bg-[#F0EAD8] transition-colors duration-300 px-8 py-10 text-center"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-[#7A5200] scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              <Counter value={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
              <div className="font-sans text-[12px] font-semibold tracking-[0.18em] uppercase text-[#1A1A1A] mt-3 mb-1.5">
                {stat.label}
              </div>
              <div className="font-sans text-[11px] text-[#44445A] tracking-wide">
                {stat.sublabel}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
