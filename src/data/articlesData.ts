export interface Article {
  id: number
  title: string
  summary: string
  date: string
  content: string
}

export const articles: Article[] = [
  {
    id: 1,
    title: '"Boşanma Davası ve Boşanma Türleri"',
    summary: 'Boşanma davasının açılması, süreçleri ve farklı boşanma türleri hakkında kapsamlı bilgi.',
    date: '07 Ağustos 2025',
    content: `<strong>Boşanma Davası Nedir?</strong><br/>Boşanma davası, evlilik birliğinin yasal olarak sona erdirilmesi amacıyla açılan hukuki bir süreçtir. Bu dava, eşlerin evlilik birliğini sona erdirmek istemesi durumunda aile mahkemesine başvurmaları ile başlar.<br/><br/><strong>Boşanma Davası Açma Şartları</strong><br/>- Evlilik birliğinin kurulmuş olması<br/>- En az 1 yıl evli kalınması (anlaşmalı boşanmalarda)<br/>- Dava sebebinin hukuka uygun şekilde belirtilmesi<br/><br/><strong>Boşanma Türleri</strong><br/><strong>1. Anlaşmalı Boşanma</strong><br/>Eşlerin boşanma ve boşanmayla ilgili tüm sonuçlarda anlaşmaya vardığı daha hızlı bir boşanma türüdür. Evlilik en az 1 yıl sürmüş olmalıdır.<br/><br/><strong>2. Çekişmeli Boşanma</strong><br/>Eşlerin boşanma ve/veya boşanmanın sonuçları üzerinde anlaşamadığı durumlarda açılan dava türüdür. Mahkeme deliller ve tanık ifadeleri doğrultusunda karar verir.<br/><br/><strong>Boşanma Sebepleri</strong><br/>- Kötü muamele veya şiddet<br/>- Ahlaka aykırı davranışlar<br/>- Haysiyetsiz hayat sürme<br/>- Suç işleme veya hapis cezası<br/>- Evlilik birliğinin temelinden sarsılması<br/><br/><strong>Sonuç ve Tavsiye</strong><br/>Boşanma süreci hukuki karmaşıklıklar barındırabilir. Her durumda, haklarınızı korumak ve süreci doğru yönetmek için deneyimli bir avukattan destek almanızı öneririz.`
  },
  {
    id: 2,
    title: '"Velayet Davasında Nelere Dikkat Edilmeli?"',
    summary: 'Çocuk velayeti davalarında önemli hususlar, mahkemenin karar kriterleri ve süreç hakkında detaylı bilgi.',
    date: '05 Ağustos 2025',
    content: `<strong>Velayet Nedir?</strong><br/>Velayet, çocuğun bakım, eğitim ve temsilinden sorumlu olan ebeveynin yasal hakkıdır. Boşanma veya ayrılık durumlarında velayet hakkı kimi zaman çekişmeli hale gelebilir.<br/><br/><strong>Mahkemenin Velayet Kararını Etkileyen Faktörler</strong><br/>- <strong>Çocuğun Yaşı ve İhtiyaçları:</strong> Küçük yaşta çocukların annede kalması genellikle tercih edilir.<br/>- <strong>Ebeveynlerin Maddi ve Manevi Durumu:</strong> Her iki ebeveynin gelir durumu, yaşam koşulları incelenir.<br/>- <strong>Çocuğun İstekleri:</strong> Yaşına bağlı olarak çocuğun görüşü dikkate alınır.<br/><br/><strong>Velayet Türleri</strong><br/>- <strong>Anne Velayeti:</strong> Genellikle küçük yaş çocuklarda kabul edilir.<br/>- <strong>Baba Velayeti:</strong> Özellikle çocuk yaşı büyüdüğünde veya anne bakım yetersizliğinde.<br/>- <strong>Ortak Velayet:</strong> Türkiye'de uygulamada nadirdir.<br/><br/><strong>Velayet Değişikliği Mümkün Müdür?</strong><br/>Evet, çocuğun menfaatine aykırı durumlar ortaya çıkarsa velayet değişikliği talep edilebilir. Mahkeme bu talebi değerlendirir ve gerekli gördüğü takdirde velayeti diğer ebeveyne verir.<br/><br/><strong>Sonuç</strong><br/>Velayet davaları hassas süreçlerdir. Bu davalarda hukuki destek almak, hak kaybını önlemek ve çocuğun yararına kararlar alınmasını sağlamak açısından büyük önem taşır.`
  },
  {
    id: 3,
    title: '"Nafaka Türleri ve Hesaplama Kriterleri"',
    summary: 'Nafaka türleri, kimlerin nafaka hakkı olduğu, hesaplama yöntemleri hakkında detaylı bilgi.',
    date: '30 Temmuz 2025',
    content: `<strong>Nafaka Nedir?</strong><br/>Nafaka, bir kişinin diğerine ekonomik destek sağlamak amacıyla mahkeme kararıyla ödediği maddi yardımdır.<br/><br/><strong>Nafaka Türleri</strong><br/>- <strong>Yoksulluk Nafakası:</strong> Boşanma sonrasında ekonomik olarak yoksullaşan eşin talep ettiği nafakadır.<br/>- <strong>Tedbir Nafakası:</strong> Boşanma davası devam ederken geçici olarak talep edilen nafakadır.<br/>- <strong>Katkı Nafakası:</strong> Evlilik birliği içinde katkısı bulunan eşin talep edebileceği nafakadır.<br/>- <strong>Çocuk Nafakası:</strong> Çocukların temel ihtiyaçlarının karşılanması için velayet sahibi olmayan ebeveynden talep edilir.<br/><br/><strong>Nafaka Hesaplama Kriterleri</strong><br/>Mahkeme nafaka miktarını belirlerken şunları değerlendirir:<br/>- Tarafların gelir ve maddi durumu<br/>- Tarafların sosyal ve ekonomik yaşam standartları<br/>- Nafaka talep edenin yaşı, sağlığı ve ihtiyaçları<br/>- Nafaka verenin ödeme gücü<br/>- Evlilik süresi ve tarafların katkıları<br/><br/><strong>Sonuç</strong><br/>Nafaka, tarafların ekonomik haklarını koruyan önemli bir hukuki müessesedir. Nafaka taleplerinde hukuki destek almak, hakkınızı doğru savunmak için gereklidir.`
  },
  {
    id: 4,
    title: '"Adli Para Cezası Nedir? Hapis Cezasına Alternatif mi?"',
    summary: 'Adli para cezasının tanımı, hangi durumlarda uygulandığı ve hapis cezasıyla ilişkisi hakkında detaylı bilgi.',
    date: '29 Temmuz 2025',
    content: `<strong>Adli Para Cezası Nedir?</strong><br/>Adli para cezası, mahkemeler tarafından suç işleyen kişilere verilen, belirli bir para miktarını ödeme yükümlülüğü içeren cezai yaptırımdır. Hapis cezasına alternatif olarak ya da bağımsız bir ceza olarak uygulanabilir.<br/><br/><strong>Adli Para Cezası ve Hapis Cezası İlişkisi</strong><br/>- Bazı suçlarda adli para cezası, hapis cezasının yerine geçer.<br/>- Ödeme yapılmadığı takdirde belirli süreli hapis cezasına çevrilebilir.<br/>- Mahkeme, suçun ağırlığı ve failin durumuna göre ceza türüne karar verir.<br/><br/><strong>Adli Para Cezasının Hesaplanması</strong><br/>Ceza miktarı, gün sayısı ve günlük adli para miktarının çarpılmasıyla belirlenir. Günlük adli para miktarı, failin gelir durumu ve ekonomik şartları dikkate alınarak mahkemece belirlenir.<br/><br/><strong>Adli Para Cezasının Ödenmemesi Durumu</strong><br/>Ödeme yapılmazsa ceza hapis cezasına çevrilebilir. Hapis cezasının süresi, ödenmeyen para cezası gün sayısı üzerinden hesaplanır.<br/><br/><strong>Sonuç</strong><br/>Adli para cezası, hapis cezasına alternatif olarak hukuk sisteminde önemli bir yer tutar. Bu süreçlerde hukuki danışmanlık almak hak kaybını önler.`
  },
  {
    id: 5,
    title: '"Hakaret Suçu Nedir? Sosyal Medyada Hakaretin Cezası"',
    summary: 'Hakaret suçunun tanımı, sosyal medyada hakaretin hukuki sonuçları ve ceza yaptırımları.',
    date: '28 Temmuz 2025',
    content: `<strong>Hakaret Suçu Nedir?</strong><br/>Hakaret, bir kişinin onur, şeref ve saygınlığına yönelik olarak sözlü, yazılı veya davranışla yapılan aşağılayıcı eylemler bütünüdür. Türk Ceza Kanunu'nda (TCK) 125. maddede düzenlenmiştir.<br/><br/><strong>Sosyal Medyada Hakaret</strong><br/>Sosyal medya platformlarında yapılan hakaretler, klasik hakaret suçlarından farklı olarak delil toplama süreçlerinde özel zorluklar içerebilir. Ancak hukuki açıdan sosyal medyada yapılan hakaretler de ceza kapsamındadır.<br/><br/><strong>Ceza ve Yaptırımlar</strong><br/>- Hakaret suçu, mağdurun şikayeti üzerine soruşturulur.<br/>- Ceza genellikle para cezası veya hapis cezası (6 aydan 2 yıla kadar) olabilir.<br/>- Sosyal medyada hakaret ise suçun ağırlığına göre daha hassas değerlendirilir.<br/><br/><strong>Hakaret Suçunda Dikkat Edilmesi Gerekenler</strong><br/>- Sosyal medyada paylaştığınız içeriklerin sorumluluğu size aittir.<br/>- İftira ve hakaret farklı suçlardır; iftira kanıtlanması halinde daha ağır ceza alabilir.<br/>- Şikayetçi olunmadığı sürece çoğu hakaret davası açılmaz.<br/><br/><strong>Sonuç</strong><br/>Hakaret içeren paylaşımlar, hem cezai hem de manevi yaptırımlarla sonuçlanabilir. Herhangi bir hakaret mağduriyeti durumunda hukuki destek almak faydalı olacaktır.`
  },
  {
    id: 6,
    title: '"Uzaklaştırma Kararı Nasıl Alınır? Aile İçi Şiddet Davaları"',
    summary: 'Aile içi şiddet durumlarında uzaklaştırma kararının alınması süreci ve mağdurların hakları.',
    date: '28 Temmuz 2025',
    content: `<strong>Uzaklaştırma Kararı Nedir?</strong><br/>Uzaklaştırma kararı, şiddet mağdurlarını korumak amacıyla mahkeme tarafından verilen ve şiddet uygulayan kişinin mağdura yaklaşmasını engelleyen bir koruma tedbiridir.<br/><br/><strong>Hukuki Dayanak</strong><br/>Türkiye'de aile içi şiddetle mücadelede koruma tedbirleri 6284 sayılı Ailenin Korunması ve Kadına Karşı Şiddetin Önlenmesine Dair Kanun ile düzenlenmiştir.<br/><br/><strong>Uzaklaştırma Kararı Nasıl Alınır?</strong><br/>1. <strong>Başvuru:</strong> Mağdur veya yakınları, savcılık, polis veya doğrudan aile mahkemesine başvurabilir.<br/>2. <strong>İnceleme:</strong> Polis ve sosyal hizmetler durumu değerlendirir, rapor hazırlar.<br/>3. <strong>Mahkeme Kararı:</strong> Mahkeme, deliller ışığında koruma ve uzaklaştırma kararı verir.<br/>4. <strong>Kararın Uygulanması:</strong> Polis ve jandarma kararı derhal uygular.<br/><br/><strong>Mağdurların Hakları</strong><br/>- Ücretsiz hukuki yardım alma hakkı<br/>- Sosyal hizmetler ve psikolojik destek<br/>- Kadın sığınma evlerinden yararlanma imkanı<br/><br/><strong>Sonuç</strong><br/>Aile içi şiddetle mücadelede uzaklaştırma kararı, mağdurların korunması için hayati önem taşır.`
  },
  {
    id: 7,
    title: '"İcra Takibi Nedir ve Nasıl Başlatılır?"',
    summary: 'Alacakların tahsili için başlatılan icra takibi süreci, aşamaları ve hukuki dayanakları.',
    date: '28 Temmuz 2025',
    content: `<strong>İcra Takibi Nedir?</strong><br/>İcra takibi, bir alacağın mahkeme kararı olmadan, doğrudan icra dairesi aracılığıyla tahsil edilmesini sağlayan hukuki bir süreçtir.<br/><br/><strong>İcra Takibinin Hukuki Dayanağı</strong><br/>İcra ve İflas Kanunu (İİK) kapsamında düzenlenen icra takibi, özellikle borcun yazılı bir belgeyle ispatlanması durumunda kolaylıkla başlatılabilir.<br/><br/><strong>İcra Takibi Aşamaları</strong><br/>1. <strong>İcra Talebi:</strong> Alacaklı, yetkili icra müdürlüğüne başvurarak takip talebinde bulunur.<br/>2. <strong>İcra Emrinin Gönderilmesi:</strong> Borçluya ödeme emri gönderilir, 7 gün süre tanınır.<br/>3. <strong>Borçlunun Cevabı:</strong> Borçlu ödeme yaparsa takip sona erer. İtiraz ederse dosya mahkemeye gider.<br/>4. <strong>Haciz ve Tahsilat:</strong> Borçlu ödemez ve itiraz etmezse, mal varlığına haciz işlemi uygulanır.<br/><br/><strong>Sonuç</strong><br/>İcra takibi, alacakların hızlı ve etkin bir şekilde tahsil edilmesini sağlar. Sürecin hukuki kurallara uygun yürütülmesi gereklidir.`
  },
  {
    id: 8,
    title: '"Eve Gelen İcra Memuruna Ne Yapılmalı?"',
    summary: 'Eve gelen icra memuruyla karşılaşıldığında izlenmesi gereken hukuki prosedürler ve haklarınız.',
    date: '27 Temmuz 2025',
    content: `<strong>Eve Gelen İcra Memuruna Karşı Haklarınız</strong><br/>- İcra memurunun kimlik ve görev belgelerini görmek istemek hakkınız vardır.<br/>- Haciz işlemi yapılmadan önce haciz yapılacak malın listesinin bildirilmesi gerekir.<br/><br/><strong>Eve Gelen İcra Memuruna Karşı Yapılması Gerekenler</strong><br/>1. <strong>Sakin ve Saygılı Olun:</strong> İcra memuru yasal görevini yapmaktadır.<br/>2. <strong>Kimlik ve Görev Belgelerini Kontrol Edin</strong><br/>3. <strong>Haciz Listesini İsteyin</strong><br/>4. <strong>Haciz Edilemeyecek Malları Bilin:</strong> Temel ihtiyaç maddeleri, çocuklar için zorunlu eşyalar, mesleki gereçler haczedilemez.<br/>5. <strong>Ödeme veya İtiraz Hakkınızı Kullanın</strong><br/>6. <strong>Hukuki Destek Alın</strong><br/><br/><strong>İcra Memuru Evden Zorla Girebilir mi?</strong><br/>İcra memuru, borçlunun evine zorla giremez. Ancak borçlu kapıyı açmazsa, haciz işlemi için mahkeme kararı ile kapı açılabilir.<br/><br/><strong>Sonuç</strong><br/>Haciz edilemeyen mallarınızı öğrenmek, belgeleri kontrol etmek ve gerekirse hukuki destek almak sizi koruyacaktır.`
  },
  {
    id: 9,
    title: '"Taksitlendirme ve Borç Yapılandırma İmkanları"',
    summary: 'Borçlarınızı taksitlendirme ve yapılandırma seçenekleri ile ödeme kolaylıkları hakkında rehber.',
    date: '24 Temmuz 2025',
    content: `<strong>Borç Yapılandırma Nedir?</strong><br/>Borç yapılandırma, mevcut borçların ödenmesini kolaylaştırmak amacıyla, borcun vadesinin, faiz oranlarının veya taksit sayısının yeniden düzenlenmesi işlemidir.<br/><br/><strong>Borç Yapılandırma İmkanları</strong><br/>1. <strong>Vergi Borçları:</strong> Gelir İdaresi Başkanlığı zaman zaman borç yapılandırma imkanı sağlar. Faiz ve gecikme cezalarının bir kısmı silinebilir.<br/>2. <strong>SGK Borçları:</strong> Sosyal Güvenlik Kurumu da prim borçları için yapılandırma seçenekleri sunar.<br/>3. <strong>Bankalar:</strong> Kredi ve kredi kartı borçları için bankalar yapılandırma teklif edebilir.<br/>4. <strong>Ticari Borçlar:</strong> Alacaklı ile müzakere edilerek taksitlendirilir.<br/><br/><strong>Dikkat Edilmesi Gerekenler</strong><br/>- Yapılandırma başvurusunun süresi önemlidir.<br/>- Taksitlerin düzenli ödenmemesi durumunda yapılandırma bozulabilir.<br/><br/><strong>Sonuç</strong><br/>Borç yapılandırma ve taksitlendirme seçenekleri, ödeme güçlüğü çeken kişilere finansal rahatlama sağlar.`
  },
  {
    id: 10,
    title: '"Tapu İptali ve Tescil Davası Nedir?"',
    summary: 'Tapu iptali ve tescil davalarının hukuki temelleri, şartları ve süreçleri hakkında detaylı bilgi.',
    date: '21 Temmuz 2025',
    content: `<strong>Tapu İptali ve Tescil Davası Nedir?</strong><br/>Tapu iptali ve tescil davası, bir taşınmazın tapu kaydında yapılan hukuka aykırı kayıtların iptali ve gerçek malik adına tescili için açılan dava türüdür.<br/><br/><strong>Tapu İptali Nedenleri</strong><br/>- Tapu kaydının usulsüz veya hukuka aykırı olarak yapılması<br/>- Sahte belge veya vekaletname kullanılması<br/>- Yanlış kişiye tescil yapılması<br/>- Ölüme bağlı tasarruflarda usulsüzlük<br/><br/><strong>Dava Süreci</strong><br/>1. <strong>Dava Dilekçesi:</strong> Hak sahibi veya vekili tarafından yetkili mahkemeye başvurulur.<br/>2. <strong>Delillerin Sunulması:</strong> Tapu kayıtları, satış sözleşmeleri, bilirkişi raporları mahkemeye sunulur.<br/>3. <strong>Bilirkişi İncelemesi:</strong> Taşınmazın durumu incelenir.<br/>4. <strong>Mahkeme Kararı:</strong> Tapu kaydının iptali ve tescili hakkında karar verilir.<br/><br/><strong>Sonuç</strong><br/>Tapu iptali ve tescil davaları, mülkiyet hakkının güvence altına alınmasını sağlar. Dava açmadan önce uzman bir avukata danışmak önemlidir.`
  },
  {
    id: 11,
    title: '"Miras Paylaşımı Nasıl Yapılır? Kim, Ne Kadar Alır?"',
    summary: 'Miras paylaşımının hukuki esasları, mirasçıların hakları ve yasal pay oranları.',
    date: '20 Temmuz 2025',
    content: `<strong>Miras Paylaşımı Nedir?</strong><br/>Miras paylaşımı, bir kişinin ölümü sonrası mal varlığının yasal mirasçıları arasında dağıtılması işlemidir. Türk Medeni Kanunu'na göre miras, kanuni mirasçılar arasında veya vasiyeti doğrultusunda paylaşılır.<br/><br/><strong>Kanuni Mirasçılar Kimlerdir?</strong><br/>1. <em>Birinci Derece:</em> Altsoy (çocuklar, torunlar) ve sağ olan eş.<br/>2. <em>İkinci Derece:</em> Ana ve baba, onların soyundan olanlar.<br/>3. <em>Üçüncü Derece:</em> Büyük anne ve büyük baba ve soyundan olanlar.<br/><br/><strong>Sağ Kalan Eşin Payı</strong><br/>- Altsoy varsa eş mirasın 1/4'üne<br/>- Anne baba varsa 1/2'sine<br/>- Mirasçı yoksa tam mirasa hak kazanır.<br/><br/><strong>Mirasın Reddi</strong><br/>Mirasçı, mirası kabul edebileceği gibi reddedebilir. Miras reddi, yasal süre içinde yapılmalıdır (genellikle 3 ay).<br/><br/><strong>Sonuç</strong><br/>Miras paylaşımı karmaşık süreçler içerebilir. Hukuki destek almak, mirasçı haklarının korunması ve adil paylaşım için önemlidir.`
  },
  {
    id: 12,
    title: '"Kira Sözleşmesi ve Tahliye Davaları"',
    summary: 'Kira sözleşmelerinde haklar, yükümlülükler ve tahliye davalarına dair kapsamlı rehber.',
    date: '17 Temmuz 2025',
    content: `<strong>Kira Sözleşmesi Nedir?</strong><br/>Kira sözleşmesi, kiraya veren ile kiracının, taşınmazın kullanımı ve bedeli konusunda yaptıkları yazılı veya sözlü anlaşmadır.<br/><br/><strong>Tahliye Sebepleri</strong><br/>- Kira bedelinin ödenmemesi<br/>- Sözleşme koşullarının ihlali<br/>- Kiralananın amacı dışında kullanımı<br/>- Kiracının mülke zarar vermesi<br/><br/><strong>Tahliye Davası Süreci</strong><br/>1. Kiraya veren, öncelikle kiracıya ödeme için yazılı ihtar gönderir.<br/>2. İhtar cevapsız kalırsa, icra müdürlüğü aracılığıyla tahliye talebinde bulunulur.<br/>3. Mahkeme, deliller doğrultusunda tahliye kararı verir.<br/><br/><strong>Kiracı Tahliye Davasında Savunma Hakkı</strong><br/>Kiracı, dava sürecinde ödeme yaparak veya sözleşme ihlali iddialarını çürüterek kendini savunabilir.<br/><br/><strong>Sonuç</strong><br/>Kira sözleşmeleri ve tahliye davaları, tarafların hak ve yükümlülüklerini dengeleyen önemli hukuki süreçlerdir.`
  },
  {
    id: 13,
    title: '"Ticari Alacakların Tahsili ve Dava Süreci"',
    summary: 'Ticari alacakların tahsil süreci, icra takibi ve dava aşamaları hakkında kapsamlı bilgi.',
    date: '3 Ağustos 2025',
    content: `<strong>Ticari Alacak Nedir?</strong><br/>Ticari alacak, bir işletmenin mal veya hizmet satışından doğan, karşı taraftan tahsil etmeyi beklediği paradır.<br/><br/><strong>Ticari Alacakların Tahsil Süreci</strong><br/>1. <strong>İhtarname Gönderilmesi:</strong> Borçluya resmi olarak ödeme yapması için ihtarname gönderilir.<br/>2. <strong>İcra Takibi Başlatılması:</strong> Ödeme yapılmazsa alacaklı, icra müdürlüğüne başvurarak icra takibi başlatır.<br/>3. <strong>İtiraz ve Dava Süreci:</strong> Borçlu itiraz ederse, alacaklı hukuk mahkemesinde dava açar.<br/>4. <strong>Haciz ve İcra İşlemleri:</strong> Mahkeme kararı lehine ise borçlunun malvarlığına haciz konulur.<br/><br/><strong>Dikkat Edilmesi Gerekenler</strong><br/>- Ticari alacaklar için yazılı sözleşme ve fatura mutlaka bulundurulmalı.<br/>- Alacak tahsilinde hızlı hareket etmek, tahsil edilebilirliği artırır.<br/><br/><strong>Sonuç</strong><br/>Ticari alacakların tahsili işletmeler için kritik öneme sahiptir. Hukuki danışmanlık alınması, mağduriyetlerin önüne geçer.`
  },
  {
    id: 14,
    title: '"İş Kazası ve Meslek Hastalığı Tazminatları"',
    summary: 'İş kazası ve meslek hastalıklarında işçinin sahip olduğu tazminat hakları ve yasal düzenlemeler.',
    date: '10 Temmuz 2025',
    content: `<strong>İş Kazası ve Meslek Hastalığı Nedir?</strong><br/>İş kazası, işyerinde veya işin yürütümü sırasında ani bir dış etkenin sonucu olarak meydana gelen, işçinin bedensel veya ruhsal bütünlüğünü bozacak olaydır.<br/><br/><strong>İş Kazası Tazminatları</strong><br/>1. <strong>Sosyal Güvenlik Tazminatları:</strong> SGK tarafından sağlık hizmetleri ve gelir bağlanır. Bunlar: geçici iş göremezlik ödeneği, sürekli iş göremezlik geliri, ölüm geliri ve aylığı.<br/>2. <strong>İşveren Sorumluluğundan Doğan Tazminatlar:</strong> İşveren kusuru varsa maddi ve manevi tazminat öder.<br/><br/><strong>Tazminat Talebinde Bulunma Süresi</strong><br/>İş kazasının öğrenildiği tarihten itibaren 5 yıl içinde, işçinin ölümü halinde ise 10 yıl içinde dava açılması gerekir.<br/><br/><strong>Sonuç</strong><br/>İş kazası tazminatlarında hem SGK hakları hem de işveren sorumluluğu kapsamındaki hakların tam kullanılması için hukuki destek alınması önerilir.`
  },
  {
    id: 15,
    title: '"Tüketici Hakları ve Ayıplı Mal İadesi"',
    summary: 'Alıcıların satın aldıkları mal veya hizmetlerde karşılaşabileceği sorunlar ve çözüm yolları.',
    date: '4 Haziran 2025',
    content: `<strong>Tüketici Hakları Nedir?</strong><br/>Tüketiciler, satın aldıkları mal ve hizmetlerde ayıp, eksiklik ve taahhüt edilen özelliklerin yerine getirilmemesi durumunda yasal haklara sahiptir.<br/><br/><strong>Ayıplı Mal İadesi Hakkı</strong><br/>- Tüketici, malı teslim aldıktan itibaren 30 gün içinde ayıbı bildirmelidir.<br/>- Malın ücretsiz tamiri, değiştirilmesi veya bedel iadesi talep edilebilir.<br/><br/><strong>İade ve Değişim Süreci</strong><br/>1. Satıcıya yazılı bildirim<br/>2. Ücretsiz onarım talebi<br/>3. Değişim talebi<br/>4. Para iadesi talebi<br/><br/><strong>Sonuç</strong><br/>Tüketicilerin haklarını bilmesi ve gerektiğinde hukuki yollara başvurması, mağduriyetlerin giderilmesi için önemlidir.`
  },
  {
    id: 16,
    title: '"Vasiyetname Hazırlama ve İptal Süreçleri"',
    summary: 'Sağlıklı vasiyetname nasıl hazırlanır, iptal koşulları ve mirasçılar üzerindeki etkileri.',
    date: '25 Mayıs 2024',
    content: `<strong>Vasiyetname Nedir?</strong><br/>Vasiyetname, bir kişinin ölümünden sonra malvarlığının nasıl dağıtılacağını yazılı olarak belirttiği hukuki bir belgedir.<br/><br/><strong>Vasiyetname Türleri</strong><br/>- El yazısı vasiyetname<br/>- Noter vasiyetnamesi<br/>- Şahitli vasiyetname<br/><br/><strong>Vasiyetnamenin İptal Sebepleri</strong><br/>- Vasiyetnamenin usulüne uygun hazırlanmadığı durumlar<br/>- Vasiyet edenin iradesini serbestçe kullanamaması<br/>- Yeni bir vasiyetname hazırlanması<br/><br/><strong>Mirasçılar Üzerindeki Etkisi</strong><br/>Vasiyetname, yasal miras paylarına aykırı hükümler içerebilir ancak saklı paylar korunur. Saklı pay sahipleri haklarını dava yoluyla koruyabilir.<br/><br/><strong>Sonuç</strong><br/>Vasiyetnamenin hukuki geçerliliği için doğru şekilde hazırlanması önemlidir. Bu konuda uzman bir avukata danışmak faydalıdır.`
  },
  {
    id: 17,
    title: '"İşverenin ve İşçinin Hak ve Yükümlülükleri"',
    summary: 'Türk İş Kanunu çerçevesinde işveren ve işçinin hakları, sorumlulukları ve ihlal durumlarında başvurulacak hukuki yollar.',
    date: '7 Mayıs 2024',
    content: `<strong>İşverenin Başlıca Yükümlülükleri</strong><br/>- <strong>Ücret Ödeme Yükümlülüğü:</strong> İşçi ücretini zamanında ve tam olarak ödemek zorundadır.<br/>- <strong>İş Güvenliği ve Sağlığı:</strong> İşyerinde iş sağlığı ve güvenliği önlemlerini almak zorundadır.<br/>- <strong>Sosyal Hakları Sağlama:</strong> İşçiyi sosyal sigorta ve emeklilik haklarından yararlandırmak için gerekli işlemleri yapmak.<br/><br/><strong>İşçinin Hak ve Yükümlülükleri</strong><br/>- <strong>Ücret Alma Hakkı:</strong> Emek karşılığı ücret alma hakkına sahiptir.<br/>- <strong>İş Sağlığı ve Güvenliği:</strong> İş sağlığı ve güvenliği kurallarına uymak zorundadır.<br/>- <strong>Sadakat Yükümlülüğü:</strong> İşverenin menfaatlerine zarar verecek davranışlardan kaçınmak.<br/><br/><strong>İhlal Durumunda Hukuki Yollar</strong><br/>- İş Mahkemesine dava açma<br/>- Tazminat talebi<br/>- İşe iade davası<br/>- Arabuluculuk<br/><br/><strong>Sonuç</strong><br/>İşveren ve işçinin hak ve yükümlülüklerini iyi bilmesi, çalışma ortamında sorunların önüne geçilmesi için çok önemlidir.`
  },
  {
    id: 18,
    title: '"Kişisel Verilerin Korunması Kanunu (KVKK) ve Hukuki Yükümlülükler"',
    summary: "KVKK'nın temel hükümleri, veri sorumlularının yükümlülükleri ve cezai yaptırımlar hakkında bilgi.",
    date: '1 Mart 2024',
    content: `<strong>KVKK Nedir?</strong><br/>6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK), kişisel verilerin işlenmesi, saklanması, paylaşılması ve korunmasına ilişkin usul ve esasları düzenler.<br/><br/><strong>Veri Sorumlusunun Yükümlülükleri</strong><br/>- <strong>Aydınlatma Yükümlülüğü:</strong> Veri sahiplerine kişisel verilerinin kim tarafından, hangi amaçla işlendiği hakkında açık bilgi verilmelidir.<br/>- <strong>Veri Güvenliği:</strong> Kişisel verilerin yetkisiz erişime karşı korunması için gerekli teknik ve idari tedbirler alınmalıdır.<br/>- <strong>Veri Sahibinin Hakları:</strong> Veri sahibi, kişisel verilerine erişme, yanlış verilerin düzeltilmesini ve silinmesini isteme haklarına sahiptir.<br/><br/><strong>Cezai ve Hukuki Sorumluluklar</strong><br/>- <strong>İdari Para Cezaları:</strong> KVKK ihlallerinde veri sorumlularına 50.000 TL'den başlayan para cezaları uygulanabilir.<br/>- <strong>Tazminat Sorumluluğu:</strong> Veri sahipleri, uğradıkları zararlar için tazminat talep edebilir.<br/><br/><strong>Sonuç</strong><br/>KVKK'ya uyum, hem bireysel hakların korunması hem de işletmelerin hukuki risklerden kaçınması açısından kritik öneme sahiptir.`
  }
]
