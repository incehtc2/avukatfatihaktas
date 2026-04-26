export interface Service {
  title: string
  slug: string
  description: string
  icon: string
  image: string
  content: string
}

const servicesData: Service[] = [
  {
    title: "Boşanma Davaları",
    slug: "bosanma-davalari",
    description: "Anlaşmalı ve çekişmeli boşanma davalarında uzman hukuki destek.",
    icon: "💔",
    image: "/bosanma.webp",
    content: `<p>Boşanma davaları, <strong>evlilik birliğinin sona erdirilmesi</strong> amacıyla açılır ve hem duygusal hem de hukuki açıdan hassas süreçlerdir. Bu davalarda, tarafların haklarının korunması ve sürecin olabilecek en kısa sürede tamamlanması önem taşır.</p><p><strong>Anlaşmalı Boşanma:</strong> Tarafların nafaka, mal paylaşımı, velayet gibi tüm konularda mutabakata vardığı, genellikle tek celsede sonuçlanan davalardır. Protokol hazırlanması ve mahkemeye sunulması sürecinde avukat desteği, eksiksiz ve sorunsuz bir işlemi sağlar.</p><p><strong>Çekişmeli Boşanma:</strong> Tarafların anlaşamadığı, velayet, nafaka veya mal rejimi gibi konularda uyuşmazlık yaşandığında görülen davalardır. Bu süreçler, delillerin toplanması, tanıkların dinlenmesi ve uzun yargılama süreçlerini gerektirebilir.</p><p><strong>Nafaka ve Mal Rejimi Uyuşmazlıkları:</strong> Yoksulluk nafakası, iştirak nafakası ve evlilik süresince edinilen malların paylaşımı gibi konularda, uzman hukuki temsil hak kayıplarının önlenmesi açısından kritik rol oynar.</p>`
  },
  {
    title: "Aile Hukuku",
    slug: "aile-hukuku",
    description: "Boşanma, nafaka, velayet ve mal rejimi konularında uzman destek.",
    icon: "👪",
    image: "/aile.jpg",
    content: `<p>Aile hukuku, <strong>aile bireyleri arasındaki hukuki ilişkileri düzenleyen</strong> ve toplumsal yapının en önemli unsuru olan aile kurumunu korumayı amaçlayan bir hukuk dalıdır. Bu alan, evlilik, boşanma, velayet, nafaka, mal paylaşımı gibi konuları kapsar.</p><p><strong>Boşanma:</strong> Anlaşmalı boşanma davaları kısa sürede ve tarafların mutabakatıyla çözümlenirken, çekişmeli boşanma davaları daha detaylı ve kapsamlı bir hukuki süreci gerektirir.</p><p><strong>Nafaka:</strong> Yoksulluk nafakası, iştirak nafakası ve tedbir nafakası gibi nafaka türlerinde talep ve itiraz süreçlerini yürütüyor; ödemelerin düzenli yapılmasını sağlamak için hukuki yollara başvuruyoruz.</p><p><strong>Velayet:</strong> Çocuğun üstün yararını gözeterek velayet düzenlemelerinin yapılması, değiştirilmesi veya kaldırılması süreçlerinde hukuki danışmanlık ve dava takibi sağlıyoruz.</p>`
  },
  {
    title: "Ceza Hukuku",
    slug: "ceza-hukuku",
    description: "Şüpheli, sanık veya mağdur vekilliğinde etkin temsil.",
    icon: "⚖️",
    image: "/ceza.jpg",
    content: `<p>Ceza hukuku, <strong>suç isnadı</strong> ile karşı karşıya kalan veya mağdur olan kişilerin haklarını korumayı amaçlar. Ceza davaları, hem özgürlük hem de itibar açısından kritik sonuçlar doğurabileceğinden, profesyonel hukuki temsil şarttır.</p><p><strong>Sanık Savunması:</strong> Adil yargılanma hakkı kapsamında savunma yapılır. Delillerin toplanması, tanık beyanlarının alınması ve hukuki argümanların güçlü şekilde sunulması sağlanır.</p><p><strong>Mağdur Temsili:</strong> Suç mağdurlarının haklarının korunması, tazminat taleplerinin takibi ve hukuki süreçlerin etkin şekilde yürütülmesi sağlanır.</p><p><strong>İfade ve Sorgu:</strong> Gözaltı veya tutuklama süreçlerinde, ifade verme ve sorgu aşamalarında hukuki destek sunularak hak kayıpları önlenir.</p>`
  },
  {
    title: "İş Hukuku",
    slug: "is-hukuku",
    description: "İşçi ve işveren arasındaki uyuşmazlıklarda profesyonel temsil.",
    icon: "📋",
    image: "/ishukuku.jpg",
    content: `<p>İş hukuku, <strong>çalışma hayatındaki hak ve yükümlülükleri</strong> düzenler ve işçi ile işveren arasındaki ilişkilerin yasal çerçevede yürütülmesini sağlar.</p><p><strong>İşe İade Davaları:</strong> Haksız fesih sonrası işe dönüş taleplerinde profesyonel temsil sağlanır. Yargı sürecinde gerekli dilekçeler hazırlanır, deliller toplanır ve duruşmalarda etkili savunma yapılır.</p><p><strong>İşçilik Alacakları:</strong> Fazla mesai, kıdem tazminatı, ihbar tazminatı, yıllık izin ve diğer işçilik alacaklarının tahsili için dava ve icra süreçleri titizlikle yürütülür.</p><p><strong>İş Sözleşmeleri:</strong> İşe girişte ya da iş ilişkisi devam ederken sözleşmelerin hazırlanması, yorumlanması ve mevzuata uygun hale getirilmesi konularında hukuki danışmanlık sunulur.</p>`
  },
  {
    title: "Ticaret Hukuku",
    slug: "ticaret-hukuku",
    description: "Şirketler ve ticari işlemler için kapsamlı hukuki çözümler.",
    icon: "📈",
    image: "/ticaret.jpg",
    content: `<p>Ticaret hukuku, <strong>şirketler ve ticari faaliyetler</strong> için yasal çerçeveyi belirler ve işletmelerin hukuka uygun şekilde faaliyet göstermesini sağlar.</p><p><strong>Şirket Kuruluşu:</strong> Anonim, limited ve diğer şirket türlerinin mevzuata uygun şekilde kuruluş işlemleri gerçekleştirilir. Ortaklık sözleşmeleri hazırlanır, ticaret sicili tescili ve gerekli izinler alınır.</p><p><strong>Sözleşmeler:</strong> Ticari sözleşmelerin hazırlanması, incelenmesi ve revize edilmesi konularında hukuki destek sağlanır.</p><p><strong>Uyuşmazlık Çözümleri:</strong> Ticari anlaşmazlıkların çözümünde tahkim, arabuluculuk ve dava yolları etkin şekilde kullanılır.</p>`
  },
  {
    title: "Gayrimenkul Hukuku",
    slug: "gayrimenkul-hukuku",
    description: "Taşınmaz mallarla ilgili hukuki süreçlerde uzman destek.",
    icon: "🏠",
    image: "/gayrimenkul.jpg",
    content: `<p>Gayrimenkul hukuku, <strong>taşınmaz mallara ilişkin mülkiyet ve diğer ayni hakların korunması</strong> ile ilgili tüm hukuki süreçleri kapsayan bir hukuk dalıdır.</p><p><strong>Tapu İptal ve Tescil Davaları:</strong> Hatalı tapu kayıtlarının düzeltilmesi, sahtecilik veya usulsüz işlemler nedeniyle oluşan hak kayıplarının giderilmesi için dava açılması.</p><p><strong>Ortaklığın Giderilmesi (İzale-i Şuyu):</strong> Birden fazla kişinin hissedar olduğu taşınmazlarda, mülkiyetin tek kişiye devri veya satış yoluyla ortaklığın sona erdirilmesi.</p><p><strong>Kira Davaları:</strong> Tahliye davaları, kira bedelinin tespiti, kira alacaklarının tahsili ve kiracı–mal sahibi uyuşmazlıklarının çözümü.</p><p><strong>Kamulaştırma ve İstimlak:</strong> Devletin taşınmazlara el koyma sürecinde hak kaybının önlenmesi, bedel artırımı ve geri alma davalarının yürütülmesi.</p>`
  },
  {
    title: "Miras Hukuku",
    slug: "miras-hukuku",
    description: "Miras paylaşımı ve vasiyetname düzenleme konularında danışmanlık.",
    icon: "📜",
    image: "/miras.jpg",
    content: `<p>Miras hukuku, <strong>malvarlığının ölüm sonrası paylaşımı</strong> ile ilgilenir ve mirasçıların haklarının korunmasını amaçlar.</p><p><strong>Miras Paylaşımı:</strong> Kanuni ve atanmış mirasçıların yasal haklarının korunması, paylaşımın usule ve kanuna uygun şekilde yapılması sağlanır.</p><p><strong>Vasiyetname:</strong> Miras bırakanın malvarlığının nasıl paylaşılacağını belirten irade beyanlarının hukuka uygun olarak hazırlanması ve gerektiğinde açılması işlemleri yapılır.</p><p><strong>Tenkis Davaları:</strong> Saklı paylı mirasçıların haklarının ihlal edilmesi durumunda, hak kaybını önlemek amacıyla açılan davaların takibi sağlanır.</p>`
  },
  {
    title: "İcra ve İflas Hukuku",
    slug: "icra-iflas-hukuku",
    description: "Alacak tahsili ve iflas süreçlerinde hukuki çözüm.",
    icon: "📄",
    image: "/iflas.jpg",
    content: `<p>İcra ve iflas hukuku, <strong>alacakların tahsili ve borçların tasfiyesi</strong> ile ilgilenir. Amaç, alacaklının hakkına en kısa sürede ulaşmasını ve borçlunun malvarlığının adil şekilde tasfiye edilmesini sağlamaktır.</p><p><strong>İcra Takibi:</strong> Borçların yasal yollarla tahsili, haciz ve satış işlemlerinin yürütülmesi.</p><p><strong>İflas Davaları:</strong> Borçlunun malvarlığının tasfiye edilmesi ve alacaklılar arasında eşit paylaştırma yapılması.</p><p><strong>Konkordato:</strong> Borçların yeniden yapılandırılması ve iflasın önlenmesi için anlaşma süreçleri.</p>`
  },
  {
    title: "Hukuk Danışmanlığı",
    slug: "hukuk-danismanligi",
    description: "Bireysel ve kurumsal hukuki danışmanlık hizmetleri.",
    icon: "🛡️",
    image: "/danisman.jpg",
    content: `<p>Hukuk danışmanlığı, yalnızca mevcut hukuki sorunların çözümü için değil, <strong>ileride doğabilecek risklerin önceden tespit edilmesi ve önlenmesi</strong> amacıyla verilen profesyonel bir hizmettir.</p><p><strong>Bireysel Danışmanlık:</strong> Boşanma, miras, gayrimenkul, icra-iflas, tüketici hakları gibi kişisel hukuki sorunlarda yol gösterici çözümler sunuyoruz.</p><p><strong>Kurumsal Danışmanlık:</strong> Şirket kuruluşu, sözleşme hazırlanması, iş hukuku, marka tescili, ticari davalar ve uyum süreçlerinde profesyonel destek sağlıyoruz.</p>`
  },
  {
    title: "Tüketici Hukuku",
    slug: "tuketici-hukuku",
    description: "Tüketici haklarının korunması ve dava süreçleri.",
    icon: "🛒",
    image: "/tuketici.webp",
    content: `<p>Tüketici hukuku, <strong>tüketicilerin mal ve hizmet alımlarında karşılaştıkları sorunlarda haklarını</strong> koruyan bir hukuk dalıdır.</p><p><strong>Ayıplı Mal ve Hizmet:</strong> Satın alınan ürün veya hizmetin beklenen kalitede olmaması durumunda tüketicinin hakları ve bu hakların nasıl aranacağı konularında destek sağlanır.</p><p><strong>Garanti ve İade:</strong> Ürünlerin garanti süreleri, garanti kapsamı ve ayıplı ürünlerde iade, değişim ya da onarım süreçlerinde hukuki yardım sunulur.</p><p><strong>Mesafeli Satış ve İnternet Alışverişleri:</strong> Online alışverişlerde tüketici hakları, cayma hakkı ve yasal düzenlemeler konusunda danışmanlık verilir.</p>`
  },
  {
    title: "Fikri Mülkiyet",
    slug: "fikri-mulkiyet",
    description: "Patent, marka ve telif haklarının korunması.",
    icon: "💡",
    image: "/fikri.png",
    content: `<p>Fikri mülkiyet hukuku, <strong>yaratıcı ve yenilikçi çalışmaların korunmasını</strong> ve bu çalışmalardan doğan hakların güvence altına alınmasını sağlar.</p><p><strong>Patent:</strong> Buluş sahiplerinin haklarının korunması, tescil işlemlerinin yürütülmesi ve ihlallere karşı hukuki yolların kullanılması.</p><p><strong>Marka:</strong> Ticari işaretlerin tescili, korunması ve marka ihlallerine karşı dava süreçleri.</p><p><strong>Telif Hakları:</strong> Edebi, sanatsal, bilimsel ve dijital eserlerin korunması, izinsiz kullanım ve çoğaltmalara karşı hukuki destek.</p>`
  }
]

export default servicesData
