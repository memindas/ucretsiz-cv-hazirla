# Ücretsiz CV Hazırla

Kayıt gerektirmeyen, tamamen ücretsiz bir CV / özgeçmiş oluşturucu. 5 tema, canlı önizleme,
tek tıkla PDF indirme. Tasarım kararları ve gerekçeleri için [design.md](design.md) dosyasına bakın.

**Canlı:** https://lokumlabs.com.tr/ucretsizCVhazirla/

## Öne çıkanlar

- 5 tema: Modern, Klasik, Minimal, Kreatif, Akademik
- Projeler, sertifikalar, referanslar, özel bölümler; bölümleri göster/gizle ve sırala
- Fotoğraf yükleme (yalnızca tarayıcıda küçültülüp gömülür)
- JSON olarak yedek indir/yükle, örnek verilerle doldur
- Verileriniz yalnızca kendi tarayıcınızda (localStorage) saklanır — hiçbir şey sunucuya gönderilmez
- Framework yok, harici çalışma zamanı bağımlılığı yok; düz HTML/CSS/JS

## Geliştirme

Bağımlılık ve build adımı yoktur. Herhangi bir statik dosya sunucusuyla açabilirsiniz, örneğin:

```powershell
npx serve .
```

veya doğrudan `index.html` dosyasını bir tarayıcıda açabilirsiniz (bazı tarayıcı güvenlik
politikaları `file://` üzerinden `fetch`/`localStorage` davranışını kısıtlayabileceğinden,
küçük bir statik sunucu önerilir).

## Dağıtım

`main` dalına yapılan her push, GitHub Actions üzerinden `https://lokumlabs.com.tr/ucretsizCVhazirla/`
adresine FTPS ile otomatik olarak dağıtılır (bkz. `.github/workflows/deploy.yml`).
