/* Proje sayfalarının içeriği. Her projede 5 adım: resim (projeler/img/<proje>/1.jpg …), başlık, açıklama.
   Fotoğrafı klasöre koyup bu dosyadaki yazıyı değiştirmeniz yeterli. */
window.PROJELER = [
  {
    "id": "taskflow",
    "no": "01",
    "kategori": "Web Uygulaması · Görev Yönetimi",
    "canli": true,
    "baslik": "TaskFlow: Kişisel ve Ekip Görev Yönetimi",
    "ozet": "Kişisel işler ve ekip görevleri tek panoda; takvim, hedef ve ilerleme analiziyle.",
    "sorun": "Mesajlar ve notlar arasında kalan görevlerin kimlerle paylaşıldığını ve hangilerinin bittiğini takip etmek zorlaşıyordu.",
    "etki": "Ekip aynı güncel listeyi görüyor; kişisel notlar paylaşılmadan ortak işler tek yerden takip ediliyor.",
    "etiketler": [
      ".NET 10",
      "ASP.NET Core",
      "SQL Server",
      "JavaScript",
      "Mobil Uyumlu",
      "Rol Bazlı Yetki"
    ],
    "kapak": "../images/card-taskflow.webp",
    "adimlar": [
      {
        "resim": "img/taskflow/1.webp",
        "baslik": "Görevler tek panoda",
        "alt": "Kişisel işler ve ekip görevleri aynı ekranda",
        "aciklama": "Günlük panoda yapılacaklar, bugün, bu hafta ve bu ay sekmeleri; Görevler uygulamaya göre gruplanır; saat ya da gün verilirse sıraya kendiliğinden girer; Tarihi belli olmayan işler “Bir gün” listesinde kaybolmadan bekler",
        "soru": "Kişinin kendi yapılacakları ile ekipten gelen işler farklı yerlerde duruyordu; gün başında neyin önce yapılacağı tek bakışta görülmüyordu.",
        "cozum": [
          "Günlük panoda yapılacaklar, bugün, bu hafta ve bu ay sekmeleri",
          "Görevler uygulamaya göre gruplanır; saat ya da gün verilirse sıraya kendiliğinden girer",
          "Tarihi belli olmayan işler “Bir gün” listesinde kaybolmadan bekler"
        ],
        "sonuc": "Güne başlarken yapılacak her iş, kendisinin mi ekibin mi olduğu belli şekilde tek ekranda."
      },
      {
        "resim": "img/taskflow/2.webp",
        "baslik": "Ekiple ortak görevler",
        "alt": "Seçilen işler paylaşılır, herkes aynı listeyi görür",
        "aciklama": "“Yalnız ben” ya da “Ekip görsün” seçimiyle kişisel notlar ve ortak işler ayrışır; “Seç” düğmesiyle birden çok görev tek seferde ekiple paylaşılır, kişi atanır; Ekip üyeleri işi tamamlar ya da yeniden açar; metni değiştirmek ve silmek yalnız görev sahibindedir",
        "soru": "Ortak işler mesajlaşma uygulamalarında kayboluyor, kimin üstlendiği ve bitip bitmediği sorulmadan bilinmiyordu.",
        "cozum": [
          "“Yalnız ben” ya da “Ekip görsün” seçimiyle kişisel notlar ve ortak işler ayrışır",
          "“Seç” düğmesiyle birden çok görev tek seferde ekiple paylaşılır, kişi atanır",
          "Ekip üyeleri işi tamamlar ya da yeniden açar; metni değiştirmek ve silmek yalnız görev sahibindedir"
        ],
        "sonuc": "Ekip aynı listeye bakıyor; “bu iş kimde?” sorusu ortadan kalkıyor."
      },
      {
        "resim": "img/taskflow/3.webp",
        "baslik": "Takvim ve ilerleme analizi",
        "alt": "Haftanın işleri takvimde, bitenler grafikte",
        "aciklama": "Önümüzdeki iki hafta takvimde gün gün; saatli işler renkli kartlarla; Aylık hedefler yüzdeyle izlenir, ilerledikçe güncellenir; Haftalık bitirilen görev grafiği ve ekip tablosu: biten, bekleyen ve geciken işler kişi kişi",
        "soru": "Yoğun haftalarda işlerin hangi güne yığıldığı ve ekipte kimin ne kadar iş bitirdiği görülmüyordu.",
        "cozum": [
          "Önümüzdeki iki hafta takvimde gün gün; saatli işler renkli kartlarla",
          "Aylık hedefler yüzdeyle izlenir, ilerledikçe güncellenir",
          "Haftalık bitirilen görev grafiği ve ekip tablosu: biten, bekleyen ve geciken işler kişi kişi"
        ],
        "sonuc": "Plan ve gerçekleşen aynı yerde; iş yükü dengesizliği erkenden fark ediliyor."
      },
      {
        "resim": "img/taskflow/4.webp",
        "baslik": "Telefondan görev takibi",
        "alt": "Liste masada da sahada da yanınızda",
        "aciklama": "Telefona uyumlu arayüz: aynı pano, sekmeler ve arama cepte; Yeni görev penceresinden iş saniyeler içinde eklenir; gün, saat ve kişi seçilir; Tek giriş: platformun kullanıcı ve yetkileriyle çalışır",
        "soru": "Sahada ya da toplantıda akla gelen iş, bilgisayar başına dönülene kadar unutuluyordu.",
        "cozum": [
          "Telefona uyumlu arayüz: aynı pano, sekmeler ve arama cepte",
          "Yeni görev penceresinden iş saniyeler içinde eklenir; gün, saat ve kişi seçilir",
          "Tek giriş: platformun kullanıcı ve yetkileriyle çalışır"
        ],
        "sonuc": "Görev nerede akla gelirse orada kaydediliyor, liste her cihazda aynı."
      }
    ]
  },
  {
    "id": "asistan",
    "no": "02",
    "kategori": "Üretken AI / RAG",
    "canli": false,
    "baslik": "Üretken YZ Tabanlı Teknik Bilgi ve Destek Asistanı (RAG)",
    "ozet": "Makine kılavuzlarına doğal dilde soru sorun, çözüm adımları anında gelsin.",
    "sorun": "Karmaşık makine kılavuzlarında ve teknik belgelerde aranan bilgiye ulaşmak zaman alıyor, arıza giderme süresini uzatıyordu.",
    "etki": "Teknik belgelere erişim süresi kısaldı; arıza anında doğal dilde soru sorularak çözüm adımlarına ulaşılabiliyor.",
    "etiketler": [
      "LangChain",
      "LangGraph",
      "RAG",
      "Ollama",
      "ChromaDB",
      "Python"
    ],
    "kapak": "../images/card3.webp",
    "adimlar": [
      {
        "resim": "img/asistan/1.webp",
        "baslik": "Teknik belgelerden bilgi tabanı",
        "alt": "Yüzlerce sayfa kılavuz, aranabilir tek kaynak",
        "aciklama": "Teknik dokümantasyonu parçalara ayırıp ChromaDB'de vektör olarak sakladım; Anlama dayalı arama ile soruya en yakın bölümlerin bulunmasını sağladım",
        "soru": "Makine kılavuzları ve teknik belgeler yüzlerce sayfa ve farklı dosyalara dağılmıştı. Arıza anında aranan bilgiyi bulmak dakikalar, bazen saatler sürüyordu.",
        "cozum": [
          "Teknik dokümantasyonu parçalara ayırıp ChromaDB'de vektör olarak sakladım",
          "Anlama dayalı arama ile soruya en yakın bölümlerin bulunmasını sağladım"
        ],
        "sonuc": "Belgeler okunmayı bekleyen dosyalar değil, sorgulanabilir bir bilgi tabanı."
      },
      {
        "resim": "img/asistan/2.webp",
        "baslik": "RAG tabanlı soru-cevap",
        "alt": "Cevap, kaynağı belli belgeden geliyor",
        "aciklama": "LangChain ile belgelerden ilgili bölümleri bulup modele veren RAG (Retrieval-Augmented Generation) altyapısını kurdum; LangGraph durum iş akışlarıyla soru, arama ve cevap adımlarını yönettim",
        "soru": "Genel amaçlı bir dil modeli makineyi bilmiyor; doğrudan sorulduğunda uydurma cevap verebiliyordu.",
        "cozum": [
          "LangChain ile belgelerden ilgili bölümleri bulup modele veren RAG (Retrieval-Augmented Generation) altyapısını kurdum",
          "LangGraph durum iş akışlarıyla soru, arama ve cevap adımlarını yönettim"
        ],
        "sonuc": "Asistan genel bilgiyle değil, şirketin kendi belgelerine dayanarak cevap veriyor."
      },
      {
        "resim": "img/asistan/3.webp",
        "baslik": "Tamamen yerel çalışma",
        "alt": "Veri şirket dışına çıkmıyor",
        "aciklama": "Ollama ile dil modelini şirket içindeki sunucuya kurdum; Asistanı internete bağımlı olmadan, tamamen yerel çalışacak şekilde geliştirdim",
        "soru": "Teknik belgeler şirket içi bilgi; bulut tabanlı bir yapay zekâ servisine gönderilmeleri istenmiyordu.",
        "cozum": [
          "Ollama ile dil modelini şirket içindeki sunucuya kurdum",
          "Asistanı internete bağımlı olmadan, tamamen yerel çalışacak şekilde geliştirdim"
        ],
        "sonuc": "Bilgi güvenliğinden ödün vermeden üretken yapay zekâ kullanılabiliyor."
      },
      {
        "resim": "img/asistan/4.webp",
        "baslik": "Arıza anında destek",
        "alt": "Doğal dilde sor, adım adım cevap al",
        "aciklama": "Doğal dilde soru sorulabilen bir sohbet arayüzü hazırladım; Cevapları çözüm adımları şeklinde, anlaşılır olarak verdim",
        "soru": "Arıza anında teknisyenin bir belgede doğru başlığı araması yerine sorusunu kendi cümleleriyle sorabilmesi gerekiyordu.",
        "cozum": [
          "Doğal dilde soru sorulabilen bir sohbet arayüzü hazırladım",
          "Cevapları çözüm adımları şeklinde, anlaşılır olarak verdim"
        ],
        "sonuc": "Teknik bilgiye erişim süresi kısaldı; arıza giderme hızlandı."
      }
    ],
    "robot": [
      {
        "s": "Hat 2 başlamıyor, neye bakmalıyım?",
        "c": "Önce alarm listesine bakın; en sık neden aktif bir alarmdır. Sonra bağlantı gericisini ve motor anahtarını kontrol edin."
      },
      {
        "s": "Piliçler görüntünün merkezinde çıkmıyor, ne yapmalıyım?",
        "c": "Genellikle tetikleme konumundan kaynaklanır. Tetikleme ünitesini kılavuzdaki ince ayar bölümüne göre ayarlayın."
      },
      {
        "s": "Bir piliç iki kelepçede asılı kalıyor, neden olur?",
        "c": "Zincir fazla esniyor olabilir. Zincir gergisini, ardından besleme kılavuz çubuğunun ayarını kontrol edin."
      }
    ]
  },
  {
    "id": "tesis",
    "no": "03",
    "kategori": "Veri Analitiği · Üretim",
    "canli": true,
    "baslik": "Tesis Analizi: Üretim, Kayıp ve Performans Raporlama",
    "ozet": "Üretim, rework ve rendering kayıtlarını tek ekranda toplayıp kayıpların nedenini gösterir.",
    "sorun": "Farklı Excel tablolarındaki üretim, hedef ve kayıp kayıtlarını her toplantı öncesinde elle birleştirmek zaman alıyordu.",
    "etki": "Yönetici hedefin altında kalan bölümü ve farkı oluşturan kayıp kalemlerini tek ekranda görüyor; rapor PDF olarak paylaşılıyor.",
    "etiketler": [
      ".NET 10",
      "ASP.NET Core",
      "SQL Server",
      "Chart.js",
      "Excel İçe Aktarma",
      "PDF Rapor"
    ],
    "kapak": "../images/card-tesis.webp",
    "adimlar": [
      {
        "resim": "img/tesis/1.webp",
        "baslik": "Tesis performansı tek ekranda",
        "alt": "Üretim, rework ve rendering bölüm bölüm",
        "aciklama": "Tartı ve kayıt sistemlerinden gelen Excel dosyaları içe aktarılır; aynı dosya iki kez yüklenmez; Genel bakışta üretim, rework ve rendering kartları bölüm ve neden kırılımıyla; En büyük kayıp nedeni ve yönetici notları kendiliğinden çıkar",
        "soru": "Üretim, rework ve rendering ayrı tablolarda tutuluyordu; hangi bölümün ne kadar ürettiği ve en büyük kaybın nereden geldiği birleştirilmeden görülmüyordu.",
        "cozum": [
          "Tartı ve kayıt sistemlerinden gelen Excel dosyaları içe aktarılır; aynı dosya iki kez yüklenmez",
          "Genel bakışta üretim, rework ve rendering kartları bölüm ve neden kırılımıyla",
          "En büyük kayıp nedeni ve yönetici notları kendiliğinden çıkar"
        ],
        "sonuc": "Toplantı öncesi Excel birleştirme işi bitti; tablo her an güncel."
      },
      {
        "resim": "img/tesis/2.webp",
        "baslik": "Üretim ve plana uyum",
        "alt": "Bölümlerin haftalık üretim trendi",
        "aciklama": "Günlük, haftalık ve aylık dönemlerle bölüm bazında üretim trendi; Hedef tanımlanan bölümlerde plana uyum oranı ve hedef farkı; Grafikteki noktaya ya da satıra tıklayınca ham kayıtlar açılır",
        "soru": "Bölümlerin haftalık gidişatı ve plana ne kadar uyulduğu ancak dönem sonunda, elle hazırlanan raporla görülebiliyordu.",
        "cozum": [
          "Günlük, haftalık ve aylık dönemlerle bölüm bazında üretim trendi",
          "Hedef tanımlanan bölümlerde plana uyum oranı ve hedef farkı",
          "Grafikteki noktaya ya da satıra tıklayınca ham kayıtlar açılır"
        ],
        "sonuc": "Hedefin gerisinde kalan bölüm hafta bitmeden fark ediliyor."
      },
      {
        "resim": "img/tesis/3.webp",
        "baslik": "Kayıp analizi",
        "alt": "Rework ve rendering, miktar, oran ve sebebiyle",
        "aciklama": "Rework ve rendering miktarı ile üretime oranı, dönem dönem; Sebep dağılımı ve sıralı detay tablosu; en büyük kayıp ilk sırada; Trend çizgisiyle kaybın arttığı ya da azaldığı dönem görülür",
        "soru": "Kayıpların toplamı biliniyor ama hangi sebebin ve hangi bölümün bu toplamı oluşturduğu ayrıştırılamıyordu.",
        "cozum": [
          "Rework ve rendering miktarı ile üretime oranı, dönem dönem",
          "Sebep dağılımı ve sıralı detay tablosu; en büyük kayıp ilk sırada",
          "Trend çizgisiyle kaybın arttığı ya da azaldığı dönem görülür"
        ],
        "sonuc": "İyileştirme çalışması, en çok kayba yol açan sebepten başlıyor."
      },
      {
        "resim": "img/tesis/4.webp",
        "baslik": "Personel ve aksiyon takibi",
        "alt": "Adam-saat başına üretim ve açık aksiyonlar",
        "aciklama": "Aylık personel ve çalışma saatiyle adam-saat başına ve kişi başı günlük üretim; Aksiyon takibi: sorun, karşı önlem, sorumlu ve termin; geciken aksiyon kırmızıyla; Seçilen görünüm PDF olarak alınır; her değişiklik işlem geçmişine yazılır",
        "soru": "Üretim miktarı personel sayısıyla birlikte değerlendirilmiyor, toplantıda alınan kararların takibi kâğıtta kalıyordu.",
        "cozum": [
          "Aylık personel ve çalışma saatiyle adam-saat başına ve kişi başı günlük üretim",
          "Aksiyon takibi: sorun, karşı önlem, sorumlu ve termin; geciken aksiyon kırmızıyla",
          "Seçilen görünüm PDF olarak alınır; her değişiklik işlem geçmişine yazılır"
        ],
        "sonuc": "Verimlilik ve alınan kararlar aynı uygulamada, kim neyi ne zaman değiştirdi belli."
      }
    ]
  },
  {
    "id": "ik",
    "no": "04",
    "kategori": "Web & Mobil",
    "canli": true,
    "baslik": "Mobil İş Başvurusu ve Aday Ön Eleme Sistemi",
    "ozet": "Aday telefondan, kendi dilinde başvuruyor; İK değerlendirmeyi tek panelden yapıyor.",
    "sorun": "İş başvuruları kâğıt formla alınıyor; aday bilgileri ve ön görüşme notları dağınık tutuluyordu.",
    "etki": "Başvuru birkaç dakikada telefondan tamamlanıyor; adaylar tek panelden ön eleniyor, görüşme formu PDF olarak alınıyor.",
    "etiketler": [
      ".NET 10",
      "ASP.NET Core",
      "SQL Server",
      "Mobil Uyumlu Form",
      "Çok Dilli",
      "PDF"
    ],
    "kapak": "../images/card-ik.webp",
    "adimlar": [
      {
        "resim": "img/ik/1.webp",
        "baslik": "Aday ön eleme ve başvuru takibi",
        "aciklama": "Telefondan gelen başvuruları listeleyen bir İK ön görüşme paneli yaptım; Adayları cevaplarına göre uygun, dikkat ve riskli olarak otomatik sınıflandırdım; Günlük başvuru sayısını ve son 7 günün dağılımını panelde gösterdim",
        "alt": "Telefondan başvuru, panelden değerlendirme",
        "soru": "İş başvuruları kâğıt formla alınıyor, İK her formu tek tek okuyup ön eleme yapıyordu. Hangi adayın uygun olduğu, hangisinin dikkat gerektirdiği hemen anlaşılmıyordu.",
        "cozum": [
          "Telefondan gelen başvuruları listeleyen bir İK ön görüşme paneli yaptım",
          "Adayları cevaplarına göre uygun, dikkat ve riskli olarak otomatik sınıflandırdım",
          "Günlük başvuru sayısını ve son 7 günün dağılımını panelde gösterdim"
        ],
        "sonuc": "İK ön elemeye formları okuyarak değil, hazır bir listeyle başlıyor."
      },
      {
        "resim": "img/ik/2.webp",
        "baslik": "Aday detayı ve görüşme formu",
        "aciklama": "Adayın tüm bilgilerini tek sayfada topladım; Görüşmede dikkat edilmesi gereken noktaları otomatik çıkarıp en üste koydum; Görüşme formunu tek tıkla PDF olarak alınabilir yaptım; İK notu ve durum aynı ekrandan girilebiliyor",
        "alt": "Tüm bilgiler, dikkat notları ve PDF form",
        "soru": "Görüşmeye gelen adayın bilgileri dağınıktı; görüşmeci önemli noktaları (örneğin fazla mesai yapamaması) gözden kaçırabiliyordu.",
        "cozum": [
          "Adayın tüm bilgilerini tek sayfada topladım",
          "Görüşmede dikkat edilmesi gereken noktaları otomatik çıkarıp en üste koydum",
          "Görüşme formunu tek tıkla PDF olarak alınabilir yaptım; İK notu ve durum aynı ekrandan girilebiliyor"
        ],
        "sonuc": "Görüşme daha kısa ve daha hazırlıklı geçiyor."
      },
      {
        "resim": "img/ik/3.webp",
        "baslik": "Telefondan kolay başvuru",
        "aciklama": "Adayın kendi telefonundan açabildiği, mobil uyumlu bir başvuru formu geliştirdim; Türkçe, İngilizce ve Arapça dil seçeneği ekledim",
        "alt": "Aday dilini seçer, formu adım adım doldurur",
        "soru": "Adayların bir kısmı Türkçe bilmiyor ya da form doldurmakta zorlanıyordu; kâğıt form başvuruyu zorlaştırıyordu.",
        "cozum": [
          "Adayın kendi telefonundan açabildiği, mobil uyumlu bir başvuru formu geliştirdim",
          "Türkçe, İngilizce ve Arapça dil seçeneği ekledim"
        ],
        "sonuc": "Başvuru birkaç dakikada, adayın kendi dilinde tamamlanıyor."
      },
      {
        "resim": "img/ik/4.webp",
        "baslik": "Adım adım başvuru formu",
        "aciklama": "Formu kişisel bilgiler, eğitim ve deneyim, çalışma koşulları gibi adımlara böldüm; Soğukta çalışma, vardiya ve fazla mesai gibi soruları evet / hayır düğmeleriyle hızlandırdım; aday hangi adımda olduğunu görüyor",
        "alt": "Kişisel bilgiler, eğitim ve çalışma koşulları",
        "soru": "Uzun bir form telefonda kolayca yarıda bırakılıyordu.",
        "cozum": [
          "Formu kişisel bilgiler, eğitim ve deneyim, çalışma koşulları gibi adımlara böldüm",
          "Soğukta çalışma, vardiya ve fazla mesai gibi soruları evet / hayır düğmeleriyle hızlandırdım; aday hangi adımda olduğunu görüyor"
        ],
        "sonuc": "Form yarıda kalmadan tamamlanıyor; İK'ya eksiksiz başvuru geliyor."
      }
    ]
  },
  {
    "id": "oee",
    "no": "05",
    "kategori": "Analitik & Raporlama",
    "canli": true,
    "baslik": "OEE & Verimlilik Analitiği",
    "ozet": "Hatların verimliliğini, kayıplarını ve üretimini tek panelde gösteren analitik sistem.",
    "sorun": "Hat verimliliğini (kullanılabilirlik × performans × kalite) doğru ölçmek için üretim, duruş ve kalite verisinin tek yerde, güvenilir şekilde toplanması gerekiyordu.",
    "etki": "Üretim verisi kameralardan otomatik geliyor; verimlilik kayıpları hat bazında görünür hale geldi.",
    "etiketler": [
      ".NET 10",
      "ASP.NET Core",
      "SQL Server",
      "Dapper",
      "Excel / PDF"
    ],
    "kapak": "../images/card7.webp",
    "adimlar": [
      {
        "resim": "img/oee/1.webp",
        "baslik": "OEE ve verimlilik paneli",
        "aciklama": "Üretim, duruş ve kalite verisini tek veritabanında topladım; OEE'yi kullanılabilirlik × performans × kalite olarak her hat için aynı kurallarla hesaplayan bir panel geliştirdim; Kayıpları (duruş, hız kaybı, kalite kaybı) ayrı ayrı gösterdim; kaybın nereden geldiği görülüyor",
        "alt": "Hat verimliliği, kayıplar ve üretim tek ekranda",
        "soru": "Hatların ne kadar verimli çalıştığı sorulduğunda herkesin farklı bir rakamı vardı. Üretim, duruş ve kalite verisi farklı tablolarda tutulduğu için OEE güvenilir şekilde hesaplanamıyordu.",
        "cozum": [
          "Üretim, duruş ve kalite verisini tek veritabanında topladım",
          "OEE'yi kullanılabilirlik × performans × kalite olarak her hat için aynı kurallarla hesaplayan bir panel geliştirdim",
          "Kayıpları (duruş, hız kaybı, kalite kaybı) ayrı ayrı gösterdim; kaybın nereden geldiği görülüyor"
        ],
        "sonuc": "Verimlilik konuşulurken herkes aynı rakama bakıyor."
      },
      {
        "resim": "img/oee/2.webp",
        "baslik": "Hat bazında OEE",
        "aciklama": "Her hat için kullanılabilirlik, performans ve kalite değerlerini ayrı ayrı gösterdim; Hatları yan yana koyarak en zayıf halkanın hemen görünmesini sağladım",
        "alt": "Kullanılabilirlik, performans ve kalite hat hat",
        "soru": "Tesis ortalaması iyi görünse bile bir hattın düşük performansı bu ortalamada kayboluyordu. Hangi hatta önce müdahale edilmeli sorusunun cevabı yoktu.",
        "cozum": [
          "Her hat için kullanılabilirlik, performans ve kalite değerlerini ayrı ayrı gösterdim",
          "Hatları yan yana koyarak en zayıf halkanın hemen görünmesini sağladım"
        ],
        "sonuc": "İyileştirme çalışması doğru hattan başlıyor."
      },
      {
        "resim": "img/oee/3.webp",
        "baslik": "Ürün bazında performans",
        "aciklama": "Üretim verisini kamera sistemlerinden otomatik içe aldım; elle giriş ihtiyacını kaldırdım; Ürün bazında ne kadar, kaç saatte üretildiğini ve kapasiteye göre beklenen kiloyu hesapladım",
        "alt": "Hangi ürün ne kadar, kaç saatte üretildi?",
        "soru": "Aynı hatta farklı ürünler üretiliyor ve her ürünün hızı farklı. Ürün karışımı değiştiğinde verimlilik düşmüş gibi görünüyor, gerçek sebep anlaşılamıyordu.",
        "cozum": [
          "Üretim verisini kamera sistemlerinden otomatik içe aldım; elle giriş ihtiyacını kaldırdım",
          "Ürün bazında ne kadar, kaç saatte üretildiğini ve kapasiteye göre beklenen kiloyu hesapladım"
        ],
        "sonuc": "Düşük performansın ürün karışımından mı, gerçek kayıptan mı geldiği ayırt edilebiliyor."
      },
      {
        "resim": "img/oee/4.webp",
        "baslik": "Vardiya karşılaştırma",
        "aciklama": "A, B, gece ve gündüz vardiyalarını aynı ölçütlerle yan yana karşılaştıran bir ekran yaptım; Vardiya boşluklarını ve saat çakışmalarını otomatik tespit eden kontroller ekledim",
        "alt": "A, B, gece ve gündüz vardiyaları yan yana",
        "soru": "Vardiyalar arasında fark olduğu hissediliyordu ama sayıyla gösterilemiyordu; vardiya boşlukları ve eksik kayıtlar karşılaştırmayı daha da bozuyordu.",
        "cozum": [
          "A, B, gece ve gündüz vardiyalarını aynı ölçütlerle yan yana karşılaştıran bir ekran yaptım",
          "Vardiya boşluklarını ve saat çakışmalarını otomatik tespit eden kontroller ekledim"
        ],
        "sonuc": "Vardiya farkları tartışma değil veri; eksik kayıtlar önceden yakalanıyor."
      },
      {
        "resim": "img/oee/5.webp",
        "baslik": "Üretim ve duruş kayıtları",
        "aciklama": "Duruş nedeni, fire ve operatör bilgisini tek kayıtta topladım; Veri kalitesi kontrolleri ekledim; eksik ya da tutarsız kayıt rapora girmeden işaretleniyor; Excel içe / dışa aktarma ve otomatik PDF raporu hazırladım",
        "alt": "Duruş nedeni, fire ve operatör bilgisiyle",
        "soru": "Duruşların nedeni, firenin miktarı ve o an hatta kimin olduğu farklı yerlerde tutuluyordu; ay sonu raporu günler sürüyordu.",
        "cozum": [
          "Duruş nedeni, fire ve operatör bilgisini tek kayıtta topladım",
          "Veri kalitesi kontrolleri ekledim; eksik ya da tutarsız kayıt rapora girmeden işaretleniyor",
          "Excel içe / dışa aktarma ve otomatik PDF raporu hazırladım"
        ],
        "sonuc": "Rapor hazırlamak günler değil, birkaç tıklama."
      }
    ]
  },
  {
    "id": "saha",
    "no": "06",
    "kategori": "Web & Mobil",
    "canli": true,
    "baslik": "Saha Operasyon & Bakım Yönetimi",
    "ozet": "Bakım, arıza ve saha süreçleri tek uygulamada: web + Android.",
    "sorun": "Arıza, iş emri, planlı bakım ve vardiya gibi saha süreçlerinin sahadan anlık girilip yönetim tarafından izlenebileceği bir sisteme ihtiyaç vardı.",
    "etki": "Sahada kaydedilen arıza otomatik olarak bakım iş emrine dönüşüyor; bakım ve saha verisi anlık olarak giriliyor.",
    "etiketler": [
      "ASP.NET Core",
      "C#",
      "SignalR",
      "JavaScript",
      ".NET Android",
      "Zebra DataWedge",
      "SQL Server",
      "Dapper"
    ],
    "kapak": "../images/card-saha.webp",
    "adimlar": [
      {
        "resim": "img/saha/1.webp",
        "baslik": "Bakım yönetim paneli",
        "aciklama": "Bakım yönetimini (CMMS) tek uygulamada topladım: açık işler, planlı ve sayaç bazlı bakımlar, gecikmeler; Sahadan girilen her kaydın yönetim paneline anında düşmesini SignalR ile sağladım",
        "alt": "Sahadan yönetime anlık bakım takibi",
        "soru": "Arızalar telefonla, iş emirleri kâğıtla, planlı bakımlar Excel'de takip ediliyordu. Yönetim \"şu an sahada ne oluyor?\" sorusunu ancak telefon açarak cevaplayabiliyordu.",
        "cozum": [
          "Bakım yönetimini (CMMS) tek uygulamada topladım: açık işler, planlı ve sayaç bazlı bakımlar, gecikmeler",
          "Sahadan girilen her kaydın yönetim paneline anında düşmesini SignalR ile sağladım"
        ],
        "sonuc": "Bakım ve arıza durumu telefon açmadan, tek ekranda görülüyor."
      },
      {
        "resim": "img/saha/2.webp",
        "baslik": "İş emirleri tek ekranda",
        "aciklama": "Sahada kaydedilen arızanın otomatik olarak iş emrine dönüşmesini sağladım; Öncelik, atanan ekip ve durumu tek listede topladım; geciken işler öne çıkıyor; Rota ve turların ekip bazında atanmasını sağladım",
        "alt": "Açık, geciken ve kapanan işler bir arada",
        "soru": "Arıza bildirildikten sonra kime atandığı, ne zaman kapandığı belirsiz kalıyordu; geciken işler unutuluyordu.",
        "cozum": [
          "Sahada kaydedilen arızanın otomatik olarak iş emrine dönüşmesini sağladım",
          "Öncelik, atanan ekip ve durumu tek listede topladım; geciken işler öne çıkıyor",
          "Rota ve turların ekip bazında atanmasını sağladım"
        ],
        "sonuc": "Hiçbir iş sahipsiz kalmıyor; açık, geciken ve kapanan işler tek listede."
      },
      {
        "resim": "img/saha/3.webp",
        "baslik": "Sahada bakım takibi",
        "aciklama": "Zebra el terminallerinde çalışan bir .NET Android uygulaması geliştirdim; Makinedeki QR'ı okutarak hat kontrolü, arıza kaydı ve kontrol listesi doldurmayı sağladım; Bağlantı yokken kayıtları çevrimdışı kuyrukta tutup bağlantı gelince gönderdim; arka planda bildirim aldım",
        "alt": "Teknisyen hat kontrollerini yapar, atanan işleri ve müdahale süresini takip eder",
        "soru": "Teknisyen sahada, masada değil. Bakım kaydı için masaya dönmesi gerektiğinde kayıt ya gecikiyor ya da hiç girilmiyordu; fabrikanın bazı noktalarında internet de yoktu.",
        "cozum": [
          "Zebra el terminallerinde çalışan bir .NET Android uygulaması geliştirdim",
          "Makinedeki QR'ı okutarak hat kontrolü, arıza kaydı ve kontrol listesi doldurmayı sağladım",
          "Bağlantı yokken kayıtları çevrimdışı kuyrukta tutup bağlantı gelince gönderdim; arka planda bildirim aldım"
        ],
        "sonuc": "Kayıt işin yapıldığı yerde, işin yapıldığı anda giriliyor."
      },
      {
        "resim": "img/saha/4.webp",
        "baslik": "Sahada ekip iletişimi",
        "aciklama": "Uygulama içine gerçek zamanlı bir sohbet ekledim; arıza fotoğrafı ve notuyla paylaşılıyor; Gerektiğinde uygulama içinden sesli arama yapılabilmesini sağladım; Çağrı ve bildirimleri ilgili ekibe anında ulaştırdım",
        "alt": "Bakım ekibi arızayı sohbette paylaşır, gerektiğinde sesli görüşür",
        "soru": "Operatör, bakım ve otomasyon ekipleri arasındaki iletişim telefon ve telsizle yürüyordu; arızanın fotoğrafı ve detayı kayboluyordu.",
        "cozum": [
          "Uygulama içine gerçek zamanlı bir sohbet ekledim; arıza fotoğrafı ve notuyla paylaşılıyor",
          "Gerektiğinde uygulama içinden sesli arama yapılabilmesini sağladım",
          "Çağrı ve bildirimleri ilgili ekibe anında ulaştırdım"
        ],
        "sonuc": "Arıza bilgisi kişiden kişiye değil, kayıtlı ve herkesin göreceği şekilde dolaşıyor."
      },
      {
        "resim": "img/saha/5.webp",
        "baslik": "Makine kartı",
        "aciklama": "Her makine için dijital bir kart yaptım: arıza geçmişi, iş emirleri, planlı bakımlar ve yedek parçalar; Makinedeki QR kodu okutunca kartın doğrudan açılmasını sağladım; LOTO iş izni de uygulama içinden yönetiliyor",
        "alt": "Arıza geçmişi, iş emirleri ve planlı bakımlar",
        "soru": "Bir makinenin geçmişini öğrenmek için farklı dosyalara ve kişilere sormak gerekiyordu: daha önce ne arızası çıktı, en son ne zaman bakım yapıldı?",
        "cozum": [
          "Her makine için dijital bir kart yaptım: arıza geçmişi, iş emirleri, planlı bakımlar ve yedek parçalar",
          "Makinedeki QR kodu okutunca kartın doğrudan açılmasını sağladım; LOTO iş izni de uygulama içinden yönetiliyor"
        ],
        "sonuc": "Makinenin tüm geçmişi tek kartta, sahada saniyeler içinde açılıyor."
      },
      {
        "resim": "img/saha/6.webp",
        "baslik": "Sahada anlık durum",
        "aciklama": "Kişilerin ve açık çağrıların hat bazında canlı durumunu gösteren bir ekran yaptım; Ekip şeması ve vardiya bilgisini aynı ekranda birleştirdim",
        "alt": "Kim hangi hatta, hangi çağrı bekliyor?",
        "soru": "Vardiya amiri hangi teknisyenin hangi hatta olduğunu, hangi çağrının cevap beklediğini bilmiyordu.",
        "cozum": [
          "Kişilerin ve açık çağrıların hat bazında canlı durumunu gösteren bir ekran yaptım",
          "Ekip şeması ve vardiya bilgisini aynı ekranda birleştirdim"
        ],
        "sonuc": "Kim nerede, hangi iş bekliyor; tek bakışta görülüyor."
      },
      {
        "resim": "img/saha/7.webp",
        "baslik": "Bakım analizi",
        "aciklama": "MTTR (ortalama onarım süresi) ve MTBF (arızalar arası süre) hesaplarını ekledim; Tekrarlayan arızaları ve en çok duran makineleri listeleyen analiz ekranları yaptım",
        "alt": "MTTR, MTBF ve tekrarlayan arızalar",
        "soru": "Bakım kararları sezgiyle veriliyordu; hangi makinenin sık arızalandığı ya da arızaların ne kadar sürede giderildiği ölçülmüyordu.",
        "cozum": [
          "MTTR (ortalama onarım süresi) ve MTBF (arızalar arası süre) hesaplarını ekledim",
          "Tekrarlayan arızaları ve en çok duran makineleri listeleyen analiz ekranları yaptım"
        ],
        "sonuc": "Bakım bütçesi ve önleyici bakım planı veriyle şekilleniyor."
      }
    ]
  },
  {
    "id": "mola",
    "no": "07",
    "kategori": "İK Analitiği",
    "canli": true,
    "baslik": "Mola ve Aşım Takip Sistemi",
    "ozet": "PDKS kayıtlarından mola süreleri ve aşımlar kişi kişi otomatik çıkarılıyor.",
    "sorun": "Personelin mola süreleri ve aşımları turnike kayıtlarından elle inceleniyor; kişi, görev ve grup bazında karşılaştırma yapılamıyordu.",
    "etki": "Mola aşımları ve anomaliler otomatik işaretleniyor; vardiya, görev ve grup bazında karşılaştırma yapılabiliyor.",
    "etiketler": [
      ".NET 10",
      "ASP.NET Core",
      "SQL Server",
      "PDKS Entegrasyonu",
      "Grafik Analiz"
    ],
    "kapak": "../images/card-mola.webp",
    "adimlar": [
      {
        "resim": "img/mola/1.webp",
        "baslik": "Mola ve aşım takibi",
        "aciklama": "PDKS giriş-çıkış kayıtlarından her kişinin çalışma ve mola süresini otomatik hesapladım; İzin verilen mola süresini aşanları ayırıp toplam aşımı gösterdim",
        "alt": "PDKS kayıtlarından mola süreleri ve aşımlar",
        "soru": "Personelin mola süreleri turnike (PDKS) kayıtlarında vardı ama yüzlerce kişinin giriş-çıkışını tek tek inceleyip kimin molayı aştığını bulmak saatler sürüyordu.",
        "cozum": [
          "PDKS giriş-çıkış kayıtlarından her kişinin çalışma ve mola süresini otomatik hesapladım",
          "İzin verilen mola süresini aşanları ayırıp toplam aşımı gösterdim"
        ],
        "sonuc": "Saatler süren inceleme birkaç saniyeye indi."
      },
      {
        "resim": "img/mola/2.webp",
        "baslik": "Kişi bazında mola analizi",
        "aciklama": "Çalışma, mola, izin ve aşım sürelerini kişi kişi tek tabloda topladım; Çift okutmaları ve grup ortalamasından belirgin uzun molaları anomali olarak işaretledim; Özet ve detaylı Excel çıktısı ekledim",
        "alt": "Çalışma, mola, izin ve aşım tek tabloda",
        "soru": "Ham kayıtlarda hatalar da vardı: aynı kartın iki kez okutulması ya da olağandışı uzun molalar, aşım hesabını bozuyordu.",
        "cozum": [
          "Çalışma, mola, izin ve aşım sürelerini kişi kişi tek tabloda topladım",
          "Çift okutmaları ve grup ortalamasından belirgin uzun molaları anomali olarak işaretledim",
          "Özet ve detaylı Excel çıktısı ekledim"
        ],
        "sonuc": "Gerçek aşım ile kayıt hatası birbirinden ayrılıyor; karar doğru veriyle veriliyor."
      },
      {
        "resim": "img/mola/3.webp",
        "baslik": "Kişi hareketleri",
        "aciklama": "Kişinin gün içindeki giriş-çıkışlarını zaman çizelgesinde gösterdim; Toplam çalışma, mola, izin verilen süre ve aşımı aynı pencerede özetledim",
        "alt": "Giriş-çıkış saatleri ve mola aşımı kişi kişi",
        "soru": "Bir kişinin aşımı konuşulurken \"ne zaman çıktı, ne zaman döndü?\" sorusu ham kayıtlardan cevaplanamıyordu.",
        "cozum": [
          "Kişinin gün içindeki giriş-çıkışlarını zaman çizelgesinde gösterdim",
          "Toplam çalışma, mola, izin verilen süre ve aşımı aynı pencerede özetledim"
        ],
        "sonuc": "Aşımın ne zaman olduğu tek bakışta görülüyor; konuşma veriyle yapılıyor."
      },
      {
        "resim": "img/mola/4.webp",
        "baslik": "Grafiklerle mola dağılımı",
        "aciklama": "Vardiya, saat ve görev bazında aşım dağılımını gösteren grafikler yaptım",
        "alt": "Vardiya, saat ve görev bazında aşım dağılımı",
        "soru": "Aşımların belirli vardiyalarda ya da saatlerde yoğunlaşıp yoğunlaşmadığı bilinmiyordu.",
        "cozum": [
          "Vardiya, saat ve görev bazında aşım dağılımını gösteren grafikler yaptım"
        ],
        "sonuc": "Sorunun hangi vardiyada, hangi saatte büyüdüğü görülüyor; önlem doğru yere alınıyor."
      },
      {
        "resim": "img/mola/5.webp",
        "baslik": "Görev ve grup analizi",
        "aciklama": "Görevlere ve gruplara göre mola ortalamalarını yan yana karşılaştıran ekranlar yaptım",
        "alt": "Görevlere ve gruplara göre mola ortalamaları",
        "soru": "Farklı görevlerdeki ve gruplardaki personelin mola alışkanlıkları karşılaştırılamıyordu.",
        "cozum": [
          "Görevlere ve gruplara göre mola ortalamalarını yan yana karşılaştıran ekranlar yaptım"
        ],
        "sonuc": "Mola düzeni grup bazında planlanabiliyor."
      }
    ]
  },
  {
    "id": "elektrik",
    "no": "08",
    "kategori": "Enerji · Otomasyon",
    "canli": true,
    "baslik": "Elektrik PTF ve YEKDEM Takip Sistemi",
    "ozet": "Elektrik piyasası fiyatları her gün otomatik toplanıyor, raporlanıyor ve e-postayla gönderiliyor.",
    "sorun": "Saatlik PTF ve aylık YEKDEM fiyatları elle takip ediliyor; günlük ve aylık birim fiyat hesabı tablolarda elle yapılıyordu.",
    "etki": "Ertesi günün fiyatları her gün otomatik olarak ilgililere gidiyor; günlük ve aylık raporlar tek ekranda.",
    "etiketler": [
      ".NET 10",
      "ASP.NET Core",
      "EPİAŞ Verisi",
      "SQL Server",
      "Otomatik E-posta"
    ],
    "kapak": "../images/card-elektrik.webp",
    "adimlar": [
      {
        "resim": "img/elektrik/1.webp",
        "baslik": "PTF ve YEKDEM takibi",
        "aciklama": "EPİAŞ'tan saatlik PTF fiyatlarını her gün otomatik çeken bir servis geliştirdim; Fiyatları, raporları ve e-posta gönderimini tek uygulamada topladım",
        "alt": "Günlük fiyatlar, raporlar ve otomatik e-posta",
        "soru": "Elektrik maliyeti her gün değişen piyasa fiyatına (PTF) bağlı. Fiyatlar her gün EPİAŞ'tan elle bakılıp tabloya yazılıyordu; bir gün atlandığında rapor eksik kalıyordu.",
        "cozum": [
          "EPİAŞ'tan saatlik PTF fiyatlarını her gün otomatik çeken bir servis geliştirdim",
          "Fiyatları, raporları ve e-posta gönderimini tek uygulamada topladım"
        ],
        "sonuc": "Fiyat takibi kimseye bağlı değil; her gün kendiliğinden yapılıyor."
      },
      {
        "resim": "img/elektrik/2.webp",
        "baslik": "Günlük ve aylık raporlar",
        "aciklama": "PTF, YEKDEM ve toplam birim fiyatı gün gün tek tabloda gösteren günlük raporu yaptım; Ay sonunda aylık raporun kendiliğinden hazırlanmasını sağladım",
        "alt": "PTF, YEKDEM ve toplam birim fiyat tek tabloda",
        "soru": "Birim fiyat; PTF, YEKDEM ve diğer bileşenlerden hesaplanıyor. Bu hesap her ay elle yapılıyor, hata riski taşıyordu.",
        "cozum": [
          "PTF, YEKDEM ve toplam birim fiyatı gün gün tek tabloda gösteren günlük raporu yaptım",
          "Ay sonunda aylık raporun kendiliğinden hazırlanmasını sağladım"
        ],
        "sonuc": "Aylık maliyet hesabı elle değil, sistemde ve hatasız."
      },
      {
        "resim": "img/elektrik/3.webp",
        "baslik": "YEKDEM değerleri",
        "aciklama": "Aylık YEKDEM fiyatlarını ve değişiklik geçmişini tutan bir ekran yaptım; Hesapların her zaman güncel YEKDEM değeriyle yapılmasını sağladım",
        "alt": "Aylık YEKDEM fiyatları ve değişiklik geçmişi",
        "soru": "YEKDEM bedeli her ay açıklanıyor ve geçmiş ayların değeri sonradan güncellenebiliyor; hangi değerin kullanıldığı takip edilemiyordu.",
        "cozum": [
          "Aylık YEKDEM fiyatlarını ve değişiklik geçmişini tutan bir ekran yaptım",
          "Hesapların her zaman güncel YEKDEM değeriyle yapılmasını sağladım"
        ],
        "sonuc": "Hangi ay hangi değerin kullanıldığı her zaman belli."
      },
      {
        "resim": "img/elektrik/4.webp",
        "baslik": "Otomatik e-posta raporu",
        "aciklama": "Ertesi günün fiyatları açıklanınca raporu hazırlayıp ilgililere e-postayla gönderen otomatik bir akış kurdum; E-postayı saatlik fiyatları ve özetiyle okunur bir tablo halinde tasarladım",
        "alt": "Ertesi günün fiyatları her gün ilgililere gider",
        "soru": "Ertesi günün fiyatları öğleden sonra açıklanıyor; satın alma ve üretim planlaması bu bilgiyi beklerken kimse hatırlatmıyordu.",
        "cozum": [
          "Ertesi günün fiyatları açıklanınca raporu hazırlayıp ilgililere e-postayla gönderen otomatik bir akış kurdum",
          "E-postayı saatlik fiyatları ve özetiyle okunur bir tablo halinde tasarladım"
        ],
        "sonuc": "Rapor her gün kendiliğinden geliyor; plan fiyat bilinerek yapılıyor."
      },
      {
        "resim": "img/elektrik/5.webp",
        "baslik": "Mail geçmişi ve ayarlar",
        "aciklama": "Her gönderimin durumunu kaydeden bir mail geçmişi ekranı yaptım; Alıcıları ve gönderim ayarlarını panelden yönetilebilir hale getirdim",
        "alt": "Gönderim durumu ve alıcılar tek yerde",
        "soru": "E-postanın gidip gitmediği, kime gittiği bilinmiyordu; alıcı listesini değiştirmek için koda dokunmak gerekiyordu.",
        "cozum": [
          "Her gönderimin durumunu kaydeden bir mail geçmişi ekranı yaptım",
          "Alıcıları ve gönderim ayarlarını panelden yönetilebilir hale getirdim"
        ],
        "sonuc": "Gönderim kayıtlı ve kontrol edilebilir; ayar değişikliği için yazılımcıya gerek yok."
      }
    ]
  },
  {
    "id": "yetkinlik",
    "no": "09",
    "kategori": "Web Uygulaması",
    "canli": true,
    "baslik": "Personel Yetkinlik (Polivalans) Matrisi",
    "ozet": "Personelin hangi makinede ne seviyede yetkin olduğu tek ekranda.",
    "sorun": "Çoklu yetkinlik bilgisi makrolu bir Excel dosyasında tutuluyordu.",
    "etki": "Yetkinlik bilgisi web üzerinden güncel ve erişilebilir; eğitim ihtiyacı veriyle planlanıyor.",
    "etiketler": [
      ".NET 10",
      "ASP.NET Core",
      "SQL Server",
      "Dapper",
      "Excel"
    ],
    "kapak": "../images/card-yetkinlik.webp",
    "adimlar": [
      {
        "resim": "img/yetkinlik/1.webp",
        "baslik": "Personel yetkinlik matrisi",
        "aciklama": "Excel'deki matrisi web uygulamasına taşıdım; bölüm bazında (hazırlama, hat, paketleme) personel × makine matrisi; Mevcut Excel'i içe aktarma ve aynı biçimde dışa aktarma ekledim; ekip alıştığı formattan kopmadan geçiş yaptı",
        "alt": "Kim hangi makinede ne seviyede, tek ekranda",
        "soru": "Personelin hangi makinede ne kadar yetkin olduğu, makrolu ve tek kişinin güncelleyebildiği bir Excel dosyasında duruyordu. Bir operatör izne çıktığında yerine kimin geçeceği bilinmiyordu.",
        "cozum": [
          "Excel'deki matrisi web uygulamasına taşıdım; bölüm bazında (hazırlama, hat, paketleme) personel × makine matrisi",
          "Mevcut Excel'i içe aktarma ve aynı biçimde dışa aktarma ekledim; ekip alıştığı formattan kopmadan geçiş yaptı"
        ],
        "sonuc": "Yetkinlik bilgisi tek yerde, güncel ve herkesin erişebileceği şekilde."
      },
      {
        "resim": "img/yetkinlik/2.webp",
        "baslik": "Kişi bazında yetkinlikler",
        "aciklama": "Kişi bazında ortalama puanı, durumu ve makine makine seviyeleri gösteren bir ekran yaptım; Kişinin kaç makinede yedek olabildiğini otomatik hesapladım",
        "alt": "Ortalama puan, durum ve makine seviyeleri",
        "soru": "Bir kişinin güçlü ve zayıf olduğu makineler, satırlar arasında kayboluyordu.",
        "cozum": [
          "Kişi bazında ortalama puanı, durumu ve makine makine seviyeleri gösteren bir ekran yaptım",
          "Kişinin kaç makinede yedek olabildiğini otomatik hesapladım"
        ],
        "sonuc": "Kimin nerede güçlü olduğu, kimin desteğe ihtiyacı olduğu tek bakışta."
      },
      {
        "resim": "img/yetkinlik/3.webp",
        "baslik": "Eğitim ihtiyacı analizi",
        "aciklama": "Yedeği eksik makineleri otomatik bulan bir analiz yazdım; Hangi kişinin hangi makinede eğitilmesi gerektiğini öneren eğitim ihtiyacı listesini çıkardım",
        "alt": "Yedeği eksik makineler ve eğitilecek kişiler",
        "soru": "Hangi makinede yeterince yedek personel olmadığı ancak sorun çıktığında anlaşılıyordu; eğitim planı tahmine dayanıyordu.",
        "cozum": [
          "Yedeği eksik makineleri otomatik bulan bir analiz yazdım",
          "Hangi kişinin hangi makinede eğitilmesi gerektiğini öneren eğitim ihtiyacı listesini çıkardım"
        ],
        "sonuc": "Eğitim planı veriyle yapılıyor; tek kişiye bağlı makine kalmıyor."
      },
      {
        "resim": "img/yetkinlik/4.webp",
        "baslik": "Kişi değerlendirme",
        "aciklama": "Kriter kriter, 0–4 seviyeyle değerlendirme yapılan bir form hazırladım; Değerlendirmenin matrise anında yansımasını ve PDF çıktısı alınmasını sağladım; Erişimi platformun tek oturumuyla güvenli hale getirdim",
        "alt": "Kriter kriter, 0–4 seviyeyle değerlendirme",
        "soru": "Değerlendirmeler kâğıt formla yapılıyor, sonra Excel'e elle aktarılıyordu.",
        "cozum": [
          "Kriter kriter, 0–4 seviyeyle değerlendirme yapılan bir form hazırladım",
          "Değerlendirmenin matrise anında yansımasını ve PDF çıktısı alınmasını sağladım",
          "Erişimi platformun tek oturumuyla güvenli hale getirdim"
        ],
        "sonuc": "Değerlendirme dakikalar içinde bitiyor, sonuç anında matriste."
      }
    ]
  },
  {
    "id": "tubitak",
    "no": "10",
    "kategori": "Derin Öğrenme · TÜBİTAK",
    "canli": false,
    "baslik": "Yüz Tanıma ve Biyometrik Doğrulama Sistemi",
    "ozet": "Yüz tanıma modellerini karşılaştırıp en doğru mimariyi belirleyen TÜBİTAK araştırma projesi.",
    "sorun": "Eğitim ortamlarında devam-devamsızlık takibini otomatikleştirmek için en doğru yüz tespiti ve tanıma mimarisinin belirlenmesi gerekiyordu.",
    "etki": "Optimum mimari belirlenerek biyometrik doğrulama performansı en üst seviyeye çıkarıldı.",
    "etiketler": [
      "PyTorch",
      "MTCNN",
      "ResNet50",
      "Biyometrik Doğrulama",
      "Model Benchmark",
      "Bi-LSTM"
    ],
    "kapak": "../images/card1.webp",
    "adimlar": [
      {
        "resim": "img/tubitak/1.webp",
        "baslik": "Modelleri karşılaştırmalı test",
        "alt": "Dört mimari, aynı veri ve aynı koşullar",
        "aciklama": "MTCNN, ResNet50 ve benzeri yüz tespiti ve tanıma mimarilerini aynı veri seti ve aynı koşullarla test ettim; Doğruluk ve hız ölçütlerini yan yana koyan kapsamlı bir benchmark çalışması hazırladım",
        "soru": "Yüz tespiti ve tanıma için onlarca hazır model var; her biri kendi makalesinde en iyi görünüyor. Gerçek bir sınıf ortamında hangisinin daha doğru ve daha hızlı çalışacağı bilinmiyordu.",
        "cozum": [
          "MTCNN, ResNet50 ve benzeri yüz tespiti ve tanıma mimarilerini aynı veri seti ve aynı koşullarla test ettim",
          "Doğruluk ve hız ölçütlerini yan yana koyan kapsamlı bir benchmark çalışması hazırladım"
        ],
        "sonuc": "Model seçimi varsayıma değil, aynı koşullarda yapılmış ölçüme dayanıyor."
      },
      {
        "resim": "img/tubitak/2.webp",
        "baslik": "Biyometrik doğrulama hattı",
        "alt": "Yüzü bul, imzasını çıkar, kişiyi doğrula",
        "aciklama": "MTCNN ile görüntüdeki yüzleri tespit edip hizaladım; ResNet50 tabanlı öznitelik çıkarımıyla her yüzü sayısal bir imzaya dönüştürdüm; Bu imzaları karşılaştırarak kişiyi doğrulayan biyometrik akışı kurguladım",
        "soru": "Kameradaki yüzü bulmak tek başına yetmiyor; açı, ışık ve ifade değiştiğinde de aynı kişiyi güvenilir şekilde tanımak gerekiyordu.",
        "cozum": [
          "MTCNN ile görüntüdeki yüzleri tespit edip hizaladım",
          "ResNet50 tabanlı öznitelik çıkarımıyla her yüzü sayısal bir imzaya dönüştürdüm",
          "Bu imzaları karşılaştırarak kişiyi doğrulayan biyometrik akışı kurguladım"
        ],
        "sonuc": "Uçtan uca çalışan bir yüz tanıma ve doğrulama hattı ortaya çıktı."
      },
      {
        "resim": "img/tubitak/3.webp",
        "baslik": "Optimum mimarinin seçimi",
        "alt": "Doğruluk ile hız arasındaki denge",
        "aciklama": "Benchmark sonuçlarını doğruluk ve çalışma hızı açısından birlikte değerlendirdim; Devam-devamsızlık takibi senaryosuna en uygun mimariyi belirledim",
        "soru": "En doğru model her zaman en kullanışlı model değil; devam takibi gibi gerçek zamanlı bir işte yavaş bir model pratikte işe yaramıyordu.",
        "cozum": [
          "Benchmark sonuçlarını doğruluk ve çalışma hızı açısından birlikte değerlendirdim",
          "Devam-devamsızlık takibi senaryosuna en uygun mimariyi belirledim"
        ],
        "sonuc": "Biyometrik doğrulama performansı, kullanım senaryosuna uygun en iyi seviyeye çıkarıldı."
      },
      {
        "resim": "img/tubitak/4.webp",
        "baslik": "Satış trendi tahmini",
        "alt": "Bi-LSTM ile zaman serisi tahmini",
        "aciklama": "Bi-LSTM modelleriyle geçmiş satış verisinden trend tahmini yaptım; Zaman serisi verisini model için hazırlayıp sonuçları değerlendirdim",
        "soru": "Proje kapsamında görüntü dışındaki veriler için de geleceğe dönük tahmin ihtiyacı vardı.",
        "cozum": [
          "Bi-LSTM modelleriyle geçmiş satış verisinden trend tahmini yaptım",
          "Zaman serisi verisini model için hazırlayıp sonuçları değerlendirdim"
        ],
        "sonuc": "Derin öğrenme deneyimim görüntünün yanında zaman serisi tahminine de genişledi."
      }
    ]
  },
  {
    "id": "visionpro",
    "no": "11",
    "kategori": "Bilgisayarlı Görü",
    "canli": true,
    "baslik": "Derin Öğrenme Tabanlı Görsel Kalite Kontrol Sistemi",
    "ozet": "Hatalı ürün, insan kontrolüne gerek kalmadan hattan ayrılıyor.",
    "sorun": "Yüksek hızlı üretim hatlarında manuel kontrol, hatalı ürünlerin gözden kaçması gibi kalite riskleri taşıyordu.",
    "etki": "~%92 tespit başarımı. Hatalı ürünler insan kontrolüne gerek kalmadan ayrıştırılıyor.",
    "etiketler": [
      "YOLO",
      "OpenCV",
      "PaddleOCR",
      "ONNX Runtime",
      "SICK Kamera",
      "PLC Entegrasyonu",
      ".NET 10",
      "SQL Server"
    ],
    "kapak": "../images/card5.webp",
    "adimlar": [
      {
        "resim": "img/visionpro/1.webp",
        "baslik": "Yapay zekâlı kalite kontrol",
        "aciklama": "SICK endüstriyel kameralardan gelen görüntüyü gerçek zamanlı işleyen bir görüntü işleme hattı kurdum; İnkjet, ürün adı ve barkod kontrolünü tek bir karar mekanizmasında birleştirdim: paket ya OK ya RET; Kamera bağlantısı koptuğunda sistemin kendi kendine yeniden bağlanmasını sağladım; hat durmadan çalışıyor",
        "alt": "İnkjet, ürün adı ve barkod kameradan kontrol edilir",
        "soru": "Paketleme hattı saniyede birden fazla ürün geçiriyor. Bir operatörün her paketin baskısına, etiketine ve barkoduna gün boyu aynı dikkatle bakması mümkün değil; gözden kaçan tek bir hatalı paket müşteriye kadar gidebiliyor.",
        "cozum": [
          "SICK endüstriyel kameralardan gelen görüntüyü gerçek zamanlı işleyen bir görüntü işleme hattı kurdum",
          "İnkjet, ürün adı ve barkod kontrolünü tek bir karar mekanizmasında birleştirdim: paket ya OK ya RET",
          "Kamera bağlantısı koptuğunda sistemin kendi kendine yeniden bağlanmasını sağladım; hat durmadan çalışıyor"
        ],
        "sonuc": "Kalite kontrol artık insan dikkatine bağlı değil; her paket aynı titizlikle kontrol ediliyor."
      },
      {
        "resim": "img/visionpro/2.webp",
        "baslik": "İnkjet baskı kontrolü",
        "aciklama": "Baskının varlığını ve okunabilirliğini tespit eden YOLO tabanlı bir model eğittim, ONNX Runtime ile hatta çalıştırdım; Model kararını Beckhoff PLC'ye bağladım: baskısız paket insan müdahalesi olmadan hattan ayrılıyor",
        "alt": "Baskısı olmayan paket kamerada yakalanır, ayrılır",
        "soru": "Paketin üzerindeki inkjet baskısı (son kullanma tarihi, parti numarası) bazen hiç çıkmıyor ya da silik çıkıyor. Baskısız paket yasal olarak satılamıyor ama hattın hızında bunu gözle yakalamak çok zor.",
        "cozum": [
          "Baskının varlığını ve okunabilirliğini tespit eden YOLO tabanlı bir model eğittim, ONNX Runtime ile hatta çalıştırdım",
          "Model kararını Beckhoff PLC'ye bağladım: baskısız paket insan müdahalesi olmadan hattan ayrılıyor"
        ],
        "sonuc": "Saha koşullarında yaklaşık %92 tespit başarımı; baskısız paket müşteriye gitmiyor."
      },
      {
        "resim": "img/visionpro/3.webp",
        "baslik": "Ürün adını kameradan okuma",
        "aciklama": "PaddleOCR ile paket üzerindeki ürün adını ve markayı kameradan okuttum; Okunan adı o an hatta üretilmesi gereken ürünle karşılaştırdım; uyuşmazlık anında işaretleniyor; Ürün okumalarını ayrı bir sekmede, geçmişiyle birlikte izlenebilir hale getirdim",
        "alt": "Paket üzerindeki ürün adı otomatik okunur",
        "soru": "Aynı hatta farklı ürünler paketleniyor. Yanlış etiketli bir paket (örneğin piliç dönerin kutusunda başka bir ürünün adı) hem müşteri şikâyeti hem de geri çağırma riski demek.",
        "cozum": [
          "PaddleOCR ile paket üzerindeki ürün adını ve markayı kameradan okuttum",
          "Okunan adı o an hatta üretilmesi gereken ürünle karşılaştırdım; uyuşmazlık anında işaretleniyor",
          "Ürün okumalarını ayrı bir sekmede, geçmişiyle birlikte izlenebilir hale getirdim"
        ],
        "sonuc": "Etiket karışıklığı hat üzerinde, ürün sevk edilmeden yakalanıyor."
      },
      {
        "resim": "img/visionpro/4.webp",
        "baslik": "Barkod okuma ve kayıt",
        "aciklama": "Her paketin barkodunu kameradan okuyup sonucuyla birlikte veritabanına yazdım; Barkod geçmişini tarih, hat ve sonuca göre aranabilir ve filtrelenebilir yaptım",
        "alt": "Her paketin barkodu okunur, geçmişe yazılır",
        "soru": "Bir paketle ilgili sorun çıktığında \"bu paket ne zaman, hangi hattan geçti?\" sorusunun cevabı yoktu; izlenebilirlik kâğıt kayıtlara kalıyordu.",
        "cozum": [
          "Her paketin barkodunu kameradan okuyup sonucuyla birlikte veritabanına yazdım",
          "Barkod geçmişini tarih, hat ve sonuca göre aranabilir ve filtrelenebilir yaptım"
        ],
        "sonuc": "Herhangi bir paketin hattan geçiş kaydı saniyeler içinde bulunabiliyor."
      },
      {
        "resim": "img/visionpro/5.webp",
        "baslik": "Kalite oranı ve üretim",
        "aciklama": "Vardiya ve gün bazında inkjetli / inkjetsiz paket sayılarını ve kalite oranını gösteren canlı bir panel yaptım; Analiz ekranlarında oranların zaman içindeki değişimini gösterdim; sorunun hangi vardiyada yoğunlaştığı görülüyor",
        "alt": "Vardiya ve gün bazında inkjetli / inkjetsiz paketler",
        "soru": "Kalite ekibi hangi vardiyada, hangi gün ne kadar hatalı paket çıktığını bilmek istiyordu; bu sayılar elle tutuluyor ve gecikmeli geliyordu.",
        "cozum": [
          "Vardiya ve gün bazında inkjetli / inkjetsiz paket sayılarını ve kalite oranını gösteren canlı bir panel yaptım",
          "Analiz ekranlarında oranların zaman içindeki değişimini gösterdim; sorunun hangi vardiyada yoğunlaştığı görülüyor"
        ],
        "sonuc": "Kalite verisi gün sonunu beklemeden, anlık ve sayıyla konuşuluyor."
      }
    ]
  },
  {
    "id": "urun",
    "no": "12",
    "kategori": "Bilgisayarlı Görü",
    "canli": true,
    "baslik": "Gerçek Zamanlı Nesne Takibi, Görsel Analitik ve Süreç Takip Platformu",
    "ozet": "Kamera, hattan geçen ürünü tanıyor, takip ediyor ve süreç sürelerini anlık ölçüyor.",
    "sorun": "Üretim akışında otomatik izlenebilirlik ve görünürlük yoktu; hangi ürünün ne zaman ve ne kadar süre üretildiği elle tutuluyordu.",
    "etki": "Saha koşullarında ~%88 tespit doğruluğu; üretim akışı uçtan uca izlenebilir hale geldi.",
    "etiketler": [
      "YOLO",
      "OpenCV",
      "Norfair",
      "RTSP",
      "ONNX Runtime",
      ".NET 10",
      "SQL Server"
    ],
    "kapak": "../images/card-takip.webp",
    "adimlar": [
      {
        "resim": "img/urun/1.webp",
        "baslik": "Kamerayla ürün tespiti ve takibi",
        "aciklama": "Canlı RTSP kamera akışlarında 13 ürün kategorisini YOLO ile tespit eden bir model kurdum; Norfair ile ürünleri kareden kareye takip ettim; her ürün tek bir kayıt olarak sayılıyor; Geçiş, bekleme ve döngü sürelerini anlık ölçtüm",
        "alt": "Hattan geçen ürün canlı tanınır, süreler ölçülür",
        "soru": "Hangi ürünün ne zaman ve ne kadar sürede üretildiği elle tutuluyordu. Operatör yoğunken kayıt atlanıyor, üretim akışı görünmez kalıyordu.",
        "cozum": [
          "Canlı RTSP kamera akışlarında 13 ürün kategorisini YOLO ile tespit eden bir model kurdum",
          "Norfair ile ürünleri kareden kareye takip ettim; her ürün tek bir kayıt olarak sayılıyor",
          "Geçiş, bekleme ve döngü sürelerini anlık ölçtüm"
        ],
        "sonuc": "Üretim akışı kendiliğinden kayıt altına alınıyor; saha koşullarında yaklaşık %88 doğruluk."
      },
      {
        "resim": "img/urun/2.webp",
        "baslik": "Canlı kamerada ürün tespiti",
        "aciklama": "Ürünleri canlı görüntüde kutularla işaretleyip hattaki aktif ürünü ekranda gösterdim; Birkaç saniyelik tespitleri oylamaya sokan bir mekanizma yazdım; kısa süreli yanlış tespitler eleniyor",
        "alt": "Ürün kutularla işaretlenir, aktif ürün anlık görülür",
        "soru": "Kamera tek bir karede yanlış ürün görebiliyor; bu kısa hatalar rapora girerse ürün değişimi yanlış kaydediliyordu.",
        "cozum": [
          "Ürünleri canlı görüntüde kutularla işaretleyip hattaki aktif ürünü ekranda gösterdim",
          "Birkaç saniyelik tespitleri oylamaya sokan bir mekanizma yazdım; kısa süreli yanlış tespitler eleniyor"
        ],
        "sonuc": "Ürün değişimi gerçekten olduğunda kaydediliyor, tek karelik hatalar sayılmıyor."
      },
      {
        "resim": "img/urun/3.webp",
        "baslik": "Günlük üretim raporu",
        "aciklama": "Ürün, başlangıç-bitiş saati, süre ve vardiya bilgisiyle günlük üretim raporunu otomatik oluşturdum; Üretim verisini OEE sistemine otomatik aktardım; aynı veri iki kez girilmiyor",
        "alt": "Ürün, başlangıç-bitiş, süre ve vardiya bilgisiyle",
        "soru": "Vardiya sonunda \"bugün hangi ürünü ne kadar süre ürettik?\" sorusu el yazısı formlarla cevaplanıyordu.",
        "cozum": [
          "Ürün, başlangıç-bitiş saati, süre ve vardiya bilgisiyle günlük üretim raporunu otomatik oluşturdum",
          "Üretim verisini OEE sistemine otomatik aktardım; aynı veri iki kez girilmiyor"
        ],
        "sonuc": "Rapor vardiya biter bitmez hazır, OEE hesabı güncel veriyle yapılıyor."
      },
      {
        "resim": "img/urun/4.webp",
        "baslik": "Kanıt fotoğrafıyla izlenebilirlik",
        "aciklama": "Her ürün değişiminde kameradan kanıt fotoğrafı alıp kayda bağladım; Kayıtları fotoğrafıyla birlikte geriye dönük incelenebilir yaptım",
        "alt": "Her kaydın kameradan alınmış fotoğrafı",
        "soru": "Bir kayıt sorgulandığında \"gerçekten bu ürün mü üretildi?\" sorusunu doğrulayacak bir kanıt yoktu.",
        "cozum": [
          "Her ürün değişiminde kameradan kanıt fotoğrafı alıp kayda bağladım",
          "Kayıtları fotoğrafıyla birlikte geriye dönük incelenebilir yaptım"
        ],
        "sonuc": "Her kaydın arkasında bir fotoğraf var; izlenebilirlik uçtan uca."
      }
    ]
  },
  {
    "id": "lojistik",
    "no": "13",
    "kategori": "Bilgisayarlı Görü · OCR",
    "canli": true,
    "baslik": "Palet ve Tır Takibi",
    "ozet": "Tırlar, rampalar ve bekleyen paletler kameralardan otomatik takipte.",
    "sorun": "Tır giriş-çıkışları, rampa yüklemeleri ve sahada bekleyen paletler elle takip ediliyor; bekleme süreleri izlenemiyor, lojistikte gecikmeler oluşuyordu.",
    "etki": "Gece, yağmur, far ışığı fark etmiyor: plakalar otomatik okunuyor; palet, rampa ve tır bekleme süreleri anlık izleniyor.",
    "etiketler": [
      "YOLO",
      "FastOCR",
      "OpenCV",
      "Görüntü İşleme",
      "Python"
    ],
    "kapak": "../images/card6.webp",
    "adimlar": [
      {
        "resim": "img/lojistik/1.webp",
        "baslik": "Kamerayla palet ve rampa takibi",
        "aciklama": "Kameralardan gelen palet, rampa ve plaka verisini tek bir ekranda birleştirdim; Alan alan ve rampa rampa durumu canlı gösteren bir sevkiyat paneli tasarladım",
        "alt": "Üretim alanları, rampalar ve plakalar canlı",
        "soru": "Sahada üretim alanları, rampalar ve kapıdan giren tırlar ayrı ayrı takip ediliyordu. \"Hangi rampada kim bekliyor, hangi alanda palet birikti?\" sorusunun tek bir cevabı yoktu.",
        "cozum": [
          "Kameralardan gelen palet, rampa ve plaka verisini tek bir ekranda birleştirdim",
          "Alan alan ve rampa rampa durumu canlı gösteren bir sevkiyat paneli tasarladım"
        ],
        "sonuc": "Lojistik ekibi sahanın tamamını tek ekrandan görüyor."
      },
      {
        "resim": "img/lojistik/2.webp",
        "baslik": "Canlı palet takibi",
        "aciklama": "Kamera görüntüsünde paletleri tespit edip alan bazında sayan bir model kullandım; Her paletin alanda kalma süresini ölçtüm; uzun bekleyen paletler öne çıkıyor",
        "alt": "Her alanda bekleyen palet ve bekleme süresi",
        "soru": "Üretimden çıkan paletler sevkiyat alanında bekliyor; ne kadar süredir beklediği bilinmeyen palet hem yer kaplıyor hem de soğuk zincir için risk oluşturuyordu.",
        "cozum": [
          "Kamera görüntüsünde paletleri tespit edip alan bazında sayan bir model kullandım",
          "Her paletin alanda kalma süresini ölçtüm; uzun bekleyen paletler öne çıkıyor"
        ],
        "sonuc": "Bekleyen palet gözden kaçmıyor; sevkiyat önceliği veriyle belirleniyor."
      },
      {
        "resim": "img/lojistik/3.webp",
        "baslik": "Rampa sinyalleri",
        "aciklama": "Rampa üzerindeki kırmızı / yeşil sinyali kameradan okuyarak yükleme başlangıcını ve bitişini otomatik yakaladım; Her yüklemenin süresini ve tırın rampada kalma süresini kaydettim; rampa doluluğu tek bakışta görülüyor",
        "alt": "Yükleme başlangıcı, bitişi ve rampada kalma süresi",
        "soru": "Rampalardaki yükleme süreleri elle not ediliyordu: yükleme ne zaman başladı, ne zaman bitti, tır rampada ne kadar kaldı? Bu bilgiler ya eksik ya da tahminiydi.",
        "cozum": [
          "Rampa üzerindeki kırmızı / yeşil sinyali kameradan okuyarak yükleme başlangıcını ve bitişini otomatik yakaladım",
          "Her yüklemenin süresini ve tırın rampada kalma süresini kaydettim; rampa doluluğu tek bakışta görülüyor"
        ],
        "sonuc": "Yükleme süreleri tahmin değil, ölçüm; darboğaz olan rampa hemen belli oluyor."
      },
      {
        "resim": "img/lojistik/4.webp",
        "baslik": "Plaka tanıma ile tır takibi",
        "aciklama": "Kameranın önünden geçen tırın plakasını YOLO ve FastOCR ile otomatik okuyan sistemi kurdum; kimsenin plaka yazmasına gerek kalmadı; Gece karanlığında, yağmurda ve far ışığı altında da okuyabilmesi için özel görüntü iyileştirme filtreleri geliştirdim; her plakayı Türkçe plaka formatına göre doğruladım; Giriş ve çıkışı eşleştirip her tırın sahada kalış süresini otomatik hesapladım",
        "alt": "Giriş, çıkış ve bekleme süresi kameradan",
        "soru": "Kapıdan geçen her tır elle kaydediliyordu; kayıt zaman alıyor, bir tırın sahada ne kadar beklediği (dwell time) bilinmiyordu.",
        "cozum": [
          "Kameranın önünden geçen tırın plakasını YOLO ve FastOCR ile otomatik okuyan sistemi kurdum; kimsenin plaka yazmasına gerek kalmadı",
          "Gece karanlığında, yağmurda ve far ışığı altında da okuyabilmesi için özel görüntü iyileştirme filtreleri geliştirdim; her plakayı Türkçe plaka formatına göre doğruladım",
          "Giriş ve çıkışı eşleştirip her tırın sahada kalış süresini otomatik hesapladım"
        ],
        "sonuc": "Tır kapıdan geçer, kayıt kendiliğinden oluşur: gece gündüz, her havada."
      }
    ]
  },
  {
    "id": "takip",
    "no": "14",
    "kategori": "Bilgisayarlı Görü",
    "canli": true,
    "baslik": "Kritik Alan Geçiş Kontrolü",
    "ozet": "Yanlış bölgeye geçen personeli kıyafetinden tanır, anında uyarır.",
    "sorun": "Üretimde her bölgenin kıyafet rengi farklı ve bölgeler arası geçiş hijyen açısından kritik. Yetkisiz geçişler yalnızca kamera kayıtlarından, çoğu zaman olaydan sonra fark ediliyordu.",
    "etki": "Yetkisiz geçiş, olduğu anda sesli ve ışıklı uyarıyla bildiriliyor; her geçiş fotoğrafı, saati ve bölgesiyle kayıt altında.",
    "etiketler": [
      "YOLO",
      "ByteTrack",
      "Raspberry Pi",
      "MQTT",
      "Flask",
      "Python"
    ],
    "kapak": "../images/card-kritik.webp",
    "adimlar": [
      {
        "resim": "img/takip/1.webp",
        "baslik": "Kıyafetten geçiş tespiti",
        "alt": "Kıyafet rengi bölgeye uymuyorsa sistem fark eder",
        "aciklama": "YOLO modellerini her kameranın kendi açısına göre eğittim; model kişiyi kıyafet rengiyle birlikte tanıyor; Her kamerada kontrollü bölgeyi çizdim; kişi takibiyle aynı kişinin tekrar tekrar sayılmasını önledim",
        "soru": "Hijyen kuralı net: bir bölgenin personeli, diğer bölgeye kendi kıyafetiyle geçemez. Ama dört ayrı geçiş noktasını gün boyu gözle izlemek mümkün değildi.",
        "cozum": [
          "YOLO modellerini her kameranın kendi açısına göre eğittim; model kişiyi kıyafet rengiyle birlikte tanıyor",
          "Her kamerada kontrollü bölgeyi çizdim; kişi takibiyle aynı kişinin tekrar tekrar sayılmasını önledim"
        ],
        "sonuc": "Yanlış kıyafetle yapılan geçiş, saniyeler içinde yakalanıyor."
      },
      {
        "resim": "img/takip/2.webp",
        "baslik": "Yetkisiz geçişte anlık uyarı",
        "alt": "Kontrollü bölgeye girişte ses ve ışık",
        "aciklama": "Sahaya Raspberry Pi tabanlı bir uyarı birimi kurdum; tespit anında MQTT üzerinden sinyal alıp ses ve ışığı çalıştırıyor; Her geçiş noktasını kendi uyarı çıkışına bağladım; uyarı doğru noktada veriliyor",
        "soru": "Tespit tek başına yetmiyordu; uyarının ekranda değil, geçişin yapıldığı yerde ve o anda verilmesi gerekiyordu.",
        "cozum": [
          "Sahaya Raspberry Pi tabanlı bir uyarı birimi kurdum; tespit anında MQTT üzerinden sinyal alıp ses ve ışığı çalıştırıyor",
          "Her geçiş noktasını kendi uyarı çıkışına bağladım; uyarı doğru noktada veriliyor"
        ],
        "sonuc": "Kişi kuralı ihlal ettiği anda uyarılıyor, geri dönüp düzeltebiliyor."
      },
      {
        "resim": "img/takip/3.webp",
        "baslik": "İhlal kayıtları ve canlı izleme",
        "alt": "Her geçiş fotoğrafı, saati ve bölgesiyle kayıtlı",
        "aciklama": "Her geçişi fotoğrafı, saati ve kamerasıyla otomatik kaydettim; Canlı görüntüyü, ihlal fotoğraflarını ve gündüz / gece karşılaştırmasını gösteren web panelini geliştirdim",
        "soru": "\"Dün gece kaç geçiş oldu, hangi noktada?\" sorusunun cevabı için saatlerce kamera kaydı izlemek gerekiyordu.",
        "cozum": [
          "Her geçişi fotoğrafı, saati ve kamerasıyla otomatik kaydettim",
          "Canlı görüntüyü, ihlal fotoğraflarını ve gündüz / gece karşılaştırmasını gösteren web panelini geliştirdim"
        ],
        "sonuc": "Saatlerce kayıt izlemek yerine tek ekrana bakmak yetiyor."
      }
    ]
  }
];
