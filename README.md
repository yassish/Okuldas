# Okuldaş Prototipi

Okul geri bildirim uygulamasının tarayıcı prototipi. Aydınlık/karanlık tema, öğrenci ve okul ekibi akışları ve Gemini destekli sohbet asistanı içerir.

## Hızlı başlangıç

1. Depoyu bilgisayarına indir/klonla veya zip'i bir klasöre çıkar.
2. `baslat.cmd` dosyasına çift tıkla (veya `node server.js` çalıştır).
3. Tarayıcıda açılan **http://localhost:8787** adresini kullan.

`baslat.cmd` küçük bir yerel sunucu başlatır ve tarayıcıyı açar. Açılan siyah konsol penceresi açık kaldığı sürece yapay zekâ çalışır.

- **Yapay zekâ ile:** `http://localhost:8787`
- **Yapay zekâsız (demo yanıtlar):** `prototype/index.html` dosyasını doğrudan açabilirsin.

## Gereksinimler

- Node.js 18 veya üzeri (yalnızca yapay zekâ için). Kurulu değilse https://nodejs.org adresinden kur.
- İnternet bağlantısı (Gemini yanıtları için).

## Demo giriş kodları

| Rol | Davet kodu |
| --- | --- |
| Öğrenci | `GELECEK-OGRENCI` |
| Okul ekibi | `GELECEK-EKIP` |

## Dosyalar
  server.js — statik sunucu + /api/chat Gemini köprüsü
  
  prototype/index.html — tüm uygulama (HTML/CSS/JS)
  
  prototype/okuldas-logo-user.png — aydınlık tema logosu
  
  prototype/okuldas-logo-dark.png — karanlık tema logosu
  
  prototype/okuldas-logo.svg — vektörel logo
  
  prototype/README.md — özellikler ve prototip sınırları
  
  .env.example — anahtar şablonu
  
  baslat.cmd — Windows başlatıcı
  
## Yapay zekâ ayarı (Kendi API anahtarını ekleme)

Bu projede güvenlik nedeniyle hazır API anahtarı bulunmaz. Yapay zekâ sohbet asistanını çalıştırmak için kendi ücretsiz Gemini API anahtarını tanımlaman gerekir:

1. [Google AI Studio](https://aistudio.google.com/) adresine gir ve **Get API key** bölümünden yeni bir anahtar oluştur.
2. Proje klasöründeki `.env.example` dosyasının adını `.env` olarak değiştir (veya kopyasını `.env` adıyla oluştur).
3. `.env` dosyasını bir metin düzenleyiciyle aç ve içine kendi anahtarını şu şekilde yaz:

```env
GEMINI_API_KEY=BURAYA_KENDI_API_ANAHTARINI_YAZ
GEMINI_MODEL=gemini-2.5-flash

