
# eBay API Listing Automation System

Bu proje, Yazılım Proje Yönetimi dersi dönem projesi kapsamında geliştirilmiştir. Proje isterleri, Freelancer.com üzerinde yer alan **eBay API Listing Automation** başlıklı gerçek bir müşteri ilanından alınmıştır.

Projenin amacı, eBay üzerinde ürün listeleme ve ürün güncelleme süreçlerini REST API tabanlı bir mikroservis yapısıyla otomatikleştirmektir. Gerçek eBay API bağlantısı yerine, demo ve test sürecinde güvenli çalışması için **Mock eBay Service** yapısı kullanılmıştır.

## Proje Türü

**Alternatif 1 - ÜR-GE Projesi**

## Temel Özellikler

- Ürün ekleme
- Ürün listeleme
- Ürün güncelleme
- Ürün silme
- Mock eBay listing oluşturma
- Mock eBay listing güncelleme
- API işlem loglarını görüntüleme
- Web arayüzü üzerinden ürün yönetimi
- Postman ile API testleri

## Kullanılan Teknolojiler

| Teknoloji | Kullanım Amacı |
|---|---|
| Node.js | Backend geliştirme |
| Express.js | REST API oluşturma |
| JavaScript | Backend ve frontend geliştirme |
| HTML | Web arayüzü |
| CSS | Arayüz tasarımı |
| JSON File Storage | Ürün ve log verilerini saklama |
| Postman | API testleri |
| GitHub | Kaynak kod yönetimi |

## Proje Klasör Yapısı

```text
ebay-api-listing-automation/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── data/
│   │   ├── routes/
│   │   ├── services/
│   │   └── server.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── app.js
│
├── docs/
│   └── ekran-goruntuleri/
│
├── README.md
└── .gitignore


Projeyi Çalıştırma
Backend klasörüne girilir:
cd backend
Gerekli paketler kurulur:
npm install
Backend başlatılır:
npm run dev
Backend başarılı çalıştığında terminalde şu çıktı görülür:
Server is running on http://localhost:5050
Backend sağlık kontrolü için:
http://localhost:5050/health
Frontend Kullanımı
Backend çalışır durumdayken proje ana klasöründen frontend dosyası açılır:
open frontend/index.html
Frontend panel üzerinden şu işlemler yapılabilir:
Yeni ürün ekleme
Ürünleri listeleme
Ürün bilgilerini güncelleme
Ürün silme
API loglarını görüntüleme
API Endpointleri
Method    Endpoint    Açıklama
GET    /health    Backend sağlık kontrolü
GET    /api/products    Ürünleri listeler
POST    /api/products    Yeni ürün ekler
PUT    /api/products/:id    Ürünü günceller
DELETE    /api/products/:id    Ürünü siler
GET    /api/logs    API işlem loglarını listeler
POST    /api/ebay/listing/create    Mock eBay listing oluşturur
POST    /api/ebay/listing/update/:id    Mock eBay listing günceller
Örnek Ürün Ekleme İsteği
POST http://localhost:5050/api/products
{
  "sku": "EBAY-001",
  "title": "Wireless Bluetooth Headphones",
  "description": "High quality wireless headphones with noise reduction.",
  "price": 49.99,
  "stock": 15,
  "imageUrl": "https://example.com/headphones.jpg",
  "category": "Electronics",
  "shippingProfile": "Standard Shipping",
  "condition": "New"
}
Mock eBay Service
Bu projede gerçek eBay API’ye bağlantı yapılmamıştır. Bunun yerine, proje demosunun güvenli şekilde çalışabilmesi için mock eBay servis yapısı kullanılmıştır.
Mock servisler şu işlemleri simüle eder:
eBay üzerinde yeni ürün listing oluşturma
eBay üzerindeki ürün listing bilgisini güncelleme
eBay API cevabı üretme
İşlem sonucunu loglara kaydetme
Postman Testleri
Aşağıdaki endpointler Postman ile test edilmiştir:
GET /health
GET /api/products
POST /api/products
PUT /api/products/:id
DELETE /api/products/:id
GET /api/logs
POST /api/ebay/listing/create
POST /api/ebay/listing/update/:id
Testlerde ürün ekleme, listeleme, güncelleme, silme, mock eBay işlemleri ve loglama sisteminin başarılı şekilde çalıştığı gözlemlenmiştir.
Proje Yönetimi
Proje geliştirme sürecinde görev takibi için task board kullanılmıştır. Görevler genel olarak şu durumlara göre takip edilmiştir:
To Do
In Progress
Done
Proje Erişim Linki
GitHub Repository:
https://github.com/busratekdemir/ebay-api-listing-automation
Geliştirici Bilgileri
Ad Soyad: Büşra Tekdemir
Proje: Yazılım Proje Yönetimi Dönem Projesi
Proje Türü: Alternatif 1 - ÜR-GE Projesi
Sonuç
Bu proje kapsamında gerçek bir müşteri ilanından alınan isterler doğrultusunda eBay ürün listeleme ve güncelleme süreçlerini otomatikleştiren bir REST API ve frontend panel geliştirilmiştir. Sistem; ürün yönetimi, mock eBay entegrasyonu, loglama, API testleri ve kullanıcı arayüzü bileşenlerini içermektedir.
