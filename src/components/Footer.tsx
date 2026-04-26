import Link from 'next/link'
import Image from 'next/image'
import { Scale, Phone, Mail, MapPin, Instagram, Facebook, Twitter } from 'lucide-react'

const footerLinks = {
  hizmetler: [
    { label: 'Boşanma Davaları', href: '/hizmetler' },
    { label: 'Aile Hukuku', href: '/hizmetler' },
    { label: 'Ceza Hukuku', href: '/hizmetler' },
    { label: 'İş Hukuku', href: '/hizmetler' },
    { label: 'Ticaret Hukuku', href: '/hizmetler' },
    { label: 'Gayrimenkul Hukuku', href: '/hizmetler' },
    { label: 'Miras Hukuku', href: '/hizmetler' },
    { label: 'İcra ve İflas', href: '/hizmetler' },
  ],
  kurumsal: [
    { label: 'Ana Sayfa', href: '/' },
    { label: 'Hakkımda', href: '/hakkimda' },
    { label: 'Makaleler', href: '/makaleler' },
    { label: 'Yorumlar', href: '/yorumlar' },
    { label: 'SSS', href: '/sss' },
    { label: 'Yasal Uyarılar', href: '/yasal-uyarilar' },
    { label: 'İletişim', href: '/iletisim' },
  ],
  faydali: [
    { label: 'e-Devlet Kapısı', href: 'https://www.turkiye.gov.tr/' },
    { label: 'Türkiye Barolar Birliği', href: 'https://www.barobirlik.org.tr/' },
    { label: 'Resmî Gazete & Mevzuat', href: 'https://www.mevzuat.gov.tr/' },
    { label: 'UYAP Vatandaş Portalı', href: 'https://vatandas.judiciary.gov.tr/' },
    { label: 'Adalet Bakanlığı', href: 'https://www.adalet.gov.tr/' },
    { label: 'KVKK Kurumu', href: 'https://www.kvkk.gov.tr/' },
  ],
}

export default function Footer() {
  return (
    <footer
      className="relative"
      style={{ background: '#0D0D22', borderTop: '1px solid rgba(196,163,90,0.15)' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid lg:grid-cols-[240px_1fr_1fr_1fr] gap-12">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-6">
              <Image
                src="/logo2.png"
                alt="Av. Fatih Aktaş — Aktaş Hukuk Bürosu"
                width={180}
                height={54}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="font-sans text-[12.5px] text-[#E8E4DC] leading-[1.85] mb-6">
              Aktaş Hukuk Bürosu / Çanakkale-Biga ve çevre illerinde güvenilir, profesyonel hukuki hizmet.
            </p>

            <div className="flex flex-col gap-2.5 mb-6">
              <a href="tel:+905447852017" className="flex items-center gap-2 group">
                <Phone size={11} style={{ color: '#BFA243', flexShrink: 0 }} strokeWidth={1.5} />
                <span className="font-sans text-[11.5px] text-[#E8E4DC] group-hover:text-[#9090A0] transition-colors">+90 544 785 20 17</span>
              </a>
              <a href="mailto:info@avukatfatihaktas.av.tr" className="flex items-center gap-2 group">
                <Mail size={11} style={{ color: '#BFA243', flexShrink: 0 }} strokeWidth={1.5} />
                <span className="font-sans text-[11px] text-[#E8E4DC] group-hover:text-[#9090A0] transition-colors break-all">info@avukatfatihaktas.av.tr</span>
              </a>
              <div className="flex items-start gap-2">
                <MapPin size={11} style={{ color: '#BFA243', flexShrink: 0, marginTop: 2 }} strokeWidth={1.5} />
                <span className="font-sans text-[11px] text-[#E8E4DC] leading-snug">
                  İstiklal Mah. Müçteba Şallı Sk. No:6-10 Akasya Apt. Kat:3 D:8 Biga / Çanakkale
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              {[
                { Icon: Facebook, href: 'https://facebook.com' },
                { Icon: Instagram, href: 'https://instagram.com' },
                { Icon: Twitter, href: 'https://twitter.com' },
              ].map(({ Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 flex items-center justify-center text-[#6666A0] hover:text-[#C4A35A] transition-colors duration-200"
                  style={{ border: '1px solid rgba(196,163,90,0.18)' }}
                >
                  <Icon size={13} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Hizmetler */}
          <div>
            <h4 className="font-sans text-[10px] tracking-[0.35em] uppercase text-[#C4A35A] mb-5">Hizmetler</h4>
            <ul className="flex flex-col gap-2">
              {footerLinks.hizmetler.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="font-sans text-[12.5px] text-[#E8E4DC] hover:text-[#9090A0] transition-colors duration-200 flex items-center gap-2 group">
                    <span className="w-2.5 h-px bg-[rgba(196,163,90,0.35)] group-hover:w-4 group-hover:bg-[#C4A35A] transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kurumsal */}
          <div>
            <h4 className="font-sans text-[10px] tracking-[0.35em] uppercase text-[#C4A35A] mb-5">Kurumsal</h4>
            <ul className="flex flex-col gap-2">
              {footerLinks.kurumsal.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="font-sans text-[12.5px] text-[#E8E4DC] hover:text-[#9090A0] transition-colors duration-200 flex items-center gap-2 group">
                    <span className="w-2.5 h-px bg-[rgba(196,163,90,0.35)] group-hover:w-4 group-hover:bg-[#C4A35A] transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Faydalı */}
          <div>
            <h4 className="font-sans text-[10px] tracking-[0.35em] uppercase text-[#C4A35A] mb-5">Faydalı Linkler</h4>
            <ul className="flex flex-col gap-2">
              {footerLinks.faydali.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer"
                    className="font-sans text-[12.5px] text-[#E8E4DC] hover:text-[#9090A0] transition-colors duration-200 flex items-center gap-2 group">
                    <span className="w-2.5 h-px bg-[rgba(196,163,90,0.35)] group-hover:w-4 group-hover:bg-[#C4A35A] transition-all duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div
        className="max-w-7xl mx-auto px-6 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-3"
        style={{ borderTop: '1px solid rgba(196,163,90,0.1)' }}
      >
        <p className="font-sans text-[10.5px] text-[#B8B4C0] text-center sm:text-left">
          © {new Date().getFullYear()} Aktaş Hukuk Bürosu. Tüm hakları saklıdır.
        </p>
        <p className="font-sans text-[10.5px] text-[#B8B4C0] flex items-center gap-1.5">
          <Scale size={10} style={{ color: 'rgba(196,163,90,0.4)' }} strokeWidth={1.5} />
          Av. Fatih Aktaş — Çanakkale Barosu
        </p>
      </div>
    </footer>
  )
}
