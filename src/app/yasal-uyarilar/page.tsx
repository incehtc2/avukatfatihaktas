import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { ArrowLeft, FileText } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Yasal Uyarılar | Aktaş Hukuk Bürosu',
  description:
    'Site kullanımı, sorumluluk reddi, gizlilik politikası, çerez politikası, KVKK bildirimi, telif hakları ve diğer yasal uyarılar.',
}

const sections = [
  {
    number: '01',
    title: 'Kullanım Koşulları',
    content: [
      'Bu web sitesine erişim ve sitede sunulan içeriklerin kullanımı, aşağıdaki koşulların tamamına peşinen kabul edildiği anlamına gelir. Bu koşulları kabul etmiyorsanız lütfen siteyi kullanmayı bırakınız.',
      'Site yalnızca kişisel, bilgi edinme ve iletişim kurma amaçlarıyla kullanılabilir. Ticari amaçlı kopyalama, çoğaltma veya yeniden yayımlama yasaktır. Kullanıcılar, yasadışı, yanıltıcı veya zararlı amaçlarla siteyi kullanamaz.',
      'Aktaş Hukuk Bürosu, önceden haber vermeksizin bu koşulları güncelleme hakkını saklı tutar. Güncel koşullar her zaman bu sayfada yayımlanır.',
    ],
  },
  {
    number: '02',
    title: 'Sorumluluk Reddi',
    content: [
      'Bu internet sitesi ve içerikleri yalnızca genel bilgi amaçlı sunulmaktadır; hukuki danışmanlık veya hukuki hizmet yerine geçmez. Sitedeki hiçbir içerik, avukat-müvekkil ilişkisinin kurulması olarak yorumlanamaz.',
      'Somut hukuki bir sorunla karşılaştığınızda, sizi doğrudan ilgilendiren durum hakkında kesin yargıya varılabilmesi için mutlaka bir avukata danışmanız gerekmektedir. Sitedeki bilgilere dayanılarak alınan kararlar sonucunda doğabilecek zararlardan büromuz sorumlu tutulamaz.',
      'Belirli sonuçların garanti edildiği biçiminde yorumlanamayacak genel bilgiler dışında, hukuki süreçlerin sonuçları her vakanın kendine özgü koşullarına göre farklılık gösterir.',
    ],
  },
  {
    number: '03',
    title: 'Bilgi Doğruluğu ve Güncellik',
    content: [
      'Sitede yayımlanan tüm içerikler, hazırlandıkları tarih itibarıyla güncel ve doğru bilgilere dayandırılmıştır; ancak eksiksizlikleri veya hataların bulunmadığı garanti edilmez.',
      'Türk hukuku ve ilgili mevzuat sürekli değişkenlik göstermektedir. Bu nedenle sitedeki içerikler mevzuattaki son değişiklikleri yansıtmayabilir. Herhangi bir yasal düzenleme veya içtihat hakkında en güncel bilgiye ulaşmak için doğrudan büromuzla ya da Resmî Gazete ile iletişime geçiniz.',
      'İçeriklerdeki herhangi bir hata, eksiklik ya da güncelliğini yitirmiş bilgiden kaynaklanan sonuçlar için sorumluluk kabul edilmemektedir.',
    ],
  },
  {
    number: '04',
    title: 'Avukatlık Hizmeti Kapsamı',
    content: [
      'Bu site aracılığıyla gerçekleştirilen iletişim (e-posta, telefon veya iletişim formu) avukat-müvekkil ilişkisi kurmaz. Resmi hizmet ilişkisi yalnızca yazılı bir vekâletname ve hizmet sözleşmesinin her iki tarafça imzalanmasıyla başlar.',
      'Büromuz, zaman çizelgesi, çıkar çatışması veya uzmanlık alanı gerekçesiyle herhangi bir davayı temsil etmeyi reddetme hakkını saklı tutar. Büromuzla ilk iletişim kurulmadan önce gizli veya hassas bilgilerin paylaşılmaması önerilir.',
      'Büromuz yalnızca Türk hukuku çerçevesinde hizmet vermekte olup yabancı ülkelerin hukukuna ilişkin danışmanlık sunmamaktadır.',
    ],
  },
  {
    number: '05',
    title: 'Gizlilik Politikası',
    content: [
      'Aktaş Hukuk Bürosu, kişisel verilerinizin gizliliğine ve güvenliğine büyük önem vermektedir. İletişim formları, telefon veya e-posta yoluyla ilettiğiniz kişisel veriler yalnızca tarafınızla iletişim kurulması ve hizmetlerin sunulması amacıyla işlenmektedir.',
      'Kişisel verileriniz; hizmet ifası, yasal yükümlülüklerin yerine getirilmesi ve meşru menfaat dışında hiçbir amaçla üçüncü taraflarla paylaşılmaz, satılmaz veya kiralanmaz. Verileriniz, standart endüstri güvenlik protokolleri ve şifreleme yöntemleriyle korunmaktadır.',
      'Kişisel verilerinizin silinmesini, düzeltilmesini veya işlenmesine itiraz etmek istiyorsanız info@avukatfatihaktas.av.tr adresinden bize ulaşabilirsiniz.',
    ],
  },
  {
    number: '06',
    title: 'KVKK Bildirimi',
    content: [
      '6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında Aktaş Hukuk Bürosu, veri sorumlusu sıfatıyla hareket etmektedir. Toplanan veriler; hizmet sunumu, müşteri ilişkileri yönetimi ve yasal yükümlülüklerin yerine getirilmesi amaçlarıyla işlenmektedir.',
      'KVKK\'nın 11. maddesi uyarınca sahip olduğunuz haklar: kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse buna ilişkin bilgi talep etme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmesi hâlinde düzeltilmesini isteme ve silinmesini ya da yok edilmesini isteme.',
      'KVKK kapsamındaki haklarınızı kullanmak için kimliğinizi doğrulayan belgelerle birlikte yazılı başvurunuzu büromuzun adresine iletebilir ya da info@avukatfatihaktas.av.tr e-posta adresine gönderebilirsiniz. Başvurular yasal süre içinde yanıtlanacaktır.',
    ],
  },
  {
    number: '07',
    title: 'Çerez Politikası',
    content: [
      'Bu web sitesi, kullanıcı deneyimini iyileştirmek amacıyla çerez (cookie) kullanabilir. Çerezler, tarayıcınız tarafından cihazınızda saklanan küçük metin dosyalarıdır.',
      'Sitede kullanılan çerezler: Oturum çerezleri (tarayıcı kapatıldığında silinen, geçici çerezler) ve analitik çerezler (anonim ziyaretçi istatistikleri için) olmak üzere iki kategoride değerlendirilebilir. Reklam amaçlı çerez kullanılmamaktadır.',
      'Tarayıcı ayarlarınızdan çerezleri devre dışı bırakabilirsiniz; ancak bu durumda sitenin bazı işlevleri düzgün çalışmayabilir. Siteyi kullanmaya devam etmek, çerez kullanımını kabul ettiğiniz anlamına gelir.',
    ],
  },
  {
    number: '08',
    title: 'Telif Hakları',
    content: [
      'Bu sitede yer alan tüm metin, görsel, grafik, logo ve içeriklerin telif hakları Aktaş Hukuk Bürosu\'na aittir ve ilgili ulusal ve uluslararası telif hakkı yasalarıyla korunmaktadır.',
      'İçerikler; kaynak gösterilmek kaydıyla yalnızca kişisel ve ticari olmayan amaçlarla kısmen alıntılanabilir. Bunun dışında izin alınmaksızın kopyalanamaz, çoğaltılamaz, uyarlanamaz veya herhangi bir mecrada yayımlanamaz.',
      'İhlal tespit edilmesi durumunda, büromuz yasal yollara başvurma hakkını saklı tutar.',
    ],
  },
  {
    number: '09',
    title: 'Üçüncü Taraf Bağlantılar',
    content: [
      'Web sitemiz, bilgilendirme amacıyla üçüncü taraf web sitelerine bağlantılar içerebilir. Bu bağlantılar, ilgili sitelerin içeriklerinin onaylandığı anlamına gelmez.',
      'Bağlantı verilen üçüncü taraf sitelerin içerikleri, gizlilik politikaları ve güvenliği üzerinde herhangi bir denetimimiz bulunmamaktadır. Bu sitelerden kaynaklanan zararlar veya veri kayıpları için büromuz hiçbir şekilde sorumlu tutulamaz.',
      'Üçüncü taraf siteleri ziyaret etmeden önce o sitelerin gizlilik politikalarını ve kullanım koşullarını incelemenizi öneririz.',
    ],
  },
  {
    number: '10',
    title: 'Uygulanacak Hukuk ve Yetki',
    content: [
      'Bu yasal uyarılar Türk hukuku kapsamında yorumlanır ve uygulanır. Bu site ile ilgili ortaya çıkabilecek her türlü uyuşmazlıkta Çanakkale mahkemeleri ve icra daireleri yetkilidir.',
      'Bu koşulların herhangi bir hükmünün geçersiz veya uygulanamaz bulunması, diğer hükümlerin geçerliliğini etkilemez.',
    ],
  },
]

export default function YasalUyarilarPage() {
  return (
    <>
      <Header />
      <main>

        {/* ── Hero ── */}
        <section
          className="relative pt-40 pb-24 overflow-hidden"
          style={{ background: '#111126' }}
        >
          <div className="absolute inset-0 bg-diagonal-lines" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(196,163,90,0.05) 0%, transparent 55%)',
            }}
          />

          <div className="relative max-w-5xl mx-auto px-6 lg:px-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[#8A8AAC] hover:text-[#C4A35A] transition-colors text-[11px] tracking-[0.2em] uppercase font-sans mb-10"
            >
              <ArrowLeft size={13} strokeWidth={1.5} />
              Ana Sayfa
            </Link>

            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-10 bg-[#C4A35A]" />
              <span className="font-sans text-[10px] tracking-[0.45em] uppercase text-[#C4A35A]">
                Hukuki Bildirim
              </span>
            </div>

            <h1
              className="font-serif font-bold text-[#F2EEE6] mb-5"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            >
              Yasal Uyarılar
            </h1>

            <p
              className="font-sans text-[#8A8AAC] leading-relaxed max-w-xl mb-12"
              style={{ fontSize: 15 }}
            >
              Bu sayfa; site kullanım koşullarını, sorumluluk sınırlılıklarını, gizlilik
              ve çerez politikasını, KVKK bildirimini, telif haklarını ve diğer yasal
              bildirimleri içermektedir.
            </p>

            {/* quick nav */}
            <div className="flex flex-wrap gap-2">
              {sections.map((s) => (
                <a
                  key={s.number}
                  href={`#bolum-${s.number}`}
                  className="inline-flex items-center gap-1.5 font-sans text-[10px] tracking-[0.15em] uppercase px-3 py-1.5 transition-colors duration-200 text-[#8A8AAC] hover:text-[#C4A35A]"
                  style={{ border: '1px solid rgba(196,163,90,0.2)' }}
                >
                  <FileText size={9} strokeWidth={1.5} />
                  {s.title}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── Content ── */}
        <section style={{ background: '#F7F4EE', paddingBottom: '7rem' }}>
          <div className="max-w-5xl mx-auto px-6 lg:px-12">
            <div
              className="flex flex-col"
              style={{ border: '1px solid rgba(110,74,0,0.15)', marginTop: 0 }}
            >
              {sections.map((section, i) => (
                <div
                  id={`bolum-${section.number}`}
                  key={section.number}
                  className="group p-10 lg:p-12 hover:bg-[#F5F0E8] transition-colors duration-300 scroll-mt-28"
                  style={{
                    background: '#FDFBF7',
                    borderTop: i > 0 ? '1px solid rgba(110,74,0,0.09)' : 'none',
                  }}
                >
                  <div className="flex items-start gap-8">
                    <span
                      className="font-sans text-[11px] tracking-[0.3em] flex-shrink-0 mt-1"
                      style={{ color: 'rgba(110,74,0,0.4)' }}
                    >
                      {section.number}
                    </span>
                    <div className="flex-1">
                      <h2 className="font-serif text-[#1A1A1A] font-bold text-[20px] mb-5 group-hover:text-[#5A3800] transition-colors duration-200">
                        {section.title}
                      </h2>
                      <div className="flex flex-col gap-4">
                        {section.content.map((paragraph, j) => (
                          <p
                            key={j}
                            className="font-sans text-[#26263C] leading-[1.95]"
                            style={{ fontSize: 14.5 }}
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-8">
              <p className="font-sans text-[#8A8A9C] text-[11.5px] tracking-wide">
                Son güncelleme: Nisan 2025 — Aktaş Hukuk Bürosu
              </p>
              <Link
                href="/iletisim"
                className="font-sans text-[11px] tracking-[0.2em] uppercase text-[#7A5200] hover:text-[#1A1A1A] transition-colors duration-200"
              >
                Sorularınız için iletişime geçin →
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
