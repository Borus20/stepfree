import type { Texts } from './en.ts';

export const tr: Texts = {
  title: 'Erişilebilirlik kontrolü: {site}',
  date: 'Tarih',
  pages: 'Kontrol edilen sayfa',
  weights: {
    stop: 'Burada biri devam edemiyor',
    hard: 'Kullanması zor',
    advice: 'Zorunlu değil ama yardımcı olur',
  },
  clean: 'Program düzeltilecek bir şey bulmadı.',
  limits:
    'Bir program sorunların yalnızca bir bölümünü bulur. Metinlerin anlamlı olup olmadığına, sıranın mantıklı olup olmadığına ve sayfanın ekran okuyucuda nasıl duyulduğuna bir insan karar vermelidir. Bu rapor bir sertifika değildir.',
  way: 'Tab tuşunun yolu',
  wayText: 'Faresi olmayan biri sayfada böyle ilerler. Her sayı, Tab tuşuna bir basıştır.',
  wayStops: 'Durak: {count}.',
  wayCut: 'Program {count} duraktan sonra saymayı bıraktı, sayfanın kalanı gezilmedi.',
  wayNone: 'Tab tuşu bu sayfada hiçbir yerde durmuyor.',
  wayPicture: 'Üzerine Tab tuşunun durakları çizilmiş sayfa görüntüsü',
  place: 'Nerede',
  code: 'Kod',
  change: 'Ne değişmeli',
  more: 'Aynı hatanın olduğu diğer yerler: {count}',
  rule: 'WCAG {number}, düzey {level}',
  now: 'Şimdi',
  better: 'Yeterli',
  picture: 'Sayfadaki yer, çerçeve içinde',
  failed: 'Açılamayan sayfalar',
  rules: {
    trap: {
      what: 'Klavye burada takılıyor: Tab tuşu aynı yerde dönüp duruyor. Artık ulaşılamayan yer sayısı: {missed}.',
      fix: 'Tab son öğeden, Shift+Tab ilk öğeden çıkabilmeli. Odağı yalnızca açık bir pencere tutabilir, o zaman da Escape tuşu onu kapatmalı.',
    },
    mouseOnly: {
      what: 'Bu yalnızca fareye tepki veriyor. Klavye, anahtar düğmesi ya da ekran okuyucu kullanan biri buna basamaz.',
      fix: 'Bir button öğesi, başka bir sayfa açıyorsa bağlantı kullanın. Tıklanan bir div için tabindex, role ve Enter ile Boşluk tuşlarının ayrıca işlenmesi gerekir.',
    },
    'mouseOnly.skipped': {
      what: 'Tab tuşu bunu atlıyor, bu yüzden fare olmadan kullanılamıyor.',
      fix: 'Odağı hemen geri alan, örneğin onfocus="blur()" gibi, ya da başka yere taşıyan bir betik arayın.',
    },
    'nameless.button': {
      what: 'Ekran okuyucu burada yalnızca “düğme” diyor, ne işe yaradığını söylemiyor.',
      fix: 'Düğmeye metin koyun. Yalnızca simge gösteriyorsa, işlemi anlatan bir aria-label ekleyin, örneğin “Kapat”.',
    },
    'nameless.link': {
      what: 'Ekran okuyucu burada yalnızca “bağlantı” diyor, nereye gittiğini söylemiyor.',
      fix: 'Bağlantıya metin koyun. İçinde yalnızca resim varsa, hedefi resmin alt metninde belirtin.',
    },
    field: {
      what: 'Bu alanın etiketi yok. Sayfayı göremeyen kişi ne yazacağını öğrenemiyor.',
      fix: 'Alana bir etiket bağlayın: alanın id değeriyle <label for="…"> kullanın ya da alanı label içine koyun.',
    },
    placeholder: {
      what: 'Buraya ne yazılacağını yalnızca “{text}” ipucu söylüyor, o da ilk harfle kayboluyor.',
      fix: 'Hep görünen bir etiket ekleyin. İpucu örnek olarak kalabilir.',
    },
    focusUnseen: {
      what: 'Odak geldiğinde burada hiçbir şey değişmiyor, klavye kullanan kişi yerini kaybediyor.',
      fix: ':focus-visible için belirgin bir çerçeve verin, örneğin outline: 3px solid. Stillerde outline: none arayın.',
    },
    focusCovered: {
      what: 'Odak geldiğinde öğe tamamen başka bir öğenin arkasında kalıyor: {cover}.',
      fix: 'Sabit çubuklar için scroll-padding ile yer bırakın ya da odağı üstteki katmana taşıyın.',
    },
    focusHidden: {
      what: 'Odak, görünmeyen bir şeye gidiyor.',
      fix: 'Kapalı menü ve pencereleri display: none, hidden ya da inert ile sıradan çıkarın. İçeriğe atlama bağlantısı odak gelince görünmelidir.',
    },
    image: {
      what: 'Bu resmin alternatif metni yok. Ekran okuyucu onu atlar ya da dosya adını okur.',
      fix: 'alt ekleyin ve resmin ne anlattığını yazın. Yalnızca süsse alt="" yazın.',
    },
    'image.file': {
      what: 'Alternatif metin yalnızca bir dosya adı: “{alt}”.',
      fix: 'Resmin ne gösterdiğini ve neden orada olduğunu yazın.',
    },
    frame: {
      what: 'Bu gömülü sayfanın başlığı yok, ekran okuyucu içinde ne olduğunu söyleyemiyor.',
      fix: 'iframe öğesine title ekleyin, örneğin “Adresimizi gösteren harita”.',
    },
    reference: {
      what: '{attribute}, “{id}” değerini gösteriyor ama sayfada bu id yok.',
      fix: 'id değerini düzeltin ya da özniteliği kaldırın.',
    },
    contrast: {
      what: 'Metin arka plandan zor ayırt ediliyor: karşıtlık {ratio}:1, en az {wanted}:1 olmalı.',
      fix: 'Metni koyulaştırın ya da açın, veya arka planı değiştirin.',
    },
    'contrast.picture': {
      what: 'Metin yer yer arkasındaki resimde ya da renk geçişinde kayboluyor: karşıtlık {ratio}:1, en az {wanted}:1 olmalı.',
      fix: 'Resimle metin arasına düz ya da yarı saydam bir katman koyun.',
    },
    narrow: {
      what: 'Bu, dar ekrana sığmıyor: sayfaya {width} piksel gerekiyor, 320 var. Bilgisayarda %400 yakınlaştırmada da aynısı oluyor.',
      fix: 'Sabit genişlikler yerine max-width kullanın ve sütunların alta geçmesine izin verin. Yalnızca tablo, harita gibi içerikler kendi kaydırılan kutusunda daha geniş olabilir.',
    },
    spacing: {
      what: 'Okuyan kişi harf ve satır aralığını artırırsa bu metnin bir bölümü kesiliyor.',
      fix: 'Sabit yükseklik yerine min-height kullanın ve sığmayanı gizlemeyin.',
    },
    zoom: {
      what: 'Sayfa iki parmakla büyütmeyi yasaklıyor.',
      fix: 'viewport etiketinden user-scalable=no ve maximum-scale değerlerini kaldırın.',
    },
    target: {
      what: 'Buraya isabet etmek zor: {width} × {height} piksel, hemen yanında başka bir öğe var.',
      fix: 'padding ile en az 24 × 24 piksele çıkarın ya da çevresinde daha çok boşluk bırakın.',
    },
    motion: {
      what: 'Ziyaretçi sistemden daha az hareket istemiş olsa da bu hareket etmeyi sürdürüyor. Dikkat dağıtıyor, bazı kişilerin başını döndürüyor.',
      fix: 'Animasyonu @media (prefers-reduced-motion: reduce) içinde durdurun ya da bir duraklatma düğmesi koyun.',
    },
    sound: {
      what: 'Ses kendiliğinden başlıyor ve ekran okuyucuyu bastırıyor.',
      fix: 'autoplay özniteliğini kaldırın ya da sessiz başlatın.',
    },
    language: {
      what: 'Sayfa hangi dilde olduğunu belirtmiyor, ekran okuyucu onu yanlış telaffuzla okuyabilir.',
      fix: 'Dili html etiketinde belirtin, örneğin lang="tr".',
    },
    'language.wrong': {
      what: 'Sayfa dilini “{lang}” olarak veriyor ama metin başka bir yazıyla yazılmış.',
      fix: 'html etiketindeki lang değerini metnin diliyle birlikte değiştirin.',
    },
    title: {
      what: 'Sayfanın başlığı yok. Ekran okuyucunun ilk söylediği şey ve sekmenin adı budur.',
      fix: 'title ekleyin: önce sayfa, sonra site.',
    },
    'headings.none': {
      what: 'Ana başlık yok. Ekran okuyucu kullanan pek çok kişi başlıktan başlığa atlayarak yolunu bulur.',
      fix: 'Sayfanın adını h1 olarak işaretleyin.',
    },
    'headings.jump': {
      what: 'Başlıklar {from}. düzeyden {to}. düzeye atlıyor, sanki arada bir şey eksik.',
      fix: 'Düzeyi sayfanın yapısına göre seçin, boyutu CSS ile verin.',
    },
    main: {
      what: 'Sayfanın ana bölümü işaretlenmemiş, ekran okuyucu doğrudan oraya geçemiyor.',
      fix: 'İçeriği bir main öğesine koyun.',
    },
  },
};
