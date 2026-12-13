# Okuldaş Prototipi

Okul geri bildirim uygulamasının tarayıcı prototipi. Aydınlık/karanlık tema, öğrenci ve okul ekibi akışları ve Gemini destekli sohbet asistanı içerir.

## Hızlı başlangıç

1. Zip'i bir klasöre çıkarın.
2. `baslat.cmd` dosyasına çift tıklayın.
3. Tarayıcıda açılan **http://localhost:8787** adresini kullanın.

`baslat.cmd` küçük bir yerel sunucu başlatır ve tarayıcıyı açar. Açılan siyah konsol penceresi açık kaldığı sürece yapay zekâ çalışır.

- **Yapay zekâ ile:** `http://localhost:8787`
- **Yapay zekâsız (demo yanıtlar):** `prototype/index.html` dosyasını doğrudan açabilirsiniz.

## Gereksinimler

- Node.js 18 veya üzeri (yalnızca yapay zekâ için). Kurulu değilse https://nodejs.org adresinden kurun.
- İnternet bağlantısı (Gemini yanıtları için).

## Yapay zekâ ayarı

## Yapay zekâ ayarı (Kendi API anahtarını ekleme)

Bu projede güvenlik nedeniyle hazır API anahtarı bulunmaz. Yapay zekâ sohbet asistanını çalıştırmak için kendi ücretsiz Gemini API anahtarını tanımlaman gerekir:

1. [Google AI Studio](https://aistudio.google.com/) adresine gir ve **Get API key** bölümünden yeni bir anahtar oluştur.
2. Proje klasöründeki `.env.example` dosyasının adını `.env` olarak değiştir (veya kopyasını `.env` adıyla oluştur).
3. `.env` dosyasını bir metin düzenleyiciyle aç ve içine kendi anahtarını şu şekilde yaz:

```env
GEMINI_API_KEY=BURAYA_KENDI_API_ANAHTARINI_YAZ
GEMINI_MODEL=gemini-2.5-flash
Anahtar `.env` dosyasında tanımlıdır:

```
GEMINI_API_KEY=...
GEMINI_MODEL=gemini-3.5-flash-lite
```

Farklı bir anahtar kullanmak için `.env` dosyasını düzenleyin. Anahtar yalnızca sunucuda kullanılır, tarayıcıya gönderilmez.

**Güvenlik:** `.env` dosyası API anahtarınızı içerir. Bu zip'i veya `.env` dosyasını başkalarıyla paylaşmayın. Paylaşmanız gerekirse önce anahtarı AI Studio'dan yenileyin ve `.env` içine yeni anahtarı yazın.

## Demo giriş kodları

| Rol | Davet kodu |
| --- | --- |
| Öğrenci | `GELECEK-OGRENCI` |
| Okul ekibi | `GELECEK-EKIP` |

## Dosyalar

- `server.js` — statik sunucu + `/api/chat` Gemini köprüsü
- `prototype/index.html` — tüm uygulama (HTML/CSS/JS)
- `prototype/okuldas-logo-user.png` — aydınlık tema logosu
- `prototype/okuldas-logo-dark.png` — karanlık tema logosu
- `prototype/README.md` — özellikler ve prototip sınırları
- `.env.example` — anahtar şablonu
- `baslat.cmd` — Windows başlatıcı
