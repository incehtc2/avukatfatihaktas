'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Ana Sayfa' },
  { href: '/hizmetler', label: 'Hizmetler' },
  { href: '/hakkimda', label: 'Hakkımda' },
  { href: '/makaleler', label: 'Makaleler' },
  { href: '/yasal-uyarilar', label: 'Yasal Uyarılar' },
  { href: '/iletisim', label: 'İletişim' },
   { href: '/sss', label: 'SSS' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [pathname])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#09091A]/95 backdrop-blur-xl border-b border-[rgba(196,163,90,0.14)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-[76px]">

          <Link href="/" className="flex items-center flex-shrink-0">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ scale: 1.04, filter: 'drop-shadow(0 0 14px rgba(196,163,90,0.5))' }}
              whileTap={{ scale: 0.97 }}
            >
              <Image
                src="/logo2.png"
                alt="Av. Fatih Aktaş — Aktaş Hukuk Bürosu"
                width={400}
                height={120}
                priority
                className="h-20 w-auto object-contain"
              />
            </motion.div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative group text-[10.5px] tracking-[0.16em] uppercase font-sans transition-colors duration-200"
                  style={{ color: isActive ? '#C4A35A' : '#A0A0B8' }}
                >
                  <span className="group-hover:text-[#F2EEE6] transition-colors duration-200">{link.label}</span>
                  <span
                    className={`absolute -bottom-[3px] left-0 h-px bg-[#C4A35A] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              )
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+905447852017"
              className="flex items-center gap-2 text-[#8A8A9E] hover:text-[#C4A35A] transition-colors duration-200 text-[11px] tracking-wider font-sans"
            >
              <Phone size={13} strokeWidth={1.5} />
              <span>0544 785 20 17</span>
            </a>
            <Link
              href="/iletisim"
              className="relative overflow-hidden px-5 py-[9px] text-[10px] tracking-[0.22em] uppercase font-sans font-medium group"
              style={{ border: '1px solid rgba(196,163,90,0.5)', color: '#C4A35A' }}
            >
              <span className="absolute inset-0 bg-[#C4A35A] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              <span className="relative group-hover:text-[#09091A] transition-colors duration-300">Randevu Al</span>
            </Link>
          </div>

          <button
            className="lg:hidden p-2 text-[#F2EEE6] hover:text-[#C4A35A] transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menü"
          >
            {mobileOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden border-b border-[rgba(196,163,90,0.15)] overflow-hidden"
            style={{ background: '#0C0C20' }}
          >
            <div className="px-6 py-7 flex flex-col gap-4">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    className="block text-[#A0A0B8] hover:text-[#C4A35A] text-sm tracking-[0.18em] uppercase font-sans transition-colors duration-200 py-1"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.38 }}
                className="pt-3 border-t border-[rgba(196,163,90,0.12)]"
              >
                <a href="tel:+905447852017" className="flex items-center gap-2 text-[#C4A35A] text-sm mb-3">
                  <Phone size={14} strokeWidth={1.5} />
                  0544 785 20 17
                </a>
                <Link
                  href="/iletisim"
                  className="block text-center bg-[#C4A35A] text-[#09091A] text-[11px] tracking-[0.25em] uppercase font-semibold py-3.5 hover:bg-[#D4B87A] transition-colors"
                >
                  Randevu Al
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
