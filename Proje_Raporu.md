# Kargo Takip Otomasyonu Proje Raporu

## 1. Proje Planı

### 1.1 Proje Alan Tanımı
Kargo Takip Sistemi, kargo şirketlerinin günlük operasyonlarını dijitalleştirmeyi amaçlayan web tabanlı bir otomasyon sistemidir. Müşterilerin gönderilerini takip etmelerini, personelin kargo kabul, transfer ve teslimat süreçlerini yönetmesini, yöneticilerin ise tüm sistemi izleyip raporlamasını kolaylaştırır. Sistemin amacı takip işlemlerindeki aksaklıkları gidermek, operasyonel süreçleri hızlandırmak ve müşteri memnuniyetini en üst düzeye çıkarmaktır.

### 1.2 Kabul ve Kısıtlar
**Kabul Kriterleri:**
- Sistemin her türlü tarayıcıda stabil olarak çalışabilmesi.
- Müşterilerin kargo takip numarası ile üyelik gerektirmeden gönderilerini takip edebilmesi.
- Personel ve yöneticilerin sisteme ancak güvenli doğrulama yöntemleri (şifre vb.) ile giriş yapabilmesi.
- Her durum güncellemesinin ("Dağıtıma Çıktı", "Merkezde" vb.) tarih ve saat ile sisteme işlenmesi.

**Kısıtlar:**
- Projenin teslim tarihine kadar yetiştirilmesi zorunluluğu.
- Sunucu maliyetleri ve donanım yetersizliklerinden dolayı veritabanı sorgularının en aza indirilmesi gerekliliği.
- Sistemi kullanacak şube görevlilerinin teknolojik okuryazarlık seviyeleri göz önünde bulundurularak arayüzün olabildiğince basit (yalın) tasarlanması.

---

## 2. Organizasyon ve Zaman Yönetimi

### 2.1 Ekip Organizasyon Şeması ve Görev Dağılımı
Proje ekibi, esnek (Agile) proje yönetimi standartlarına uygun olarak organize edilmiştir. Ana görev dağılımları şu şekildedir:

1. **Proje Yöneticisi:** Süreç takibi, zaman yönetimi, iş paketlerinin dağıtımı ve risk analizi.
2. **Sistem Analisti / Tasarımcı:** İhtiyaçların belirlenmesi, UML modellemelerinin yapılması ve kullanılabilirlik odaklı arayüz (UI/UX) tasarımı.
3. **Yazılım Geliştiriciler (Frontend & Backend):** Sistemin Next.js, React ve Prisma ile kodlanması, veritabanı operasyonlarının entegre edilmesi.
4. **Test ve Kalite Güvence Uzmanı:** Kargo durum senaryoları üzerinde hata testlerinin yapılması.

### 2.2 Risk Tablosu

| Risk No | Risk Tanımı | Olasılık | Etki | Çözüm / Azaltma Stratejisi |
|---------|-------------|----------|------|---------------------------|
| R1 | Gereksinimlerin anlaşılmasında eksiklik | Düşük | Yüksek | Analiz aşamasında detaylı use-case (senaryo) dokümantasyonu yapmak. |
| R2 | Geliştirme süresinin uzaması (Zaman yönetimi sorunu) | Orta | Orta | Haftalık kısa toplantılarla süreci değerlendirmek, modüler kod yazmak. |
| R3 | Veri tabanı veya güvenlik açıklıkları ortaya çıkması | Düşük | Çok Yüksek | Şifrelerin hash'lenmesi, sunucu/istemci mimarisinde yetki kontrollerinin (Role-Based Access) uygulanması. |
| R4 | Kullanıcı arayüzünün karmaşık bulunması | Orta | Yüksek | Minimum tıklama mimarisi ile temiz, anlaşılır UI tasarımları oluşturmak, prototip üzerinde denemeler yapmak. |

### 2.3 Proje İş-Zaman Çizelgesi (Gantt Diyagramı)
```mermaid
gantt
    title Kargo Takip Otomasyonu Proje Planı
    dateFormat  YYYY-MM-DD
    section Analiz ve Planlama
    Gereksinim Analizi ve Dokümantasyon :a1, 2026-04-06, 5d
    Gantt, Risk, Organizasyon Planı       :firstSection, after a1, 3d
    section Tasarım ve Modelleme
    UML Use Case, Sınıf Diyagramları    :t1, after firstSection, 6d
    Sequence ve Activity Diyagramları   :t2, after t1, 4d
    section Geliştirme
    Veritabanı Mimarisinin Kurulması    :g1, after t1, 5d
    Backend (API) Geliştirmeleri        :g2, after g1, 10d
    Frontend (Arayüz) Kodlanması        :g3, after g1, 12d
    section Test ve Eğitim
    Sistem Testleri                     :s1, after g3, 5d
    Proje Son Dokümantasyonu ve Teslim   :s2, after s1, 3d
```

---

## 3. İsteklerin Modellenmesi

### 3.1 Kullanım Senaryosu (Use Case) Modellemesi

```mermaid
usecaseDiagram
    actor Müşteri as M
    actor Personel as P
    actor Yönetici as Y

    package "Kargo Yönetim Otomasyonu" {
        usecase "Kargo Sorgulama" as UC_Sorgu
        usecase "Sisteme Oturum Açma" as UC_Giris
        usecase "Yeni Kargo Oluşturma" as UC_Ekle
        usecase "Kargo Durumu Güncelleme" as UC_Guncelle
        usecase "Sistem Ayarları / Yedekleme" as UC_Ayar
        usecase "Çalışan Ekleme/Silme" as UC_PersonelAyar
    }

    M --> UC_Sorgu
    
    P --> UC_Giris
    P --> UC_Ekle
    P --> UC_Guncelle
    
    Y --> UC_Giris
    Y --> UC_Ekle
    Y --> UC_Guncelle
    Y --> UC_Ayar
    Y --> UC_PersonelAyar
    
    UC_Ekle ..> UC_Giris : <<include>>
    UC_Guncelle ..> UC_Giris : <<include>>
```

### 3.2 Kullanım Senaryoları Metinleri

**Senaryo 1: Kargo Durum Sorgulama**
- **Aktör:** Müşteri
- **Amacı:** Müşterinin, teslimatının anlık olarak nerede olduğunu görebilmesi.
- **Temel İşlem Akışı:**
  1. Müşteri web sitesine girer.
  2. "Kargo Takip" alanına geçerli takip numarasını girer ve "Sorgula" butonuna basar.
  3. Sistem ilgili kargoyu bulur ve şube, durum, tarih bazlı hareketlerini listeler.
- **Alternatif Akış:** Takip numarası yanlış/bulunamadıysa sistem "Geçersiz kargo takip numarası" uyarı mesajını gösterir.

**Senaryo 2: Sisteme Yeni Kargo Eklenmesi**
- **Aktör:** Personel veya Yönetici
- **Ön Şart:** Aktör başarılı bir şekilde sisteme giriş yapmış olmalıdır.
- **Temel İşlem Akışı:**
  1. Görevli arayüzden "Yeni Kargo" butonuna basar.
  2. Gönderen (Ad, Telefon), Alıcı (Ad, Adres, Telefon) ve paket detaylarını (Ağırlık/Boyut) doldurur.
  3. "Kaydet" işlemi tetiklenir.
  4. Sistem benzersiz bir Kargo Takip Numarası oluşturur ve gönderiyi "Kabul Edildi / Şubede Alındı" durumuyla sisteme kaydeder.
  5. Görevliye basım/onay ekranı verilir.

---

## 4. Nesneye Dayalı Analiz Modelleme

Uygulamanın ana aktörleri ve verileri sınıf diyagramında görselleştirilmiştir.

```mermaid
classDiagram
    class User {
        +String id
        +String name
        +String email
        +String password
        +Role role
        +login()
        +logout()
    }

    class Shipment {
        +String trackingNumber
        +String senderName
        +String receiverName
        +String destination
        +Float weight
        +Status status
        +addHistoryItem(status, location)
    }

    class TrackingHistory {
        +Date timestamp
        +String status
        +String location
        +String description
    }
    
    class Branch {
        +String name
        +String address
        +getShipments()
    }

    User "1" -- "0..*" Shipment : süreçleri yürütür
    Shipment "1" *-- "0..*" TrackingHistory : tarihsel kayıtlara sahiptir
    Branch "1" -- "0..*" User : çalışanıdır
    Branch "1" -- "0..*" Shipment : menşe/varış noktasıdır
```

---

## 5. Nesneye Dayalı Tasarım

Uygulamanın mantıksal katmanında sorumlulukların ayrılması prensibine (Separation of Concerns) uygun olarak sınıflar ve objeler işlevlerine göre düzenlenmiştir.

### 5.1 Sıralama (Sequence) Diyagramı - Kargo Durumu Güncelleme
Bir görevlinin, müşteriye ait bir paket "Dağıtımda" durumuna ulaştığında sistemde gerekli değişikliği yapma süreci gösterilmiştir.

```mermaid
sequenceDiagram
    actor Personel
    participant Arayüz as UI (Web)
    participant API as Kargo Kontrolcüsü
    participant Veritabanı as DB (Prisma)

    Personel->>Arayüz: Kargo Numarasını gir ve "Durum Değiştir" tıkla
    Arayüz->>Arayüz: Form doğrulamasını yap
    Arayüz->>API: POST /api/shipments/update { trackingNumber, status, location }
    
    API->>Veritabanı: findUnique(trackingNumber)
    Veritabanı-->>API: Kargo Objesi
    
    API->>Veritabanı: update(Shipment.status)
    API->>Veritabanı: create(TrackingHistory)
    Veritabanı-->>API: Güncelleme Başarılı Ok.
    
    API-->>Arayüz: 200 OK (Başarılı)
    Arayüz-->>Personel: Ekranda başarım mesajı gösterilir ("Güncellendi").
```

### 5.2 Etkinlik (Activity) Diyagramı - Müşterinin Kargo Sorgulaması

```mermaid
flowchart TD
    Start((Başla)) --> AnaSayfa[Ana Sayfaya Gir]
    AnaSayfa --> Form[Takip Numarasını Forma Gir]
    Form --> ButonTık[Sorgula Butonuna Tıkla]
    ButonTık --> API_istek[Sisteme İstek Atılır]
    
    API_istek --> Kontrol{Kayıt Var mı?}
    
    Kontrol -->|Hayır| Hata[Hata Mesajı Göster: Kargo Bulunamadı]
    Hata --> Form
    
    Kontrol -->|Evet| Duzenle[Veriyi Çek, Tarihe Göre Sırala]
    Duzenle --> Goster[Geçmiş Durum Ekranında Liste Olarak Göster]
    Goster --> End((Bitir))
```

### 5.3 Durum (State) Diyagramı - Paketin Tüm Aşamalardan Geçişi

Müşteri paketinin kargoya verilişinden teslimatine kadar geçirdiği tüm sistem içi haller (states):

```mermaid
stateDiagram-v2
    [*] --> SubedeAlindi : Paket Firmaya Verildi
    
    SubedeAlindi --> Yolda_MerkezeTransfer : Şubeden Merkez Şubeye Çıkış Yapıldı
    Yolda_MerkezeTransfer --> Merkezde : Dağıtım Merkezine Ulaştı
    
    Merkezde --> Yolda_AliciSubeye : Alıcının Bulunduğu Şehre Gidiyor
    Yolda_AliciSubeye --> DagitimSubesinde : Teslimat Şubesine Ulaştı
    
    DagitimSubesinde --> DagitimaCikti : Kuryeye Zimmetlendi
    
    DagitimaCikti --> TeslimEdildi : Alıcı Paketi Aldı
    DagitimaCikti --> IadeIslemi : Alıcı Bulunamadı / Kabul Edilmedi
    
    TeslimEdildi --> [*]
    IadeIslemi --> [*]
```

### 5.4 Tasarım Sınıf Diyagramı (Controller - Service Mimarı)

Modern Web Mimarisindeki yazılım katmanları:

```mermaid
classDiagram
    class ShipmentController {
        <<Controller>>
        +getShipmentAction(trackingCode)
        +updateShipmentStatus(data)
    }
    
    class ShipmentService {
        <<Service>>
        +generateTrackingCode()
        +validateShipmentData()
        +processReturn()
    }
    
    class PrismaRepository {
        <<Data Access>>
        +findShipmentById(id)
        +saveShipment(entity)
        +updateHistory(id, status)
    }

    ShipmentController ..> ShipmentService : Uses
    ShipmentService ..> PrismaRepository : Uses
```

### 5.5 Modelleme Varsayımları ve Açıklamalar

1. **Pratik Mimari:** Tasarım sınıf diyagramında `PrismaRepository` modellemesi, projede kullanılan "Prisma ORM" yapısını soyutlaştırarak Data Access rolünü oynayacak şekilde modellenmiştir.
2. **Kapsüllenme:** Diyagramlarda güvenlik duvarları (Auth Middleware, Session doğrulama) akışların çok karışık görünmemesi için dışarıda bırakılmıştır. "Senaryo Metinlerinde" personellerin sisteme girmiş oldukları özellikle belirtilmiştir.
3. **Kupon/Fatura Yönetimi:** İlk faz (bu proje kapsamı) kargo sürecinin takip edilmesine odaklandığından finansal faturalandırma modülleri kapsam dışı bırakılmıştır. 
4. **Activity ve Sequence Dengesi:** Sistemdeki bir gönderi okuma işlemi (Müşteri Sorgusu) basitliği nedeniyle Activity ile detaylandırılırken, arka plan karmaşıklığı olan kayıt işlemi (Durum Güncelleme) Sequence ile veritabanı etkileşimleri düzeyinde anlatılmıştır.
