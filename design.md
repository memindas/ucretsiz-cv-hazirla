# Ücretsiz CV Hazırla — Profesyonelleşme Tasarımı

Bu belge `ucretsizCVhazirla/` aracını mevcut haliyle değerlendirir ve onu daha profesyonel,
SEO'lu, tamamen ücretsiz ve **sunucuyu şişirmeyen** bir ürüne dönüştürmek için uygulama
planını tanımlar.

> **Durum: Faz 1-2 uygulı, Faz 3 (§5) kaldırıldı.** §5'teki sunucu tarafı paylaşım özelliği
> önce bir HTML anlık görüntüsü olarak uygulanıp üretimde uçtan uca doğrulandı, ardından
> kullanıcı isteğiyle **tamamen kaldırıldı** (`api/cv-hazirla/` silindi, `index.html`/`app.js`/
> `style.css`'teki ilgili UI ve `schema.sql`'deki `cv_hazirla_documents` tanımı geri alındı).
> Araç artık yeniden tamamen istemci taraflıdır (Faz 1 durumundaki gibi). §5 aşağıda yalnızca
> gelecekte tekrar gerekirse referans olsun diye tarihsel kayıt olarak duruyor — **kod tabanında
> karşılığı yok.**

## 1. Mevcut Durum

Araç bugün tamamen istemci taraflıdır:

- `index.html` + `app.js` + `style.css` — tek sayfa, localStorage'a yazan bir form ve
  `window.print()` ile "PDF indirme" (aslında tarayıcının yazdırma diyaloğu).
- Sunucu tarafında **hiçbir şey yok**: veri saklanmıyor, dosya üretilmiyor, API çağrısı yok.
- Dağıtım `.cpanel.yml` üzerinden düz dosya kopyalama (`index.html`, `app.js`, `style.css`)
  ile `$HOME/public_html/ucretsizCVhazirla` altına yapılıyor. Aynı cPanel hesabında ana
  WordPress sitesi ve `docentlikpuanhesaplama` PHP/MySQL uygulaması da çalışıyor
  (bkz. `api/bootstrap.php`, `api/schema.sql`) — yani bu paylaşımlı barındırma, disk/işlem
  kotası zaten başka uygulamalarla paylaşılıyor.
- SEO: yalnızca `<title>` ve tek bir `<meta name="description">` var. Open Graph, yapılandırılmış
  veri (schema.org), sitemap, robots.txt, tarayıcıya yönelik anlatım metni (crawlable kopya) yok.
  Sayfa direkt editör arayüzüne açılıyor; arama motorunun okuyacağı "ücretsiz CV oluşturucu"
  anlatımı bulunmuyor.
- Ürün: 5 tema, tekil (deneyim/eğitim) dinamik liste, beceri/dil serbest metin alanları.
  Fotoğraf, projeler, sertifikalar, referanslar, özel bölüm ekleme, bölüm sıralama/gizleme,
  örnek veriyle doldurma, JSON içe/dışa aktarma yok.

**Sonuç:** "Sisteme yükleyip bir gün sonra silme" isteği bugünkü mimaride anlamsız, çünkü
sunucuya hiçbir şey yüklenmiyor. Bu, yeni — ama bilinçli olarak **opsiyonel ve minimal** —
bir sunucu bileşeni gerektiriyor.

## 2. Tasarım İlkeleri

1. **Varsayılan yol sıfır sunucu yükü üretmeli.** Anında PDF indirme (tarayıcı üzerinden)
   varsayılan ve ücretsiz kalmaya devam eder; sunucuya hiçbir veri gitmez.
2. **Sunucu depolama tamamen opsiyonel bir özelliktir** ("Paylaşılabilir bağlantı oluştur").
   Kullanıcı bunu açıkça istediğinde devreye girer.
3. **Her sunucuya yazılan belge en fazla 24 saat yaşar**, hem gizlilik hem disk şişmesini
   önlemek için. Süre dolunca hem dosya hem veritabanı kaydı silinir.
4. **Mevcut yığınla tutarlı kal:** PHP + MySQL (cPanel'de zaten çalışan `api/` deseni),
   yeni bir Node servisi, kuyruk, headless tarayıcı veya arka plan worker'ı **yok**.
5. **Kişisel veriyi asgaride tut:** CV içeriği (ad, iletişim bilgisi vb.) sunucuda kalıcı
   loglanmaz; yalnızca üretilmiş PDF dosyası + bir jeton + zaman damgası saklanır.
6. **SEO, performansı bozmadan** eklenir: framework yok, ağır kütüphane yok, statik/crawl
   edilebilir içerik önce gelir, uygulama arkasında kalır.

## 3. Ürün / Editör İyileştirmeleri (İstemci Tarafı, Sunucu Gerektirmez)

Bunların hepsi mevcut mimaride (localStorage + render) yapılabilir, yeni sunucu maliyeti yok.

- **Yeni bölümler:** Projeler, Sertifikalar/Kurslar, Referanslar, Sosyal medya/portföy
  bağlantıları, isteğe bağlı fotoğraf (yalnızca istemci tarafında `<canvas>` ile küçültülüp
  base64 olarak CV verisine gömülür; sunucuya hiç gitmez).
- **Bölüm yönetimi:** bölümleri göster/gizle, sürükle-bırak ile sırala, özel başlıklı serbest
  bölüm ekleme (ör. "Yayınlar", "Ödüller").
- **Kolaylıklar:** "Örnek verilerle doldur" butonu (boş CV'nin nasıl göründüğünü göstermek ve
  SEO ekran görüntüleri için), form doğrulama ipuçları (e-posta/telefon formatı), karakter
  sayacı olan özet alanı, JSON olarak dışa/içe aktar (kullanıcı kendi yedeğini indirip
  daha sonra geri yükleyebilir — bu da "veri sende kalır" mesajıyla SEO/güven için iyi).
- **Baskı kalitesi:** çok sayfalı taşmaların sayfa kırılımını düzgün yönetmesi
  (`break-inside: avoid` kuralları), tema önizleme küçük resimleri, vurgu rengi seçici.
- **Erişilebilirlik/mobil:** editör panelinin mobilde alt sekme olarak açılması, form
  etiketlerinin `for`/`id` ile eşlenmesi, klavyeyle gezinme.
- **Kapsam dışı (bilinçli):** hesap/giriş sistemi, şablon pazarı, yapay zekâ ile metin üretimi.
  Bunlar bu aracın "ücretsiz ve şişkin olmayan" konumlanmasına aykırı.

## 4. SEO Tasarımı

Mevcut sayfa doğrudan uygulamaya açıldığı için arama motoruna gösterecek anlamlı metni yok.

- **Meta/Sosyal etiketler:** `og:title`, `og:description`, `og:image` (şablonların önizleme
  görseli), `twitter:card=summary_large_image`, `canonical` (`https://lokumlabs.com.tr/ucretsizCVhazirla/`).
- **Yapılandırılmış veri (JSON-LD):** `SoftwareApplication` (ücretsiz, `price: 0`) ve
  isteğe bağlı `FAQPage` (ör. "CV'm sunucunuzda saklanıyor mu?", "Gerçekten ücretsiz mi?").
- **Crawl edilebilir tanıtım içeriği:** editörün üstüne/altına statik, semantik bir giriş
  bloğu (`<h1>Ücretsiz CV Oluşturucu</h1>`, kısa açıklama, 5 temanın metinle tanıtımı,
  SSS bölümü). Bu içerik `noscript` değil, gerçek DOM'da; JS ile gizlenmiyor.
- **`sitemap.xml` ve `robots.txt`:** kök alan adına (`lokumlabs.com.tr`) eklenip
  `docentlikpuanhesaplama` ve `ucretsizCVhazirla` yollarını içermeli.
- **Performans:** framework eklenmeyecek (vanilla JS kalır), Google Fonts için
  `rel="preconnect"`, görsellerde `width`/`height` + `alt`, kritik olmayan CSS'in
  ertelenmesi. Sunucu tarafı özellik eklense bile ana sayfa yükü artmamalı.
- **İç bağlantılama:** ana `docentlikpuanhesaplama` ve `landing.html`'den bu araca link
  verilmesi (zaten aynı marka, LokumLabs), footer'da karşılıklı bağlantı.
- **Gizlilik SEO'su:** "24 saat sonra otomatik silinir" mesajı hem güven hem de
  "kvkk uyumlu ücretsiz cv oluşturucu" gibi aramalar için doğal bir içerik fırsatı —
  ayrı bir gizlilik/SSS bloğunda vurgulanmalı.

## 5. Sunucu Tarafı Belge Üretimi ve 24 Saatlik Otomatik Silme — [KALDIRILDI, tarihsel kayıt]

Bu bölüm **artık uygulanmıyor**; kullanıcı isteğiyle geri alındı. Aşağıdaki metin, ileride
benzer bir özellik tekrar istenirse başlangıç noktası olsun diye korunuyor.

Bu, "bir gün sonra silme" isteğini karşılayan **yeni ve tek** sunucu bileşenidir; **opsiyonel**
bir "Bağlantı ile paylaş" özelliği olarak tasarlanır (varsayılan indirme yolu değildir).

### 5.1 Neden opsiyonel ve neden PHP

Varsayılan "PDF indir" (`window.print()`) zaten çalışıyor ve sıfır sunucu maliyeti. Sunucu
tarafı üretim yalnızca kullanıcı paylaşılabilir bir bağlantı istediğinde tetiklenmeli — böylece
normal kullanım sunucuyu hiç meşgul etmez. Üretim için headless tarayıcı/Node yerine **saf PHP
PDF kütüphanesi** (ör. Dompdf) kullanılmalı: paylaşımlı cPanel hosting'de ekstra süreç, bellek
veya Chromium kurulumu gerektirmez; mevcut `api/` yığınıyla (PHP + MySQL) tutarlıdır.

### 5.2 Veri modeli — yeni tablo

`api/schema.sql`'deki TTL desenleriyle (`rate_limits.expires_at`, `action_tokens.expires_at`)
tutarlı yeni bir tablo:

```sql
CREATE TABLE IF NOT EXISTS cv_hazirla_documents (
  token CHAR(32) NOT NULL,          -- random_bytes(16) hex, tahmin edilemez
  ip_hash CHAR(64) NOT NULL,        -- sha256(ip + pepper), ham IP saklanmaz
  file_path VARCHAR(255) NOT NULL,  -- public_html DIŞINDA özel depolama, ör. ../cv-hazirla-files/<token>.pdf
  size_bytes INT UNSIGNED NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  expires_at DATETIME NOT NULL,     -- created_at + 24 saat
  download_count SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (token),
  KEY cv_hazirla_expiry_idx (expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

Ham CV JSON'u (ad, e-posta, telefon vb.) **hiçbir yerde kalıcı saklanmaz** — yalnızca PDF'e
render edilip anında bellekten atılır. Böylece kişisel veri ayak izi minimumda kalır.

### 5.3 Uç noktalar (`api/cv-hazirla/`)

- `POST generate.php` — Girdi: form JSON + tema adı. Sunucu tarafında uzunluk/HTML
  temizliği yapar (Dompdf'e enjeksiyonu ve dış görsel/SSRF riskini önlemek için yalnızca
  `data:` URI fotoğrafına izin verir, dış URL'lere izin vermez), PDF'i render eder, özel
  dizine yazar, jeton üretir, `cv_hazirla_documents` satırını ekler. Çıktı:
  `{ token, expires_at, download_url }`.
- `GET download.php?token=...` — Süresi geçmemişse dosyayı `Content-Disposition: attachment`
  ile akıtır, `download_count`'u artırır. Süresi geçmiş veya bulunamayan jeton için
  410 Gone + kullanıcı dostu Türkçe mesaj ("Bu bağlantının süresi doldu, CV'nizi tekrar
  oluşturun."). Listeleme/arama uç noktası **yok** — jeton olmadan hiçbir belgeye erişilemez.

### 5.4 Şişmeyi önleyen sınırlar

- **TTL temizliği çift katmanlı:** (a) her `generate.php` çağrısının başında
  `DELETE FROM cv_hazirla_documents WHERE expires_at < NOW()` + ilişkili dosyaları silme
  (cron çalışmasa bile birikmeyi engeller — `bootstrap.php`'deki mevcut desenle aynı ruh);
  (b) cPanel **Cron Job** ile her 15–30 dakikada bir `scripts/cleanup-cv-hazirla.php`
  çalıştırılır, aynı temizliği bağımsız yapar.
- **Boyut sınırı:** üretilen PDF örn. 3 MB'ı geçerse reddedilir (fotoğraf gömme dahil
  makul bir CV için yeterli).
- **IP başına aktif belge sınırı:** `ip_hash` başına aynı anda en fazla 5 aktif belge;
  aşılırsa en eski otomatik silinir veya istek 429 ile reddedilir. Mevcut `rate_limits`
  tablosu ve deseni (`bootstrap.php`) burada da kullanılmalı — `generate.php` için
  dakika/saat bazlı istek sınırı.
- **Disk kotası koruması:** yazmadan önce `disk_free_space()` kontrolü; eşik altındaysa
  özellik geçici olarak "şu an kullanılamıyor" mesajıyla kapanır (uygulamanın geri kalanı
  etkilenmez).
- **Loglama disiplini:** `audit_log`'a yalnızca olay adı + `ip_hash` + `token` yazılır,
  CV içeriği asla loglanmaz.
- **Arka plan süreci yok:** her şey tek bir PHP isteği içinde senkron çalışır; kuyruk,
  worker veya zamanlanmış Node servisi eklenmez.

### 5.5 Dağıtım/yapılandırma değişiklikleri

- `api/config.example.php` içine `cv_hazirla` bölümü: `storage_dir` (public_html dışı),
  `ttl_hours: 24`, `max_file_bytes`, `max_active_docs_per_ip`.
- `.cpanel.yml`'e yeni klasörlerin (`api/cv-hazirla`, özel depolama dizini `public_html`
  dışında) oluşturulma/kopyalanma adımları.
- README'ye cPanel Cron Job kurulum adımı (komut + sıklık) eklenmeli.

## 6. Ücretsiz Kalma ve Kötüye Kullanım Önleme

- Hiçbir özellik ücret duvarı arkasında değil; hesap açmak zorunlu değil.
- Kötüye kullanım (aşırı istek, disk doldurma denemesi) sınırlanır ama **kullanıcıdan
  ücret alınarak değil**, oran sınırlama ve boyut/TTL kurallarıyla engellenir (bkz. §5.4).
- Reklam/izleyici SDK'sı, üçüncü taraf analitik eklenmez — sayfa hafif ve hızlı kalır,
  bu da hem SEO hem "gerçekten ücretsiz ve şişkin olmayan" konumlanmasını güçlendirir.

## 7. Aşamalı Uygulama Planı

1. **Faz 1 — Editör/ürün iyileştirmeleri** (yalnızca istemci, sunucu değişikliği yok):
   §3'teki yeni bölümler, sürükle-bırak, örnek veri, JSON içe/dışa aktarma.
2. **Faz 2 — SEO temelleri** (yalnızca istemci/statik): meta/OG/JSON-LD, crawl edilebilir
   tanıtım metni, `sitemap.xml`, `robots.txt`, iç bağlantılar.
3. **Faz 3 — Opsiyonel sunucu tarafı paylaşım özelliği**: `api/cv-hazirla/` uç noktaları,
   `cv_hazirla_documents` tablosu, cron temizliği, oran sınırlama, config/deploy güncellemeleri.
4. **Faz 4 — Doğrulama:** yeni testler (`tests/`), erişilebilirlik ve performans kontrolü,
   `npm run check` yeşil, canlıya alma sonrası `qa/` altında görsel/SSS doğrulama notu.

Fazlar bağımsızdır; Faz 3 hiç yapılmasa bile Faz 1-2 tek başına aracı belirgin şekilde
iyileştirir ve sunucuya hiçbir yük bindirmez.

## 8. Kapsam Dışı (Bilinçli Olarak Yapılmayacaklar)

- Kullanıcı hesabı/girişi, e-posta doğrulama bu araç için gerekmez (`docentlikpuanhesaplama`
  zaten ayrı bir kimlik doğrulamalı CV sistemine sahip — bkz. `cv_documents` tablosu; bu
  araç bilinçli olarak anonim ve tek seferlik kalır).
- Headless tarayıcı/Node PDF servisi, arka plan kuyruğu/worker, üçüncü taraf depolama (S3 vb.).
- Şablon pazarı, yapay zekâ destekli metin üretimi, çok dilli arayüz, premium/ücretli katman.
- Kalıcı CV içeriği saklama — her sunucu belgesi en fazla 24 saat yaşar.

## 9. Başarı Kriterleri

- Varsayılan (istemci taraflı) PDF indirme akışı hiçbir sunucu isteği üretmez.
- Paylaşılabilir bağlantı özelliği: 24 saat sonra hem dosya hem veritabanı kaydı fiilen
  yok olur (cron veya lazy-cleanup ile doğrulanabilir).
- `npm run check` (sözdizimi + testler) yeşil kalır.
- Lighthouse SEO skoru anlamlı şekilde yükselir (yapılandırılmış veri, meta etiketler,
  crawl edilebilir içerik sayesinde); performans skoru gerilemez.
- Disk kullanımı zamanla sabit kalır (birikim yok) — cron çalışmasa bile lazy-cleanup
  sayesinde büyüme sınırlı kalır.
