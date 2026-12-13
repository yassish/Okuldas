# Okuldaş prototipi

Bu, IBM SkillsBuild proje sunumunda kullanılmak üzere hazırlanmış, kurgu verilerle çalışan bir tarayıcı demosudur. “Okuldaş” adı ve görsel kimliği çalışma sürümüdür.

Logo dosyası: `okuldas-logo-user.png` (kullanıcının sağladığı şeffaf PNG).

## Açma

`index.html` dosyasını güncel bir web tarayıcısında açın. Kurulum, hesap veya internet bağlantısı gerekmez.

Başlangıç denemesi için öğrenci rolünde `GELECEK-OGRENCI`, yetkili ekip rolünde `GELECEK-EKIP` kodunu kullanın. Katılım ekranındaki örnek kodları seçmek de doğrudan ilgili demo okulunu açar.

## Demo içinde denenebilenler

- Açılışta rol seçimi ve role uygun okul davet koduyla demo katılımı (öğrenci veya okul ekibi)
- Öğrenci ana ekranında Öneri, Şikâyet, İstek ve Ders ve öğrenme başlıklarından seçim yapma
- Seçilen başlıktan sonra başlık/açıklama, isteğe bağlı birim ve ek, son kontrol ve gönderim onayı adımlarından geçme
- Her zaman anonim geri bildirim gönderme; öğrenci demo oturumu kendi gönderilerini takip eder, okul ekibi ad veya oturum anahtarını görmez
- Gizlilik alanında anonimliğin nasıl işlediğini görme; anonimlik açma-kapama seçeneği yoktur
- Görsel/belge seçimi (dosya yüklenmez ve saklanmaz)
- Okul ekibi ekranında kayıt arama, filtreleme, detay görme ve inceleme durumunu/notunu kaydetme
- Okul ayarlarında kategori/birim ekleme-silme, okul/role bağlı davet kodu üretme ve ikinci bir okul demo alanı oluşturma
- Kural tabanlı örnek tema özeti, sohbet yardımcısı ve anket taslağı
- İki kurgu okul arasında kayıt ve ayar ayrımı; demo durumu tarayıcının `localStorage` alanında tutulur

## Yapay zekâ asistanını bağlama (Gemini)

Sohbet paneli normalde hazır (demo) yanıtlar kullanır. Gerçek Gemini yanıtları için küçük sunucu:

1. `https://aistudio.google.com/apikey` adresinden bir Gemini API anahtarı alın.
2. Bu klasörde `.env.example` dosyasını `.env` olarak kopyalayın ve `GEMINI_API_KEY=...` satırına anahtarı yazın.
3. `baslat.cmd` dosyasına çift tıklayın (veya bu klasörde `node server.js` çalıştırın).
4. Tarayıcıda `http://localhost:8787` adresini açın.

Sohbet panelinin başlığında **“Gemini bağlı”** yazıyorsa gerçek yanıtlar geliyor demektir. Sunucu kapalıysa veya anahtar yoksa panel “Demo sohbet” olarak çalışmaya devam eder; `index.html` dosyasını doğrudan açmak da hâlâ geçerlidir.

Ayarlar: `GEMINI_MODEL` (varsayılan `gemini-3.5-flash-lite`) ve `PORT` (varsayılan `8787`) `.env` içinde değiştirilebilir. API anahtarı yalnızca `server.js` tarafında kullanılır, tarayıcıya gönderilmez.

## Prototip sınırları

Canlı yapay zekâ servisi, gerçek kullanıcı hesabı, sunucu, e-posta bildirimi, dosya depolama veya gerçek okul/hesap doğrulaması yoktur. İsteğe bağlı Gemini bağlantısı (`server.js`) yalnızca sohbet yanıtlarını canlı hale getirir; tema özeti ve anket taslağı yine yerel kurallarla üretilir. Örnek davet kodları yalnızca kurgu okul ve rol eşleşmesini kontrol eder. Sohbet yanıtları ve anket/AI metinleri örneklenmiştir; tema özeti yerel kurallarla hesaplanır. Okul ve geri bildirimlerin tamamı kurgudur. Demo durumu bu tarayıcının `localStorage` alanında tutulur ve başka cihazlarla paylaşılmaz; aynı tarayıcıyı kullanan demo öğrencileri ayrı hesaplar olarak ayrılmaz. Bu demoya gerçek öğrenci bilgisi girilmemelidir.

## Proje bağlamı

Resmî değerlendirme başlıkları ihtiyaç analizi, özgünlük, SkillsBuild yetkinliklerini projeye aktarma, uygulanabilirlik, etki ve en fazla bir dakikalık tanıtım videosudur. Demo, bu başlıkları gösterirken yapay zekâ kullanımının sınırlarını da açıkça belirtir.

