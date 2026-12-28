window.STUDY_DATA = {
  "courses": [
    {
      "id": "algoritma",
      "title": "Algoritma ve Programlama",
      "subtitle": "Python En Baştan + Final Çalışma Defteri (Teorik & Uygulamalı): Değişkenler, Operatörler, if-elif-else, for/while, match-case, Listeler & Metotlar",
      "instructor": "Öğr. Gör. Hazal Sedef Erik · Tam Kapsam",
      "badge": "177 Soru · Sıfırdan İleriye",
      "color": "#6366f1",
      "icon": "code",
      "questionCount": 177
    },
    {
      "id": "ag",
      "title": "Bilgisayar Ağları (Ağ Sistemleri)",
      "subtitle": "Topolojiler, Donanım, Kablolama, Güvenlik, OSI/TCP-IP, Bulut ve IP/Alt Ağ",
      "instructor": "200 Final Çalışma Sorusu Tam Kapsam",
      "badge": "200 Orijinal Soru",
      "color": "#0ea5e9",
      "icon": "network",
      "questionCount": 200
    },
    {
      "id": "devre",
      "title": "Devreler ve Elektronik",
      "subtitle": "Hafta 9–13 · Paralel & Karma Devreler, Lojik Kapılar (AND, OR, NOT) ve Uygulamalar",
      "instructor": "Öğr. Gör. Kürşad Karagöl",
      "badge": "43 Soru · Simülatörlü",
      "color": "#f59e0b",
      "icon": "cpu",
      "questionCount": 43
    }
  ],
  "summaries": {
    "algoritma": [
      {
        "id": "alg-sum-01",
        "title": "0.1 Değişkenler, Veri Tipleri, print/input ve Tip Dönüşümleri",
        "tags": [
          "int/float/str/bool",
          "input()",
          "sep & end",
          "Tip Dönüşümü"
        ],
        "points": [
          "**Değişken Adlandırma Kuralları:** Harf veya `_` ile başlamalıdır (**rakamla başlayamaz**), boşluk ve `-` gibi operatörler içeremez, büyük/küçük harf duyarlıdır (`Sayi != sayi`) ve ayrılmış kelimeler (`if`, `for`, `while`, `class`) kullanılamaz.",
          "**Temel Veri Tipleri:** `int` (tam sayı: `42`), `float` (ondalıklı: `3.14`), `str` (metin: `'Python'`), `bool` (mantıksal: `True` / `False`).",
          "**`print()` ve `input()`:** `print(a, b, sep='-', end=' ')` argümanlar arasına `sep`, satır sonuna `end` koyar. **`input()` her zaman `str` döndürür!** `'5' + '3'` → `'53'`, `'Ha' * 3` → `'HaHaHa'`.",
          "**Tip Dönüşümü Tuzakları:** `int(3.9)` yuvarlamaz, **`3`** yapar. `int('3.14')` **`ValueError`** üretir (önce `float('3.14')` gerekir). `bool(0)` ve `bool('')` `False`'tur ama **`bool('0')` dolu bir string olduğu için `True` döndürür!**"
        ],
        "code": "x, y = 10, 20\nx, y = y, x  # Geçici değişkensiz takas (x=20, y=10)\nyas = int(input(\"Yaşınız: \"))\nprint(\"2026\", \"12\", \"25\", sep=\"-\")  # 2026-12-25"
      },
      {
        "id": "alg-sum-02",
        "title": "0.2 Aritmetik, Karşılaştırma ve Mantıksal Operatörler (and, or, not)",
        "tags": [
          "/, //, %, **",
          "İşlem Önceliği",
          "not > and > or"
        ],
        "points": [
          "**Bölme ve Üs Operatörleri:** `/` gerçek bölmedir (**her zaman `float` döner**: `10 / 2` → `5.0`). `//` tam bölmedir (`17 // 5` → `3`). `%` mod/kalan verir (`17 % 5` → `2`; çift kontrolü `n % 2 == 0`, birler basamağı `n % 10`). `**` üs alır ve sağdan sola çalışır (`2 ** 3 ** 2` → `2 ** 9 = 512`).",
          "**Aritmetik Öncelik:** Parantez `()` → Üs `**` → Çarpma/Bölme (`*`, `/`, `//`, `%`) → Toplama/Çıkarma (`+`, `-`).",
          "**Karşılaştırma:** `=` değer atar; `==` eşitliği sınar. `!=` eşit değildir. Python `0 <= puan <= 100` gibi zincirleme karşılaştırmayı destekler. `5 == '5'` farklı tipler olduğu için `False` üretir.",
          "**Mantıksal Operatör Önceliği:** **`not` → `and` → `or`**. Örneğin `True or False and False` ifadesinde önce `False and False` (`False`), sonra `True or False` (**`True`**) hesaplanır!"
        ],
        "code": "sayi = 479\nbirler = sayi % 10     # 9\nyuzler = sayi // 100   # 4\nprint(True or False and False)  # True (önce 'and' çalışır!)"
      },
      {
        "id": "alg-sum-03",
        "title": "0.3 Karar Yapıları (if-elif-else) ve Döngüler (for, range, while, break/continue)",
        "tags": [
          "if vs elif",
          "range()",
          "while",
          "break & continue"
        ],
        "points": [
          "**`if - elif - else` vs Bağımsız `if`:** `if-elif-else` zincirinde **yalnızca ilk doğru olan blok** çalışır ve zincirden çıkılır (not aralıkları en yüksekten küçüğe `>=90`, `>=80`, `>=70` sıralanmalıdır!). Art arda bağımsız `if` yazılırsa her biri ayrı ayrı kontrol edilir.",
          "**`range(baslangic, bitis, adim)`:** Bitiş değeri **asla dahil edilmez**! `range(5)` → `0,1,2,3,4`. Geriye sayarken adım negatif verilir: `range(10, 0, -2)` → `10, 8, 6, 4, 2`.",
          "**Biriktiriciler:** Toplam için döngü öncesi `toplam = 0`, çarpım/faktöriyel için **`carpim = 1`** tanımlanır.",
          "**`while`, `break` ve `continue`:** Tekrar sayısı önceden belli değilse `while kosul:` kullanılır. **`break`** döngüyü tamamen bitirir; **`continue`** o turdaki kalan satırları atlayıp sonraki tura geçer (**Dikkat:** `while` içinde `continue`'dan önce sayaç artırılmazsa sonsuz döngü oluşur!)."
        ],
        "code": "# 1'den n'e faktöriyel ve while ile basamak sayısı\nfaktoriyel = 1\nfor i in range(1, 6):\n    faktoriyel *= i  # 120\n\nsayi, basamak = 4582, 0\nwhile sayi > 0:\n    sayi //= 10\n    basamak += 1     # 4"
      },
      {
        "id": "alg-sum-1",
        "title": "1. match-case Karar Yapısı (Yaprak 04 · Python 3.10+)",
        "tags": [
          "match-case",
          "case _",
          "input() tuzağı"
        ],
        "points": [
          "`match deger:` incelenecek ifadeyi alır, `case secenek:` bloklarından **ilk eşleşeni** çalıştırır.",
          "C/Java'daki `switch-case` yapısından farklı olarak her blok sonunda **`break` yazılmaz**.",
          "`case _:` joker (varsayılan) seçenektir; hiçbir `case` eşleşmediğinde (`else` gibi) çalışır.",
          "Birden fazla değeri aynı bloğa bağlamak için `|` kullanılır: `case 'Cumartesi' | 'Pazar':`",
          "**Sınav Tuzağı:** `input()` her zaman `str` döndürür! Kullanıcı `2` yazarsa değer `'2'` olur (`case 2:` değil `case '2':` eşleşir ya da `int(input(...))` yapılmalıdır)."
        ],
        "code": "secim = input(\"Seçiminiz: \").strip()\nmatch secim:\n    case \"1\":\n        print(\"Yeni kayıt\")\n    case \"2\" | \"3\":\n        print(\"Listele / Ara\")\n    case \"0\":\n        print(\"Çıkış\")\n    case _:\n        print(\"Geçersiz seçim\")"
      },
      {
        "id": "alg-sum-2",
        "title": "2. Koleksiyonlar: list, tuple, set, dict",
        "tags": [
          "list",
          "tuple",
          "set",
          "dict",
          "indeksleme"
        ],
        "points": [
          "**`list` (Liste) `[70, 85, 70]`:** Sıralı, **değiştirilebilir (mutable)**, tekrarlı eleman içerebilir.",
          "**`tuple` (Demet) `(10, 25)`:** Sıralı, **değiştirilemez (immutable)**, sabit veri grupları (koordinat, haftanın günleri) için kullanılır. Eleman atamaya çalışmak `TypeError` üretir.",
          "**`set` (Küme) `{70, 85}`:** **Tekrarsız (benzersiz)** elemanlar, sırasızdır (indeksle erişilmez). **Dikkat:** `{}` boş sözlüktür; boş küme için **`set()`** yazılır!",
          "**`dict` (Sözlük) `{'kalem': 15}`:** Anahtar–değer (`key: value`) eşleşmesi; anahtarlar benzersizdir, değerler değiştirilebilir.",
          "**İndeks & Dilimleme:** İlk eleman `liste[0]`, son eleman `liste[-1]`. Dilimlemede `liste[1:3]` **1. ve 2. indeksi alır, 3. indeksi dahil etmez!**"
        ],
        "code": "meyveler = [\"elma\", \"muz\", \"armut\", \"kiraz\"]\nprint(meyveler[0])     # elma\nprint(meyveler[-1])    # kiraz\nprint(meyveler[1:3])   # ['muz', 'armut'] (3 dahil değil!)\n\nbenzersiz = set([\"Ada\", \"Ece\", \"Ada\"])  # {'Ada', 'Ece'}\nfiyatlar = {\"K01\": 15, \"D02\": 40}\nprint(fiyatlar.get(\"S03\", 0))           # Yoksa hata vermez, 0 döner"
      },
      {
        "id": "alg-sum-3",
        "title": "3. Koleksiyonlar Üzerinde Döngüler ve Hazır Fonksiyonlar",
        "tags": [
          "for",
          "enumerate",
          "items()",
          "İç içe döngü"
        ],
        "points": [
          "`for eleman in liste:` doğrudan elemanları sırayla verir.",
          "`for i, isim in enumerate(isimler, start=1):` hem sıra numarasını hem elemanı birlikte verir.",
          "Sözlükte `for k in sozluk:` yalnız anahtarları; `for k, v in sozluk.items():` anahtar ve değeri birlikte verir.",
          "Hazır fonksiyonlar: `len(notlar)` eleman sayısı, `sum(notlar)` toplam, `min(notlar)` en küçük, `max(notlar)` en büyük. Ortalama almadan önce `if len(notlar) > 0:` kontrolü sıfıra bölünme hatasını önler.",
          "**İç içe listelerde** (`[[60, 80], [40, 50]]`) her öğrencinin toplamını sıfırlayan `toplam = 0` satırı **dış döngünün içinde, iç döngüden önce** yer almalıdır."
        ],
        "code": "sinif = [[60, 80, 90], [40, 50, 75]]\nfor i, notlar in enumerate(sinif, start=1):\n    ortalama = sum(notlar) / len(notlar)\n    durum = \"Geçti\" if ortalama >= 60 else \"Kaldı\"\n    print(f\"{i}. Öğrenci: {ortalama:.2f} -> {durum}\")"
      },
      {
        "id": "alg-sum-4",
        "title": "4. String Metotları (Değiştirilemez / Immutable)",
        "tags": [
          "strip",
          "replace",
          "split/join",
          "find vs index",
          "isdigit"
        ],
        "points": [
          "**Kritik Kural:** Stringler **değiştirilemez**! `metin.upper()` orijinal `metin` değişkenini değiştirmez; sonucu saklamak için `metin = metin.upper()` atanmalıdır.",
          "**Harf dönüşümü:** `lower()`, `upper()`, `capitalize()` (sadece ilk harf büyük), `title()` (her kelimenin ilk harfi), `swapcase()`, `casefold()`.",
          "**Temizleme & Bölme:** `strip()` / `lstrip()` / `rstrip()`, `replace(eski, yeni)`, `split(',')` (liste döndürür), `' - '.join(liste)` (string döndürür), `removeprefix()`, `removesuffix()`, `partition('=')`.",
          "**Arama & Sayma:** `'py' in metin` (`True/False`), `count('a')`, `startswith()`, `endswith()`. **`find()` bulamazsa `-1` döner; `index()` bulamazsa hata (`ValueError`) üretir!**",
          "**Kontrol & Biçim:** `isdigit()` (`'12.5'` ve `'-42'` için **`False`** döner!), `isalpha()`, `isalnum()`, `isspace()`, `zfill(5)` (`'42'` → `'00042'`), `center(14, '-')`, `f'{puan:.2f}'`."
        ],
        "code": "adlar = [\"  ECE DEMIR  \", \" MERT CAN\", \"ADA\"]\nfor ad in adlar:\n    temiz = ad.strip().lower().replace(\" \", \"_\")\n    print(temiz)  # ece_demir, mert_can, ada"
      },
      {
        "id": "alg-sum-5",
        "title": "5. Liste Metotları ve Metot Keşfi (type, dir, help)",
        "tags": [
          "append None tuzağı",
          "sort vs sorted",
          "remove vs pop",
          "dir/help"
        ],
        "points": [
          "**En Büyük Sınav Tuzağı:** `append()`, `insert()`, `extend()`, `remove()`, `sort()`, `reverse()`, `clear()` listeyi **yerinde değiştirir** ve **`None` döndürür**! `notlar = notlar.append(90)` YANLIŞTIR (`notlar` `None` olur).",
          "**Ekleme:** `append(x)` sona tek eleman ekler; `insert(indeks, x)` araya ekler; `extend([a, b])` çoklu eleman ekler.",
          "**Silme:** `remove(deger)` ilk eşleşen değeri siler (yoksa hata verir, önce `if x in liste:` kontrol et); `pop()` son elemanı (veya verilen indeksi) siler ve **silinen elemanı döndürür**.",
          "**Sıralama:** `liste.sort()` listeyi yerinde değiştirir; `sorted(liste)` orijinali bozmadan **yeni liste** üretir.",
          "**Diğer koleksiyon metotları:** Tuple → `count`, `index`. Set → `add`, `discard` (yoksa hata vermez), `union`, `intersection`. Dict → `get(k, varsayilan)`, `keys`, `values`, `items`, `update`, `pop`.",
          "**Metot Keşfi Adımları:** 1) `type(veri)` → 2) `dir(veri)` (`_` ile başlamayanlar) → 3) `help(str.replace)` → 4) Küçük örnekle dene."
        ],
        "code": "alisveris = [\"süt\", \"ekmek\", \"elma\"]\nif \"süt\" in alisveris:\n    alisveris.remove(\"süt\")\nalisveris.append(\"peynir\")\nalisveris.sort()\nfor i, urun in enumerate(alisveris, start=1):\n    print(i, urun)  # 1 ekmek, 2 elma, 3 peynir"
      }
    ],
    "ag": [
      {
        "id": "ag-sum-1",
        "title": "1. Ağ Türleri, Mimariler ve Topolojiler (Soru 1–23)",
        "tags": [
          "PAN/LAN/MAN/WAN",
          "Bus/Ring/Star/Mesh",
          "CSMA/CD",
          "Token Ring"
        ],
        "points": [
          "**Coğrafi Ölçek:** **PAN** (Kişisel - Bluetooth, birkaç metre) < **LAN** (Yerel - bina/kampüs içi) < **MAN** (Metropol - şehir içi kampüsler) < **WAN** (Geniş - ülkeler/kıtalar arası, İnternet).",
          "**Mimariler:** **İstemci-Sunucu (Client-Server)** merkezî sunucudan hizmet talep eder; **Eşler Arası (P2P)** ağda her bilgisayar hem istemci hem sunucu olabilir; **Mainframe** modelinde basit terminaller merkezî sistemle etkileşir.",
          "**Doğrusal (Bus):** Tek ana kablo; uçlarda **sinyal yansımasını önlemek için sonlandırıcı (terminator)** bulunur. Klasik paylaşımlı Ethernet'te çarpışma algılama için **CSMA/CD** kullanılır.",
          "**Halka (Ring) & Token Ring:** Gönderme hakkı **dolaşan jeton (token)** ile düzenlenir; klasik halkada tek kopma iletişimi keser. **Star-wired ring** fiziksel olarak yıldız, mantıksal olarak halkadır; MAU cihazları **RI (Ring In) ve RO (Ring Out)** portlarıyla bağlanır.",
          "**Yıldız (Star), Ağaç (Tree) ve Tam Örgü (Full Mesh):** Yıldızda tek kablo koparsa yalnız o cihaz düşer, merkezî **switch/hub** bozulursa tüm ağ durur. Yıldızların hiyerarşik birleşimi **Ağaç** topolojisidir. **Tam Mesh** bağlantı sayısı formülü: **`n · (n - 1) / 2`** (ör. 5 düğüm → `5×4/2 = 10` bağlantı)."
        ]
      },
      {
        "id": "ag-sum-2",
        "title": "2. Ağ Cihazları, Kablolar ve Kablosuz Standartlar (Soru 24–62)",
        "tags": [
          "Switch vs Hub vs Router",
          "10BASE2/5/T",
          "UTP/STP/Fiber",
          "IEEE 802"
        ],
        "points": [
          "**Temel Cihazlar:** **NIC** (Ağ kartı, **48 bit MAC** adresine sahiptir), **Repeater** (zayıflayan sinyali yeniler - Katman 1), **Hub** (gelen sinyali diğer tüm portlara tekrarlar - Katman 1), **Switch** (MAC adresine göre yalnız hedef porta çerçeve iletir - Katman 2), **Router** (farklı IP ağları arasında paket yönlendirir - Katman 3), **Access Point** (kablolu ağa kablosuz erişim sağlar), **Modem** (modülasyon/demodülasyon), **Firewall** (güvenlik kurallarına göre trafiği filtreler), **Print Server** (yazıcıyı ağa açar).",
          "**DSL & Erişim:** **ADSL** asimetriktir (indirme ve yükleme hızı farklı); **G.SHDSL** simetriktir (indirme = yükleme); **VDSL** bakır telefon hatlarında yüksek hız sunar; **Powerline** mevcut elektrik tesisatını kullanır.",
          "**Ethernet Mesafe Sınırları:** **10BASE2** (ince koaksiyel, BNC konektör) = **185 m** | **10BASE5** (kalın koaksiyel) = **500 m** | **10BASE-T / UTP** (4 çift = **8 tel**, **RJ45** konektör, hız 10 Mbit/s) = **100 m**.",
          "**UTP / STP / Fiber:** Bükümlü çiftte tellerin sarılması elektromanyetik girişimi (EMI) azaltır; **STP** ek ekranlama içerir. **Fiber optik** veriyi **ışık sinyaliyle** taşır, elektromanyetik parazitten **hiç etkilenmez**, uzun mesafede **tek modlu (single-mode)** fiber tercih edilir, konektörleri **SC / ST**'dir.",
          "**Kablosuz & IEEE Standartları:** **IEEE 802.3** = Ethernet | **IEEE 802.11** = Wi-Fi (WLAN, radyo dalgaları; AP varsa *Infrastructure*, AP olmadan doğrudan iletişim *Ad-hoc*) | **IEEE 802.15** = WPAN (Bluetooth) | **IrDA** = Kızılötesi | **WiMAX** = Geniş alan kablosuz geniş bant | **GPRS** = GSM üzerinden paket anahtarlamalı veri."
        ]
      },
      {
        "id": "ag-sum-3",
        "title": "3. Sinyaller, Anahtarlama, WAN ve Ağ Güvenliği (Soru 63–104)",
        "tags": [
          "Devre/Paket/Hücre",
          "ATM 53 Bayt",
          "ISDN 2B+D",
          "Phishing/Vishing/DDoS"
        ],
        "points": [
          "**İletişim Temelleri:** Analog sinyal sürekli, dijital sinyal ayrık (**0 ve 1**) değer alır. Frekans birimi **Hertz (Hz)**, bant genişliği veri taşıma kapasitesidir. Senkron iletişim zamanlama uyumuna dayanır; **Broadcast** yerel yayın alanındaki tüm alıcılara gönderimdir.",
          "**Anahtarlama Türleri:** **Devre anahtarlama** (veri öncesi uçtan uca yol kurulur), **Paket anahtarlama** (veri paketlere bölünür, farklı yollardan gidip hedefte sıraya dizilir), **Hücre anahtarlama** (sabit uzunluklu birimler; **ATM hücresi = 53 bayt**).",
          "**WAN Bağlantıları:** **Kiralık hat (Leased line)** iki nokta arası tahsisli sürekli hat; **Frame Relay** kalıcı sanal devre (**PVC**); **ISDN BRI** = **2B + 1D** kanalı; **Kablo modem** = Kablo TV şebekesi; **Metro Ethernet** = ölçeklenebilir yüksek bant genişlikli Ethernet.",
          "**Güvenlik Tehditleri:** **Bilgi hırsızlığı** (kurumsal veri çalma), **Kimlik hırsızlığı** (kişisel bilgileri izinsiz kullanma), **Dahili tehdit** (yetkili çalışanın yetkiyi kötüye kullanması), **Sosyal mühendislik** (insan güvenini/dikkatsizliğini istismar), **Phishing** (sahte e-posta ile parola avı), **Vishing** (telefon/sesli görüşme ile kimlik avı), **Brute force** (parolaları art arda deneme), **DoS vs DDoS** (hizmet reddi; DDoS **çok sayıda kaynaktan** yapılır), **Spyware** (gizli veri toplayan casus yazılım), **Adware** (istenmeyen reklam), **Spam** (toplu istenmeyen e-posta).",
          "**Korunma:** Güçlü/benzersiz parola, **Kimlik doğrulama (Authentication)**, **VPN** (uzak ağa şifreli/korumalı bağlantı), güvenlik yamaları (açıkları kapatır), antivirüs, spam filtresi, Wi-Fi'da **SSID** (ağ adı), varsayılan AP şifresini değiştirme ve WEP yerine **WPA/WPA2/WPA3** kullanma."
        ]
      },
      {
        "id": "ag-sum-4",
        "title": "4. OSI (7 Katman), TCP/IP (4 Katman), Protokoller ve Portlar (Soru 105–143)",
        "tags": [
          "OSI 7 Katman",
          "PDU Birimleri",
          "TCP vs UDP",
          "Port 21/23/25/80"
        ],
        "points": [
          "**OSI 7 Katman (Üstten Alta) & Veri Birimleri (PDU):**\n  7. **Uygulama** (Kullanıcı uygulamalarına en yakın: HTTP, FTP, SMTP)\n  6. **Sunum** (Biçim dönüştürme, **sıkıştırma, şifreleme**)\n  5. **Oturum** (Oturum kurma/sonlandırma, kesinti sonrası senkronizasyon)\n  4. **Taşıma** (**Segment** — uçtan uca iletim, TCP/UDP)\n  3. **Ağ** (**Paket** — IP adresleme ve **Router** ile yönlendirme)\n  2. **Veri Bağlantı** (**Çerçeve / Frame** — MAC adresleme, hata denetimi, **Switch**)\n  1. **Fiziksel** (**Bit** — kablo, konektör, sinyal, Hub/Repeater)",
          "**TCP/IP 4 Katman (Üstten Alta):** **Uygulama** (OSI 5+6+7 karşılığı) → **Taşıma** (OSI 4) → **İnternet** (OSI 3 - Ağ katmanı karşılığı) → **Ağ Erişim** (OSI 1+2).",
          "**Taşıma Katmanı:** **TCP** bağlantı yönelimlidir, güvenilirdir, **sıra numaraları** ve **yeniden iletim** kullanır. **UDP** bağlantısızdır, onay/sıra garantisi olmadan hızlı datagram gönderir. Port numaraları **16 bittir**.",
          "**Ezberlenmesi Gereken Portlar & Protokoller:** **HTTP = TCP 80** (web), **FTP = TCP 21** (dosya aktarımı), **Telnet = TCP 23** (uzak metin terminali), **SMTP = TCP 25** (e-posta gönderimi), **TFTP** (UDP tabanlı basit dosya aktarımı), **SNMP** (ağ cihazlarını merkezî izleme/yönetme), **ICMP** (IP kontrol ve hata mesajları - ping), **PPP** (SLIP'ten farklı olarak **kimlik doğrulama** destekler)."
        ]
      },
      {
        "id": "ag-sum-5",
        "title": "5. Bulut Bilişim, IPv4, Alt Ağ (Subnetting), IPv6, DNS ve DHCP (Soru 144–200)",
        "tags": [
          "SaaS/PaaS/IaaS",
          "IPv4 & CIDR",
          "IPv6 128 bit",
          "DHCP DORA",
          "ipconfig"
        ],
        "points": [
          "**Bulut Bilişim:** **SaaS** (hazır yazılım, ör. tarayıcıda e-posta), **PaaS** (geliştiricinin kodunu yüklediği yönetilen platform), **IaaS** (sanal işlemci, bellek, depolama kiralama). Sanal makineleri yöneten katman **Hipervizör**dür. Modeller: **Genel (Public)**, **Özel (Private - tek kurum)**, **Topluluk (ortak gereksinimli kurumlar)**, **Karma (Hybrid)**.",
          "**IPv4 Yapısı ve Sınıflar:** **32 bit** (4 oktet, her biri **0–255**). **Prefix** = ağ bölümü, **Suffix** = host bölümü. **TTL** paketin sonsuz dolaşmasını önler, **Identification** parçalanmış datagramları birleştirir, **Header Checksum** yalnız IPv4 başlığını denetler.\n  • **A Sınıfı:** `1–126` (`/8` → `255.0.0.0`, ör. `18.26.0.1`)\n  • **B Sınıfı:** `128–191` (`/16` → `255.255.0.0`, ör. `181.26.0.1`)\n  • **C Sınıfı:** `192–223` (`/24` → `255.255.255.0`, ör. `194.26.5.1`)\n  • **D Sınıfı:** `224–239` (**Multicast / Çok noktaya yayın**)\n  • **Loopback:** `127.0.0.1` | **RFC 1918 Özel IP'ler:** `10.0.0.0/8`, `172.16.0.0–172.31.255.255`, `192.168.0.0/16`.",
          "**Subnetting Hızlı Hesap:**\n  • `/24` (`255.255.255.0`): 8 host biti → **256 toplam adres**, 254 host.\n  • `/26` (`255.255.255.192`): 6 host biti → `2^6 - 2 =` **62 kullanılabilir host**, blok boyutu 64 (`0, 64, 128, 192`).\n  • `/21` (`255.255.248.0`): `32 - 21 =` **11 host biti**, 3. oktette blok boyutu `256 - 248 = 8` (`10.20.237.15/21` → ağ: `10.20.232.0`, broadcast: `10.20.239.255`).",
          "**IPv6:** **128 bit**, **8 adet 16-bitlik onaltılık (hex)** grup (`2001:db8::1`). Ardışık sıfırlar `::` ile **yalnızca bir kez** kısaltılır. Loopback adresi **`::1`**, QoS alanı **Traffic Class**'tır.",
          "**DNS, DHCP ve Komutlar:** **DNS** alan adını IP'ye çevirir (eskiden **HOSTS** dosyası). **DHCP** mesaj sırası **DORA**: **Discover → Offer → Request → ACK**. Windows komutları: `ipconfig /all` ve `ipconfig /renew`."
        ]
      }
    ],
    "devre": [
      {
        "id": "dev-sum-1",
        "title": "1. Paralel Devreler (9. Hafta)",
        "tags": [
          "Gerilim Eşit",
          "Akım Bölünür",
          "Eşdeğer Direnç"
        ],
        "points": [
          "**Gerilim Kuralı:** Paralel bağlı tüm kolların uçları aynı iki noktaya bağlı olduğundan **gerilimleri eşittir**: `V_kaynak = V1 = V2 = V3` (Ev prizlerinin 220V AC, araç cihazlarının 12V DC olması).",
          "**Akım Kuralı:** Ana kol akımı kollara ayrılır ve toplam akım kol akımlarının toplamıdır: **`I_T = I1 + I2 + I3`**. Her kolun akımı Ohm Kanunu ile bulunur: **`I_k = V / R_k`**.",
          "**Eşdeğer Direnç Formülleri:**\n  • Genel: **`1 / R_eş = 1/R1 + 1/R2 + 1/R3`**\n  • İki direnç pratik formül: **`R_eş = (R1 · R2) / (R1 + R2)`**\n  • Özdeş `n` direnç: **`R_eş = R / n`**",
          "**Yorum Kuralları:** Eşdeğer direnç, devredeki **en küçük dirençten bile küçüktür**! Devreye paralel yeni bir direnç eklenirse **`R_eş` azalır, `I_toplam` artar**. Kollardan biri koparsa yalnız o kol durur, diğer kollar çalışmaya devam eder."
        ]
      },
      {
        "id": "dev-sum-2",
        "title": "2. Seri ve Seri-Paralel (Karma) Devreler (10. Hafta)",
        "tags": [
          "Seri vs Paralel",
          "Karma Devre Çözümü",
          "Voltmetre/Ampermetre"
        ],
        "points": [
          "**Seri Devre Hatırlatma:** Aynı akım yolu üzerindeki dirençlerden **aynı akım geçer** (`I = I1 = I2`), gerilim dirençlerle doğru orantılı paylaşılır (`V = V1 + V2`) ve eşdeğer direnç toplanır: **`R_eş = R1 + R2 + ...`**",
          "**Karma Devre Çözüm Stratejisi:** Kaynaktan (veya K-L uçlarından) **en uzaktaki iç daldan** başlanarak adım adım seri (`+`) ve paralel (`||`) gruplar tek bir eşdeğer dirence indirgenir.",
          "**Ölçü Aletleri:** **Ampermetre** devreye **seri** bağlanır; **Voltmetre** gerilimi ölçülecek elemanın uçlarına **paralel** bağlanır."
        ]
      },
      {
        "id": "dev-sum-3",
        "title": "3. Temel Lojik Kapılar: AND, OR ve NOT (11. ve 12. Hafta)",
        "tags": [
          "0 ve 1 Mantığı",
          "AND (A·B)",
          "OR (A+B)",
          "NOT (A')"
        ],
        "points": [
          "**Dijital Seviyeler & Boolean:** `0 (LOW / FALSE)` = kapalı/yanlış; `1 (HIGH / TRUE)` = açık/doğru. `n` girişli bir doğruluk tablosunda **`2^n` satır** bulunur.",
          "**AND (VE) Kapısı (`Y = A · B`):** **Tüm girişler `1`** olduğunda çıkış `1` üretir; biri bile `0` ise çıkış `0`'dır.",
          "**OR (VEYA) Kapısı (`Y = A + B`):** Girişlerden **en az biri `1`** olduğunda çıkış `1` üretir; yalnızca tümü `0` iken çıkış `0` olur.",
          "**NOT (DEĞİL / İnvertör) Kapısı (`Y = A'`):** Tek giriş ve tek çıkışlıdır; girişi tersler (`0 → 1`, `1 → 0`)."
        ]
      },
      {
        "id": "dev-sum-4",
        "title": "4. Birleşik Lojik Devreler ve Günlük Hayat Modelleme (12. ve 13. Hafta)",
        "tags": [
          "NAND / NOR",
          "Sensör Modelleme",
          "İşlem Önceliği"
        ],
        "points": [
          "**Modelleme Altın Kuralı:** 've / birlikte' → **AND (`·`)** | 'veya / en az biri' → **OR (`+`)** | 'olmamalı / pasifken (`0` iken çalışsın)' → **NOT (`'`)**.",
          "**Sunumdaki Klasik Sistem Modelleri:**\n  • **Otomatik Kapı / Hastane Alarmı:** **`Y = (A + B) · C'`**\n  • **Pist Güvenliği:** **`Y = A' · B · C'`**\n  • **Yardım Kampı:** **`Y = A · B · (C + D) · E'`**"
        ]
      }
    ]
  },
  "flashcards": [
    {
      "course": "algoritma",
      "front": "Python'da /, // ve % operatörlerinin farkı nedir?",
      "back": "/ gerçek bölme yapar ve her zaman float döner (10/2 -> 5.0). // tam bölmedir (17//5 -> 3). % kalanı (mod) verir (17%5 -> 2)."
    },
    {
      "course": "algoritma",
      "front": "Mantıksal operatörlerde (and, or, not) öncelik sırası nasıldır?",
      "back": "Önce not, sonra and, en son or çalışır! Örn: True or False and False -> True or False -> True."
    },
    {
      "course": "algoritma",
      "front": "Art arda bağımsız 'if' yazmak ile 'if - elif' yazmanın farkı nedir?",
      "back": "Bağımsız if'lerin her biri ayrı ayrı kontrol edilir; if-elif zincirinde ise ilk True olan blok çalışır ve alttaki elif'lere hiç bakılmaz."
    },
    {
      "course": "algoritma",
      "front": "range(2, 10, 3) ve range(10, 0, -2) hangi sayıları üretir?",
      "back": "Bitiş değeri dahil edilmez! range(2, 10, 3) -> 2, 5, 8 | range(10, 0, -2) -> 10, 8, 6, 4, 2."
    },
    {
      "course": "algoritma",
      "front": "Döngülerde break ve continue farkı nedir?",
      "back": "break döngüyü tamamen sonlandırır. continue sadece o turdaki kalan satırları atlayıp sonraki tura geçer."
    },
    {
      "course": "algoritma",
      "front": "bool(0), bool('') ve bool('0') ne döndürür?",
      "back": "bool(0) -> False, bool('') -> False; fakat '0' boş olmayan bir string olduğu için bool('0') -> True döndürür!"
    },
    {
      "course": "algoritma",
      "front": "input() fonksiyonunun dönüş tipi nedir?",
      "back": "Her zaman str (string)! Sayısal işlem için int(input()) ya da float(input()) kullanılmalıdır."
    },
    {
      "course": "algoritma",
      "front": "notlar = notlar.append(90) neden hatalıdır?",
      "back": "append() listeyi yerinde değiştirir ve geriye None döndürür. Eşitleme yapılırsa liste kaybolur ve değişken None olur."
    },
    {
      "course": "algoritma",
      "front": "Boş küme (set) nasıl oluşturulur?",
      "back": "set() ile oluşturulur. Tek başına {} boş sözlük (dict) oluşturur!"
    },
    {
      "course": "algoritma",
      "front": "str.find() ile str.index() farkı nedir?",
      "back": "Aranan metin yoksa find() -1 döndürür; index() ise ValueError hatası üretir."
    },
    {
      "course": "algoritma",
      "front": "liste.sort() ile sorted(liste) farkı nedir?",
      "back": "sort() listeyi yerinde sıralar ve None döner; sorted() orijinal listeyi bozmadan yeni bir sıralı liste döndürür."
    },
    {
      "course": "algoritma",
      "front": "'-42'.isdigit() ve '12.5'.isdigit() ne döndürür?",
      "back": "İkisi de False döndürür! Çünkü '-' ve '.' karakterleri rakam değildir."
    },
    {
      "course": "ag",
      "front": "Ethernet Kablo Mesafe Sınırları (10BASE2 / 10BASE5 / 10BASE-T)",
      "back": "10BASE2 (ince koaksiyel, BNC) = 185 m | 10BASE5 (kalın koaksiyel) = 500 m | 10BASE-T (UTP, RJ45) = 100 m."
    },
    {
      "course": "ag",
      "front": "MAC, IPv4, IPv6 ve Port uzunlukları kaç bittir?",
      "back": "Port = 16 bit | IPv4 = 32 bit | MAC = 48 bit | IPv6 = 128 bit (ATM hücresi = 53 bayt)."
    },
    {
      "course": "ag",
      "front": "OSI 7 Katman Sıralaması ve Veri Birimleri (PDU)",
      "back": "7-Uygulama, 6-Sunum (şifreleme/sıkıştırma), 5-Oturum, 4-Taşıma (Segment), 3-Ağ (Paket - Router), 2-Veri Bağlantı (Çerçeve - Switch), 1-Fiziksel (Bit - Hub/Repeater)."
    },
    {
      "course": "ag",
      "front": "Varsayılan TCP Port Numaraları: FTP, Telnet, SMTP, HTTP",
      "back": "FTP = 21 | Telnet = 23 | SMTP = 25 | HTTP = 80."
    },
    {
      "course": "ag",
      "front": "DHCPv4 Adres Kiralama Mesaj Sırası (DORA)",
      "back": "1. DHCP Discover → 2. DHCP Offer → 3. DHCP Request → 4. DHCP ACK."
    },
    {
      "course": "ag",
      "front": "Tam Mesh Bağlantı Sayısı ve Alt Ağ Host Sayısı Formülleri",
      "back": "Tam Mesh = n·(n-1)/2 (5 düğüm → 10 hat). Kullanılabilir Host = 2^(host biti) - 2 (/26 → 2^6 - 2 = 62 host)."
    },
    {
      "course": "devre",
      "front": "Paralel Devrede Gerilim, Akım ve Eşdeğer Direnç",
      "back": "Gerilim her kolda eşittir (V = V1 = V2). Akım toplanır (I_T = I1 + I2). R_eş en küçük dirençten bile küçüktür: R_eş = (R1·R2)/(R1+R2)."
    },
    {
      "course": "devre",
      "front": "Paralel devreye yeni bir direnç paralel eklenirse ne olur?",
      "back": "Eşdeğer direnç (R_eş) AZALIR, kaynaktan çekilen toplam akım (I_T) ARTAR. Diğer kolların gerilim ve akımı değişmez."
    },
    {
      "course": "devre",
      "front": "AND, OR ve NOT Kapılarının Kuralı",
      "back": "AND (A·B): Tümü 1 ise 1 | OR (A+B): En az biri 1 ise 1 | NOT (A'): Girişin tersini verir (0→1, 1→0)."
    },
    {
      "course": "devre",
      "front": "Sensör Modellemede 'aktif olmamalı / bakımda değilken' nasıl ifade edilir?",
      "back": "Değişken NOT kapısından geçirilip diğer koşullarla AND'lenir. Örn: (A + B) · C' (A veya B varken, C yokken çalış)."
    }
  ],
  "questions": [
    {
      "id": "alg-1",
      "num": 1,
      "course": "algoritma",
      "topic": "0.1 · Değişkenler, Veri Tipleri ve Giriş/Çıkış",
      "question": "Aşağıdakilerden hangisi Python'da GEÇERLİ bir değişken adıdır?",
      "options": {
        "A": "1_ogrenci",
        "B": "ogrenci-no",
        "C": "ogrenci_no_1",
        "D": "for"
      },
      "answer": "C",
      "explanation": "Python'da değişken adları rakamla başlayamaz (1_ogrenci geçersiz), tire '-' içeremez (çıkarma operatörü sayılır) ve ayrılmış anahtar kelimeler (for, if, while vb.) olamaz. Alt çizgi (_) kullanılabilir."
    },
    {
      "id": "alg-2",
      "num": 2,
      "course": "algoritma",
      "topic": "0.1 · Değişkenler, Veri Tipleri ve Giriş/Çıkış",
      "question": "Python'da sayi = 15, oran = 3.5, aktif = True, kod = '15' değişkenlerinin veri tipleri sırasıyla hangisidir?",
      "options": {
        "A": "int, float, bool, str",
        "B": "int, double, boolean, char",
        "C": "float, int, str, bool",
        "D": "str, float, bool, int"
      },
      "answer": "A",
      "explanation": "Tam sayılar int, ondalıklı sayılar float, mantıksal True/False değerleri bool ve tırnak içindeki metinler str tipindedir."
    },
    {
      "id": "alg-3",
      "num": 3,
      "course": "algoritma",
      "topic": "0.1 · Değişkenler, Veri Tipleri ve Giriş/Çıkış",
      "question": "a = '5' ve b = '3' olarak tanımlandığında print(a + b) ve print(a * 3) çıktıları sırasıyla ne olur?",
      "options": {
        "A": "8 ve 15",
        "B": "53 ve 555",
        "C": "53 ve 15",
        "D": "TypeError hatası"
      },
      "answer": "B",
      "explanation": "String (metin) değerlerde '+' operatörü yan yana birleştirme ('5'+'3' -> '53'), '*' operatörü ise metni tam sayı kadar tekrarlama ('5'*3 -> '555') yapar."
    },
    {
      "id": "alg-4",
      "num": 4,
      "course": "algoritma",
      "topic": "0.1 · Değişkenler, Veri Tipleri ve Giriş/Çıkış",
      "question": "Kullanıcı klavyeden sırasıyla 10 ve 20 girdiğinde: x = input() ve y = input() sonrası print(int(x) + int(y)) ne yazdırır?",
      "options": {
        "A": "1020",
        "B": "30",
        "C": "30.0",
        "D": "ValueError"
      },
      "answer": "B",
      "explanation": "input() '10' ve '20' stringlerini döndürür; int(x) ve int(y) bunları tam sayıya çevirdiği için toplamları 30 olur."
    },
    {
      "id": "alg-5",
      "num": 5,
      "course": "algoritma",
      "topic": "0.1 · Değişkenler, Veri Tipleri ve Giriş/Çıkış",
      "question": "int(3.9) ve float(5) dönüşümlerinin ürettiği değerler sırasıyla nedir?",
      "options": {
        "A": "4 ve 5.0",
        "B": "3 ve 5.0",
        "C": "3.9 ve 5",
        "D": "4 ve 5"
      },
      "answer": "B",
      "explanation": "int() ondalıklı sayıyı yuvarlamaz, virgülden sonrasını doğrudan atar (3.9 -> 3). float(5) ise tam sayıyı ondalıklı 5.0 değerine çevirir."
    },
    {
      "id": "alg-6",
      "num": 6,
      "course": "algoritma",
      "topic": "0.1 · Değişkenler, Veri Tipleri ve Giriş/Çıkış",
      "question": "Aşağıdaki tip dönüşümlerinden hangisi çalışma zamanında hata (ValueError) üretir?",
      "options": {
        "A": "int('42')",
        "B": "float('3.14')",
        "C": "int('3.14')",
        "D": "str(3.14)"
      },
      "answer": "C",
      "explanation": "Dikkat! İçinde nokta bulunan bir string doğrudan int('3.14') ile tam sayıya çevrilemez (ValueError verir). Önce float('3.14'), sonra int() yapılmalıdır."
    },
    {
      "id": "alg-7",
      "num": 7,
      "course": "algoritma",
      "topic": "0.1 · Değişkenler, Veri Tipleri ve Giriş/Çıkış",
      "question": "Python'da bool(0), bool('') ve bool('0') ifadelerinin sonuçları sırasıyla nedir?",
      "options": {
        "A": "False, False, False",
        "B": "False, False, True",
        "C": "True, False, True",
        "D": "False, True, False"
      },
      "answer": "B",
      "explanation": "Sayısal 0 ve boş string '' False'tur; ancak '0' içinde bir karakter barındıran dolu bir string olduğu için bool('0') True döndürür!"
    },
    {
      "id": "alg-8",
      "num": 8,
      "course": "algoritma",
      "topic": "0.1 · Değişkenler, Veri Tipleri ve Giriş/Çıkış",
      "question": "print('2026', '12', '25', sep='-') komutunun ekran çıktısı nedir?",
      "options": {
        "A": "2026 12 25-",
        "B": "2026-12-25",
        "C": "2026-12-25-",
        "D": "2026,12,25"
      },
      "answer": "B",
      "explanation": "print() içindeki sep parametresi yalnızca yazdırılan argümanların ARASINA konulacak ayırıcıyı belirler: 2026-12-25."
    },
    {
      "id": "alg-9",
      "num": 9,
      "course": "algoritma",
      "topic": "0.1 · Değişkenler, Veri Tipleri ve Giriş/Çıkış",
      "question": "print('Merhaba', end='! ') ve hemen alt satırda print('Python') çalıştırılırsa ekran çıktısı nasıl görünür?",
      "options": {
        "A": "Merhaba!\nPython",
        "B": "Merhaba! Python",
        "C": "Merhaba Python!",
        "D": "Merhaba\n! Python"
      },
      "answer": "B",
      "explanation": "Varsayılan olarak end='\\n' (alt satıra geç) değerindedir. end='! ' yapıldığında alt satıra geçmez, sonuna '! ' koyar ve sonraki print aynı satırdan devam eder: Merhaba! Python."
    },
    {
      "id": "alg-10",
      "num": 10,
      "course": "algoritma",
      "topic": "0.1 · Değişkenler, Veri Tipleri ve Giriş/Çıkış",
      "question": "Python'da x, y = 10, 20 satırından sonra x, y = y, x çalıştırılırsa x ve y değerleri ne olur?",
      "options": {
        "A": "x=10, y=20",
        "B": "x=20, y=20",
        "C": "x=20, y=10",
        "D": "x=10, y=10"
      },
      "answer": "C",
      "explanation": "Python çoklu atamada sağ tarafı aynı anda değerlendirip değişkenlerin değerlerini geçici değişkene gerek kalmadan takas eder (swap): x=20, y=10."
    },
    {
      "id": "alg-11",
      "num": 11,
      "course": "algoritma",
      "topic": "0.2 · Aritmetik ve Karşılaştırma Operatörleri",
      "question": "Python'da 17 / 5, 17 // 5 ve 17 % 5 işlemlerinin sonuçları sırasıyla nedir?",
      "options": {
        "A": "3.4, 3, 2",
        "B": "3, 3.4, 2",
        "C": "3.4, 3, 3",
        "D": "3.0, 3, 2"
      },
      "answer": "A",
      "explanation": "'/' gerçek bölme yapar (3.4), '//' tam (taban) bölme yapar (17 içinde 5 üç kez var -> 3), '%' ise bölümden kalanı (mod) verir (17 - 15 = 2)."
    },
    {
      "id": "alg-12",
      "num": 12,
      "course": "algoritma",
      "topic": "0.2 · Aritmetik ve Karşılaştırma Operatörleri",
      "question": "Python'da 10 / 2 işleminin sonucu ve veri tipi nedir?",
      "options": {
        "A": "5 (int)",
        "B": "5.0 (float)",
        "C": "5.0 (int)",
        "D": "2 (int)"
      },
      "answer": "B",
      "explanation": "Önemli kural: Python 3'te tek eğik çizgi '/' bölme operatörü tam bölünse bile HER ZAMAN float döndürür: 10 / 2 -> 5.0."
    },
    {
      "id": "alg-13",
      "num": 13,
      "course": "algoritma",
      "topic": "0.2 · Aritmetik ve Karşılaştırma Operatörleri",
      "question": "2 + 3 * 4 ** 2 - 10 // 3 ifadesinin işlem önceliğine göre sonucu kaçtır?",
      "options": {
        "A": "77",
        "B": "47",
        "C": "50",
        "D": "197"
      },
      "answer": "B",
      "explanation": "Öncelik sırası: Üs (4**2 = 16) → Çarpma ve Tam Bölme (3*16 = 48 ve 10//3 = 3) → Toplama/Çıkarma (2 + 48 - 3 = 47)."
    },
    {
      "id": "alg-14",
      "num": 14,
      "course": "algoritma",
      "topic": "0.2 · Aritmetik ve Karşılaştırma Operatörleri",
      "question": "Bir tam sayının (n) tek sayı olduğunu kontrol eden koşul ifadesi hangisidir?",
      "options": {
        "A": "n / 2 == 1",
        "B": "n // 2 == 1",
        "C": "n % 2 != 0",
        "D": "n ** 2 == 1"
      },
      "answer": "C",
      "explanation": "Bir sayının 2 ile bölümünden kalan (n % 2) 0 ise çift, 0'a eşit değilse (veya 1 ise) tektir."
    },
    {
      "id": "alg-15",
      "num": 15,
      "course": "algoritma",
      "topic": "0.2 · Aritmetik ve Karşılaştırma Operatörleri",
      "question": "3 basamaklı sayi = 479 değişkeninin birler basamağını (9) ve yüzler basamağını (4) veren ifadeler sırasıyla hangisidir?",
      "options": {
        "A": "sayi % 10 ve sayi // 100",
        "B": "sayi // 10 ve sayi % 100",
        "C": "sayi % 100 ve sayi / 100",
        "D": "sayi / 10 ve sayi // 10"
      },
      "answer": "A",
      "explanation": "10'a bölümden kalan (479 % 10 = 9) her zaman birler basamağını; 100'e tam bölüm (479 // 100 = 4) ise 3 basamaklı sayıda yüzler basamağını verir."
    },
    {
      "id": "alg-16",
      "num": 16,
      "course": "algoritma",
      "topic": "0.2 · Aritmetik ve Karşılaştırma Operatörleri",
      "question": "x = 12 tanımlandıktan sonra sırasıyla x += 5 ve x %= 6 işlemleri uygulanırsa x kaç olur?",
      "options": {
        "A": "5",
        "B": "2",
        "C": "11",
        "D": "17"
      },
      "answer": "A",
      "explanation": "x += 5 ile x = 12 + 5 = 17 olur. Ardından x %= 6 ile x = 17 % 6 = 5 bulunur."
    },
    {
      "id": "alg-17",
      "num": 17,
      "course": "algoritma",
      "topic": "0.2 · Aritmetik ve Karşılaştırma Operatörleri",
      "question": "Python'da '=' ile '==' arasındaki fark nedir?",
      "options": {
        "A": "İkisi de eşitlik kontrolü yapar",
        "B": "'=' değişkene değer atar; '==' iki değerin eşit olup olmadığını karşılaştırıp True/False döndürür",
        "C": "'=' sayılarda, '==' metinlerde kullanılır",
        "D": "'==' değer atar, '=' karşılaştırır"
      },
      "answer": "B",
      "explanation": "Tek eşittir (=) atama operatörüdür (x = 5). Çift eşittir (==) karşılaştırma operatörüdür (x == 5 -> True veya False)."
    },
    {
      "id": "alg-18",
      "num": 18,
      "course": "algoritma",
      "topic": "0.2 · Aritmetik ve Karşılaştırma Operatörleri",
      "question": "puan = 75 için Python'da print(0 <= puan <= 100) ve print(5 == '5') çıktıları sırasıyla nedir?",
      "options": {
        "A": "True ve True",
        "B": "True ve False",
        "C": "False ve False",
        "D": "SyntaxError hatası"
      },
      "answer": "B",
      "explanation": "Python matematikteki gibi zincirleme karşılaştırmayı destekler (0 <= 75 <= 100 -> True). Ancak int olan 5 ile str olan '5' farklı tipte olduklarından 5 == '5' False döndürür."
    },
    {
      "id": "alg-19",
      "num": 19,
      "course": "algoritma",
      "topic": "0.2 · Aritmetik ve Karşılaştırma Operatörleri",
      "question": "2 ** 3 ** 2 ifadesinin sonucu Python'da kaçtır?",
      "options": {
        "A": "64",
        "B": "512",
        "C": "36",
        "D": "18"
      },
      "answer": "B",
      "explanation": "Üs alma operatörü (**) sağdan sola birleşimlidir! Önce 3 ** 2 = 9 hesaplanır, sonra 2 ** 9 = 512 bulunur ((2**3)**2 = 64 değildir)."
    },
    {
      "id": "alg-20",
      "num": 20,
      "course": "algoritma",
      "topic": "0.3 · Mantıksal Operatörler (and, or, not)",
      "question": "Python'da mantıksal operatörlerin parantez olmadığında değerlendirilme (öncelik) sırası yüksekten düşüğe nasıldır?",
      "options": {
        "A": "and → or → not",
        "B": "not → and → or",
        "C": "or → and → not",
        "D": "Soldan sağa hepsi eşit önceliklidir"
      },
      "answer": "B",
      "explanation": "Mantıksal operatörlerde en yüksek öncelik 'not', ardından 'and', en düşük öncelik ise 'or' operatöründedir (not > and > or)."
    },
    {
      "id": "alg-21",
      "num": 21,
      "course": "algoritma",
      "topic": "0.3 · Mantıksal Operatörler (and, or, not)",
      "question": "print(True or False and False) ifadesinin ekran çıktısı nedir?",
      "options": {
        "A": "True",
        "B": "False",
        "C": "None",
        "D": "SyntaxError"
      },
      "answer": "A",
      "explanation": "'and' operatörü 'or'dan önce çalışır! Önce (False and False) -> False hesaplanır, ardından (True or False) -> True bulunur."
    },
    {
      "id": "alg-22",
      "num": 22,
      "course": "algoritma",
      "topic": "0.3 · Mantıksal Operatörler (and, or, not)",
      "question": "print(not True and False or not False) ifadesinin sonucu nedir?",
      "options": {
        "A": "True",
        "B": "False",
        "C": "0",
        "D": "1"
      },
      "answer": "A",
      "explanation": "Önce 'not'lar: (False and False or True). Sonra 'and': (False or True). En son 'or': True."
    },
    {
      "id": "alg-23",
      "num": 23,
      "course": "algoritma",
      "topic": "0.3 · Mantıksal Operatörler (and, or, not)",
      "question": "Bir öğrencinin dersten geçmesi için 'ortalamasının en az 60 olması VE devamsızlığının 4'ten az olması' gerekmektedir. Doğru Python koşulu hangisidir?",
      "options": {
        "A": "ortalama >= 60 or devamsizlik < 4",
        "B": "ortalama > 60 and devamsizlik <= 4",
        "C": "ortalama >= 60 and devamsizlik < 4",
        "D": "not ortalama < 60 or devamsizlik < 4"
      },
      "answer": "C",
      "explanation": "'En az 60' >= 60 demektir; '4'ten az' < 4 demektir ve her iki şartın birlikte sağlanması için 'and' bağlacı kullanılır."
    },
    {
      "id": "alg-24",
      "num": 24,
      "course": "algoritma",
      "topic": "0.3 · Mantıksal Operatörler (and, or, not)",
      "question": "x = 15 için (x > 10 and x < 20) ile not (x >= 10) ifadelerinin sonuçları sırasıyla nedir?",
      "options": {
        "A": "True ve True",
        "B": "True ve False",
        "C": "False ve True",
        "D": "False ve False"
      },
      "answer": "B",
      "explanation": "15 hem 10'dan büyük hem 20'den küçüktür -> True. x >= 10 ifadesi True olduğundan başına 'not' geldiğinde False olur."
    },
    {
      "id": "alg-25",
      "num": 25,
      "course": "algoritma",
      "topic": "0.3 · Mantıksal Operatörler (and, or, not)",
      "question": "İndirim kazanmak için müşterinin 'öğrenci olması VEYA yaşının 65 ve üzeri olması' yeterlidir. Doğru ifade hangisidir?",
      "options": {
        "A": "ogrenci == True and yas >= 65",
        "B": "ogrenci == True or yas >= 65",
        "C": "ogrenci == True or yas > 65",
        "D": "not ogrenci and yas >= 65"
      },
      "answer": "B",
      "explanation": "Koşullardan en az birinin sağlanması yeterli olduğu için 'or', '65 ve üzeri' dediği için '>=' kullanılır."
    },
    {
      "id": "alg-26",
      "num": 26,
      "course": "algoritma",
      "topic": "0.3 · Mantıksal Operatörler (and, or, not)",
      "question": "x = 0 olduğunda (x != 0 and 10 / x > 2) ifadesi çalıştırılırsa ne olur?",
      "options": {
        "A": "ZeroDivisionError (sıfıra bölme hatası) verir",
        "B": "Kısa devre (short-circuit) sayesinde sağ tarafa hiç bakmadan False üretir",
        "C": "True üretir",
        "D": "None üretir"
      },
      "answer": "B",
      "explanation": "'and' operatöründe sol taraf False ise (0 != 0 -> False) sonuç kesinlikle False olacağı için Python sağ tarafı (10 / x) çalıştırmaz ve hata oluşmaz."
    },
    {
      "id": "alg-27",
      "num": 27,
      "course": "algoritma",
      "topic": "0.3 · Mantıksal Operatörler (and, or, not)",
      "question": "Bir yılın (yil) 4'e tam bölünüp 100'e tam bölünmediğini kontrol eden mantıksal ifade hangisidir?",
      "options": {
        "A": "yil % 4 == 0 and yil % 100 != 0",
        "B": "yil / 4 == 0 or yil % 100 == 0",
        "C": "yil % 4 != 0 and yil % 100 == 0",
        "D": "yil // 4 == 0 and yil // 100 != 0"
      },
      "answer": "A",
      "explanation": "Tam bölünme kalanın 0 olmasıdır (yil % 4 == 0); bölünmeme ise kalanın 0 olmamasıdır (yil % 100 != 0); ikisi birlikte istendiğinden 'and' kullanılır."
    },
    {
      "id": "alg-28",
      "num": 28,
      "course": "algoritma",
      "topic": "0.4 · Karar Yapıları (if - elif - else)",
      "question": "puan = 85 için: if puan >= 50: print('A') ve hemen altında BAĞIMSIZ bir if puan >= 80: print('B') varsa, buna karşılık elif puan >= 80: olsaydı çıktılar nasıl değişirdi?",
      "options": {
        "A": "İki durumda da sadece A yazar",
        "B": "Bağımsız iki if varken hem A hem B yazar; elif kullanılsaydı ilk koşul (puan>=50) sağlandığı için sadece A yazardı",
        "C": "Bağımsız iki if varken sadece B yazar; elif varken A ve B yazar",
        "D": "İki durumda da sadece B yazar"
      },
      "answer": "B",
      "explanation": "Çok klasik sınav sorusu! Art arda bağımsız 'if' bloklarının her biri ayrı ayrı kontrol edilir (A ve B yazar). 'if-elif' zincirinde ise ilk doğru blok (puan >= 50) çalışır ve alttaki elif'lere hiç bakılmaz!"
    },
    {
      "id": "alg-29",
      "num": 29,
      "course": "algoritma",
      "topic": "0.4 · Karar Yapıları (if - elif - else)",
      "question": "Python'da bir if veya else bloğunun kapsamı (hangi satırların o bloğa ait olduğu) ne ile belirlenir?",
      "options": {
        "A": "Süslü parantezler { } ile",
        "B": "Satır sonundaki noktalı virgül (;) ile",
        "C": "Girinti (indentation / boşluk miktarı) ile",
        "D": "endif anahtar kelimesi ile"
      },
      "answer": "C",
      "explanation": "Python'da kod blokları iki nokta (:) sonrasında bırakılan eşit miktardaki girinti (genellikle 4 boşluk) ile tanımlanır. Yanlış girinti IndentationError üretir."
    },
    {
      "id": "alg-30",
      "num": 30,
      "course": "algoritma",
      "topic": "0.4 · Karar Yapıları (if - elif - else)",
      "question": "x = -5 için: if x > 0: print('Pozitif') / elif x == 0: print('Sıfır') / else: print('Negatif') kodunun çıktısı nedir?",
      "options": {
        "A": "Pozitif",
        "B": "Sıfır",
        "C": "Negatif",
        "D": "Hiçbir şey yazmaz"
      },
      "answer": "C",
      "explanation": "x > 0 (False) ve x == 0 (False) sağlandığı için en sondaki else bloğu çalışır ve 'Negatif' yazdırır."
    },
    {
      "id": "alg-31",
      "num": 31,
      "course": "algoritma",
      "topic": "0.4 · Karar Yapıları (if - elif - else)",
      "question": "Bir if-elif-else yapısında 'elif' ve 'else' kullanımıyla ilgili aşağıdakilerden hangisi doğrudur?",
      "options": {
        "A": "Her if bloğundan sonra mutlaka else yazılmalıdır",
        "B": "Bir if yapısında istenildiği kadar elif bulunabilir, else ise isteğe bağlıdır ve en fazla bir tane (en sonda) olur",
        "C": "else bloğunun yanına da koşul yazılır (ör. else x < 0:)",
        "D": "elif bloğu if olmadan tek başına kullanılabilir"
      },
      "answer": "B",
      "explanation": "elif sayısı sınırsızdır, else opsiyoneldir ve yanına asla koşul almaz (koşul yazılacaksa elif kullanılır)."
    },
    {
      "id": "alg-32",
      "num": 32,
      "course": "algoritma",
      "topic": "0.4 · Karar Yapıları (if - elif - else)",
      "question": "sayi = 12 için: if sayi % 2 == 0: if sayi % 3 == 0: print('6 katı') else: print('Sadece çift') kodunun çıktısı nedir?",
      "options": {
        "A": "6 katı",
        "B": "Sadece çift",
        "C": "Hiçbir şey yazmaz",
        "D": "SyntaxError"
      },
      "answer": "A",
      "explanation": "12 sayısı hem 2'ye (12%2==0) hem de içteki koşul olan 3'e (12%3==0) tam bölündüğü için '6 katı' yazdırılır."
    },
    {
      "id": "alg-33",
      "num": 33,
      "course": "algoritma",
      "topic": "0.4 · Karar Yapıları (if - elif - else)",
      "question": "sonuc = 'Geçti' if notu >= 60 else 'Kaldı' satırında notu = 59.9 ise sonuc ne olur?",
      "options": {
        "A": "Geçti",
        "B": "Kaldı",
        "C": "True",
        "D": "False"
      },
      "answer": "B",
      "explanation": "Tek satırlık (ternary) koşullu ifadede 59.9 >= 60 koşulu False olduğu için else sonrasındaki 'Kaldı' değeri atanır."
    },
    {
      "id": "alg-34",
      "num": 34,
      "course": "algoritma",
      "topic": "0.4 · Karar Yapıları (if - elif - else)",
      "question": "a, b, c = 10, 25, 18 değerleri için en büyük sayıyı bulan doğru koşul bloğu hangisidir?",
      "options": {
        "A": "if a >= b and a >= c: en_buyuk = a / elif b >= a and b >= c: en_buyuk = b / else: en_buyuk = c",
        "B": "if a > b: en_buyuk = a / else: en_buyuk = c",
        "C": "if a == b == c: en_buyuk = a",
        "D": "if a > b or a > c: en_buyuk = a"
      },
      "answer": "A",
      "explanation": "Üç sayıdan en büyüğünü bulmak için eşitlik ihtimalini de kapsayarak '>= ve and' ile hem diğer iki sayıdan büyük/eşit olma durumu kontrol edilir."
    },
    {
      "id": "alg-35",
      "num": 35,
      "course": "algoritma",
      "topic": "0.4 · Karar Yapıları (if - elif - else)",
      "question": "Harf notu hesaplamada 90 ve üzeri AA, 80-89 BA, 70-79 BB olacak şekilde if-elif yazılırken koşullar hangi sırayla kontrol edilmelidir?",
      "options": {
        "A": "Önce puan >= 70, sonra elif puan >= 80, sonra elif puan >= 90",
        "B": "En dar/yüksek aralıktan başlayarak: önce puan >= 90, sonra elif puan >= 80, sonra elif puan >= 70",
        "C": "Sıranın hiçbir önemi yoktur",
        "D": "Sadece else kullanılarak"
      },
      "answer": "B",
      "explanation": "Eğer önce 'if puan >= 70:' yazılırsa 95 alan öğrenci ilk koşulu sağladığı için BB alır ve alttaki >=90 kontrolüne hiç inmez! Bu yüzden büyükten küçüğe sıralanmalıdır."
    },
    {
      "id": "alg-36",
      "num": 36,
      "course": "algoritma",
      "topic": "0.4 · Karar Yapıları (if - elif - else)",
      "question": "sicaklik = 25 için: if sicaklik < 0: print('Don') / elif sicaklik < 15: print('Serin') / elif sicaklik < 30: print('Ilık') / else: print('Sıcak') çıktısı nedir?",
      "options": {
        "A": "Don",
        "B": "Serin",
        "C": "Ilık",
        "D": "Sıcak"
      },
      "answer": "C",
      "explanation": "25 < 0 (False), 25 < 15 (False), 25 < 30 (True) -> İlk sağlanan blok olan 'Ilık' çalışır ve yapıdan çıkılır."
    },
    {
      "id": "alg-37",
      "num": 37,
      "course": "algoritma",
      "topic": "0.4 · Karar Yapıları (if - elif - else)",
      "question": "Henüz içini doldurmadığımız bir if bloğunun hata vermeden boş geçilmesini sağlayan Python anahtar kelimesi hangisidir?",
      "options": {
        "A": "empty",
        "B": "skip",
        "C": "pass",
        "D": "null"
      },
      "answer": "C",
      "explanation": "Python'da boş blok bırakılamaz; yer tutucu olarak hiçbir işlem yapmadan geçmek için 'pass' deyimi kullanılır."
    },
    {
      "id": "alg-38",
      "num": 38,
      "course": "algoritma",
      "topic": "0.5 · for Döngüsü ve range()",
      "question": "for i in range(5): print(i, end=' ') döngüsünün ekran çıktısı nedir?",
      "options": {
        "A": "1 2 3 4 5",
        "B": "0 1 2 3 4",
        "C": "0 1 2 3 4 5",
        "D": "1 2 3 4"
      },
      "answer": "B",
      "explanation": "range(5) fonksiyonu 0'dan başlar ve bitiş değerini (5) DAHİL ETMEDEN 0, 1, 2, 3, 4 sayılarını (toplam 5 tur) üretir."
    },
    {
      "id": "alg-39",
      "num": 39,
      "course": "algoritma",
      "topic": "0.5 · for Döngüsü ve range()",
      "question": "list(range(2, 10, 3)) ifadesi hangi sayıları üretir?",
      "options": {
        "A": "[2, 5, 8]",
        "B": "[2, 5, 8, 11]",
        "C": "[2, 3, 10]",
        "D": "[3, 6, 9]"
      },
      "answer": "A",
      "explanation": "Başlangıç=2, Bitiş=10 (dahil değil), Adım=+3 → 2, 5, 8 üretilir (bir sonraki 11 >= 10 olduğu için durur)."
    },
    {
      "id": "alg-40",
      "num": 40,
      "course": "algoritma",
      "topic": "0.5 · for Döngüsü ve range()",
      "question": "10'dan geriye 2'ye kadar (2 dahil) çift sayıları (10, 8, 6, 4, 2) üreten range() ifadesi hangisidir?",
      "options": {
        "A": "range(10, 2, -2)",
        "B": "range(10, 0, -2)",
        "C": "range(10, 2, 2)",
        "D": "range(2, 10, -2)"
      },
      "answer": "B",
      "explanation": "Bitiş değeri dahil edilmediği için 2'nin de dahil olması amacıyla bitiş 0 (veya 1) verilmeli ve adım negatif (-2) olmalıdır: range(10, 0, -2) -> 10, 8, 6, 4, 2."
    },
    {
      "id": "alg-41",
      "num": 41,
      "course": "algoritma",
      "topic": "0.5 · for Döngüsü ve range()",
      "question": "for i in range(1, 6): toplam += i döngüsüyle 1'den 5'e kadar sayıların toplamını (15) doğru bulmak için döngüden önce ne yazılmalıdır?",
      "options": {
        "A": "toplam = 1",
        "B": "toplam = 0",
        "C": "toplam = 5",
        "D": "Hiçbir şey tanımlamaya gerek yoktur"
      },
      "answer": "B",
      "explanation": "Toplama işleminde etkisiz eleman 0 olduğu için biriktirici (akümülatör) değişken döngüden önce mutlaka toplam = 0 olarak başlatılmalıdır (yoksa NameError verir)."
    },
    {
      "id": "alg-42",
      "num": 42,
      "course": "algoritma",
      "topic": "0.5 · for Döngüsü ve range()",
      "question": "Bir sayının faktöriyelini (1 * 2 * 3 * ... * n) for döngüsüyle hesaplarken çarpım biriktirici değişkenin başlangıç değeri ve range aralığı ne olmalıdır?",
      "options": {
        "A": "sonuc = 0 ve range(1, n + 1)",
        "B": "sonuc = 1 ve range(1, n + 1)",
        "C": "sonuc = 1 ve range(0, n)",
        "D": "sonuc = n ve range(1, n + 1)"
      },
      "answer": "B",
      "explanation": "Çarpmada başlangıç 0 verilirse sonuç hep 0 çıkar! Bu yüzden sonuc = 1 olmalı ve n sayısının da çarpıma girmesi için range(1, n + 1) yazılmalıdır."
    },
    {
      "id": "alg-43",
      "num": 43,
      "course": "algoritma",
      "topic": "0.5 · for Döngüsü ve range()",
      "question": "for i in range(5, 1): print(i) kodu çalıştırıldığında kaç satır çıktı üretir?",
      "options": {
        "A": "0 (Hiç çalışmaz)",
        "B": "4",
        "C": "5",
        "D": "Sonsuz döngüye girer"
      },
      "answer": "A",
      "explanation": "Varsayılan adım +1 olduğu için 5'ten başlayıp +1 artırarak 1'e ulaşmak mümkün değildir; range(5, 1) boş dizi üretir ve döngü hiç çalışmaz."
    },
    {
      "id": "alg-44",
      "num": 44,
      "course": "algoritma",
      "topic": "0.5 · for Döngüsü ve range()",
      "question": "adet = 0\nfor s in range(1, 11):\n    if s % 3 == 0:\n        adet += 1\nprint(adet) kodunun çıktısı kaçtır?",
      "options": {
        "A": "2",
        "B": "3",
        "C": "4",
        "D": "18"
      },
      "answer": "B",
      "explanation": "1 ile 10 arasında (10 dahil) 3'e tam bölünen sayılar 3, 6 ve 9'dur. Sayaç (adet) her birinde 1 arttığı için sonuç 3 olur."
    },
    {
      "id": "alg-45",
      "num": 45,
      "course": "algoritma",
      "topic": "0.5 · for Döngüsü ve range()",
      "question": "Dış döngü 'for i in range(3):' ve iç döngü 'for j in range(4):' olan iç içe bir yapıda içteki print('*') toplam kaç kez çalışır?",
      "options": {
        "A": "7",
        "B": "12",
        "C": "3",
        "D": "4"
      },
      "answer": "B",
      "explanation": "Dış döngünün her 1 turunda iç döngü baştan sona 4 kez çalışır: 3 × 4 = 12 kez."
    },
    {
      "id": "alg-46",
      "num": 46,
      "course": "algoritma",
      "topic": "0.5 · for Döngüsü ve range()",
      "question": "kelime = 'ANKARA' için:\nsayac = 0\nfor harf in kelime:\n    if harf == 'A':\n        sayac += 1\nprint(sayac) çıktısı nedir?",
      "options": {
        "A": "1",
        "B": "2",
        "C": "3",
        "D": "6"
      },
      "answer": "C",
      "explanation": "for döngüsü stringin karakterlerini tek tek gezer. 'ANKARA' içinde 3 adet 'A' harfi bulunduğundan sayac 3 olur."
    },
    {
      "id": "alg-47",
      "num": 47,
      "course": "algoritma",
      "topic": "0.5 · for Döngüsü ve range()",
      "question": "1'den 20'ye kadar (20 dahil) çift sayıların toplamını tek bir range adımıyla hesaplamak için en verimli döngü başlığı hangisidir?",
      "options": {
        "A": "for i in range(2, 20, 2):",
        "B": "for i in range(2, 21, 2):",
        "C": "for i in range(1, 21, 2):",
        "D": "for i in range(0, 20, 1):"
      },
      "answer": "B",
      "explanation": "2'den başlayıp ikişer artarak 20'yi de dahil etmesi için bitiş değeri 21 (veya 22) olmalıdır: range(2, 21, 2)."
    },
    {
      "id": "alg-48",
      "num": 48,
      "course": "algoritma",
      "topic": "0.6 · while Döngüsü, break ve continue",
      "question": "for döngüsü yerine özellikle while döngüsünün tercih edildiği en tipik durum hangisidir?",
      "options": {
        "A": "Bir listenin tüm elemanlarını sırayla yazdırmak",
        "B": "Döngünün kaç tur çalışacağının önceden belli olmadığı, belirli bir koşul bozulana (ör. kullanıcı '0' girene) kadar sürecek işlemler",
        "C": "Sabit 10 kez Merhaba yazdırmak",
        "D": "İki sayıyı toplamak"
      },
      "answer": "B",
      "explanation": "Tekrar sayısı önceden biliniyorsa veya bir koleksiyon geziliyorsa 'for'; bir koşul sağlandığı sürece (tekrar sayısı belirsizken) devam edilecekse 'while' idealdir."
    },
    {
      "id": "alg-49",
      "num": 49,
      "course": "algoritma",
      "topic": "0.6 · while Döngüsü, break ve continue",
      "question": "i = 1\nwhile i < 8:\n    i *= 2\nprint(i) kodunun ekran çıktısı nedir?",
      "options": {
        "A": "4",
        "B": "7",
        "C": "8",
        "D": "16"
      },
      "answer": "C",
      "explanation": "i=1 (<8) -> 2; i=2 (<8) -> 4; i=4 (<8) -> 8. Sonraki kontrolde 8 < 8 False olduğu için döngü biter ve print(i) 8 yazdırır."
    },
    {
      "id": "alg-50",
      "num": 50,
      "course": "algoritma",
      "topic": "0.6 · while Döngüsü, break ve continue",
      "question": "Bir while döngüsünün içinde koşulu değiştiren sayaç güncellemesi (ör. i += 1) unutulursa ne gerçekleşir?",
      "options": {
        "A": "Döngü tek tur çalışıp kendiliğinden durur",
        "B": "SyntaxError hatası verir",
        "C": "Koşul hep True kalacağı için sonsuz döngü (infinite loop) oluşur",
        "D": "Python otomatik olarak i'yi 1 artırır"
      },
      "answer": "C",
      "explanation": "while döngüsü sayacı otomatik artırmaz; koşulu False yapacak güncelleme veya break yoksa program sonsuz döngüye girer."
    },
    {
      "id": "alg-51",
      "num": 51,
      "course": "algoritma",
      "topic": "0.6 · while Döngüsü, break ve continue",
      "question": "Döngü içinde kullanılan 'break' ve 'continue' deyimlerinin farkı nedir?",
      "options": {
        "A": "break o turu atlar; continue döngüyü tamamen bitirir",
        "B": "break döngüyü anında tamamen sonlandırır; continue yalnızca o turdaki kalan satırları atlayıp döngünün bir sonraki turuna geçer",
        "C": "break sadece while'da, continue sadece for'da çalışır",
        "D": "İkisi de programı tamamen kapatır"
      },
      "answer": "B",
      "explanation": "break döngüden tamamen çıkılmasını sağlar; continue ise o anki adımı kesip döngü başındaki sonraki tura atlar."
    },
    {
      "id": "alg-52",
      "num": 52,
      "course": "algoritma",
      "topic": "0.6 · while Döngüsü, break ve continue",
      "question": "for i in range(1, 6):\n    if i == 3:\n        continue\n    if i == 5:\n        break\n    print(i, end=' ') çıktısı nedir?",
      "options": {
        "A": "1 2 4",
        "B": "1 2 3 4",
        "C": "1 2",
        "D": "1 2 4 5"
      },
      "answer": "A",
      "explanation": "i=1 yazar, i=2 yazar, i=3'te continue ile print atlanır, i=4 yazar, i=5'te break ile döngü tamamen sonlanır -> Çıktı: 1 2 4."
    },
    {
      "id": "alg-53",
      "num": 53,
      "course": "algoritma",
      "topic": "0.6 · while Döngüsü, break ve continue",
      "question": "i = 0\nwhile i < 5:\n    if i == 2:\n        continue\n    print(i)\n    i += 1\nkodu çalıştırıldığında ne olur?",
      "options": {
        "A": "0, 1, 3, 4 yazdırır ve biter",
        "B": "0 ve 1 yazdırdıktan sonra i=2'de i+=1 satırına hiç ulaşamadığı için sonsuz döngüye girer",
        "C": "0, 1, 2, 3, 4 yazdırır",
        "D": "Hiçbir şey yazdırmaz"
      },
      "answer": "B",
      "explanation": "Çok önemli sınav tuzağı! while içinde continue'dan sonra i += 1 yer alıyorsa, i=2 olduğunda continue sürekli başa döner, i hep 2 kalır ve sonsuz döngü oluşur!"
    },
    {
      "id": "alg-54",
      "num": 54,
      "course": "algoritma",
      "topic": "0.6 · while Döngüsü, break ve continue",
      "question": "sayi = 4582\nbasamak = 0\nwhile sayi > 0:\n    sayi //= 10\n    basamak += 1\nprint(basamak) kodu neyi hesaplar ve çıktısı kaçtır?",
      "options": {
        "A": "Rakamları toplamını hesaplar, çıktı 19",
        "B": "Basamak sayısını hesaplar, çıktı 4",
        "C": "İlk rakamı bulur, çıktı 4",
        "D": "Son rakamı bulur, çıktı 2"
      },
      "answer": "B",
      "explanation": "4582 -> 458 -> 45 -> 4 -> 0 olmak üzere sayı 0 olana kadar 4 kez 10'a tam bölünür ve pozitif tam sayının basamak sayısını (4) verir."
    },
    {
      "id": "alg-55",
      "num": 55,
      "course": "algoritma",
      "topic": "0.6 · while Döngüsü, break ve continue",
      "question": "Kullanıcı doğru şifreyi ('1234') girene kadar tekrar şifre soran menü kurgusunda 'while True:' döngüsünden çıkmak için doğru şifre girildiğinde hangi komut çalıştırılır?",
      "options": {
        "A": "continue",
        "B": "pass",
        "C": "break",
        "D": "else"
      },
      "answer": "C",
      "explanation": "while True: bilinçli kurulmuş bir sonsuz döngüdür; çıkış koşulu gerçekleştiğinde (if sifre == '1234':) break ile döngüden çıkılır."
    },
    {
      "id": "alg-56",
      "num": 56,
      "course": "algoritma",
      "topic": "0.6 · while Döngüsü, break ve continue",
      "question": "x = 10\nwhile x > 20:\n    print(x)\n    x -= 1\nkodu çalıştırıldığında ekrana ne yazar?",
      "options": {
        "A": "10",
        "B": "20",
        "C": "Hiçbir şey yazmaz (döngüye hiç girmez)",
        "D": "10'dan 20'ye kadar sayılar"
      },
      "answer": "C",
      "explanation": "while döngüsü giriş kontrollüdür; ilk kontrolde 10 > 20 koşulu False olduğu için döngü gövdesi 0 kez çalışır."
    },
    {
      "id": "alg-57",
      "num": 57,
      "course": "algoritma",
      "topic": "0.6 · while Döngüsü, break ve continue",
      "question": "Python'da bir for veya while döngüsünün sonuna eklenen 'else:' bloğu ne zaman çalışır?",
      "options": {
        "A": "Döngü break ile kırıldığında çalışır",
        "B": "Döngü break ile kesilmeden normal şekilde tamamlandığında çalışır",
        "C": "Döngünün her turunda çalışır",
        "D": "Döngülerde else kullanılamaz, SyntaxError verir"
      },
      "answer": "B",
      "explanation": "Python'a özgü bir özellik olarak for-else ve while-else yapısında 'else' bloğu, döngü 'break' ile yarıda kesilmediği takdirde döngü bitiminde çalışır."
    },
    {
      "id": "alg-58",
      "num": 58,
      "course": "algoritma",
      "topic": "1 · match-case Karar Yapısı",
      "question": "Python'da match-case yapısında hiçbir seçenek (case) eşleşmediğinde varsayılan olarak çalışan blok hangisidir?",
      "options": {
        "A": "default:",
        "B": "case else:",
        "C": "case _:",
        "D": "otherwise:"
      },
      "answer": "C",
      "explanation": "Python match-case yapısında joker (varsayılan) desen 'case _:' ile yazılır ve hiçbir case eşleşmediğinde çalışır."
    },
    {
      "id": "alg-59",
      "num": 59,
      "course": "algoritma",
      "topic": "1 · match-case Karar Yapısı",
      "question": "Python match-case yapısında C dilindeki switch-case'den farklı olarak her case bloğunun sonuna ne yazılmasına GEREK YOKTUR?",
      "options": {
        "A": "print",
        "B": "break",
        "C": "colon (:)",
        "D": "girinti (indentation)"
      },
      "answer": "B",
      "explanation": "Python'da match-case ilk eşleşen bloğu çalıştırır ve otomatik çıkar; C tarzı fall-through olmadığı için 'break' gerekmez."
    },
    {
      "id": "alg-60",
      "num": 60,
      "course": "algoritma",
      "topic": "1 · match-case Karar Yapısı",
      "question": "secim = input('Seçim: ') satırında kullanıcı klavyeden 2 yazıp Enter'a basarsa aşağıdaki hangi case eşleşir?",
      "options": {
        "A": "case 2:",
        "B": "case '2':",
        "C": "case 2.0:",
        "D": "Hiçbiri, input() int döndürür"
      },
      "answer": "B",
      "explanation": "input() fonksiyonu her zaman string (str) döndürür. int() ile dönüştürülmediği sürece kullanıcı 2 girdiğinde değer '2' olur; case 2 ile case '2' aynı değildir."
    },
    {
      "id": "alg-61",
      "num": 61,
      "course": "algoritma",
      "topic": "1 · match-case Karar Yapısı",
      "question": "match-case yapısında birden fazla seçeneği aynı sonuca bağlamak için hangi operatör kullanılır?",
      "options": {
        "A": "case 'Cumartesi' | 'Pazar':",
        "B": "case 'Cumartesi' && 'Pazar':",
        "C": "case 'Cumartesi', 'Pazar' ->",
        "D": "case 'Cumartesi' + 'Pazar':"
      },
      "answer": "A",
      "explanation": "Desenleri VEYA mantığıyla birleştirmek için dikey çizgi '|' kullanılır: case 'Cumartesi' | 'Pazar':"
    },
    {
      "id": "alg-62",
      "num": 62,
      "course": "algoritma",
      "topic": "2 · Koleksiyonlar (list, tuple, set, dict)",
      "question": "Aşağıdaki Python veri yapılarından hangisi sıralıdır ancak elemanları sonradan DEĞİŞTİRİLEMEZ (immutable)?",
      "options": {
        "A": "list (liste)",
        "B": "tuple (demet)",
        "C": "set (küme)",
        "D": "dict (sözlük)"
      },
      "answer": "B",
      "explanation": "Tuple (demet) parantez () ile tanımlanır, sıralıdır, tekrar içerebilir ancak elemanları değiştirilemez; konum[0] = 50 yazmak TypeError üretir."
    },
    {
      "id": "alg-63",
      "num": 63,
      "course": "algoritma",
      "topic": "2 · Koleksiyonlar (list, tuple, set, dict)",
      "question": "Python'da boş bir küme (set) oluşturmak için doğru ifade hangisidir?",
      "options": {
        "A": "{}",
        "B": "[]",
        "C": "set()",
        "D": "()"
      },
      "answer": "C",
      "explanation": "Dikkat! Tek başına '{}' boş bir sözlük (dict) oluşturur. Boş küme oluşturmak için mutlaka set() kullanılmalıdır."
    },
    {
      "id": "alg-64",
      "num": 64,
      "course": "algoritma",
      "topic": "2 · Koleksiyonlar (list, tuple, set, dict)",
      "question": "meyveler = ['elma', 'muz', 'armut', 'kiraz'] listesi için meyveler[-1] ve meyveler[1:3] çıktıları sırasıyla nedir?",
      "options": {
        "A": "'elma' ve ['muz', 'armut', 'kiraz']",
        "B": "'kiraz' ve ['muz', 'armut']",
        "C": "'kiraz' ve ['elma', 'muz', 'armut']",
        "D": "'armut' ve ['muz', 'armut']"
      },
      "answer": "B",
      "explanation": "-1 indeksi son elemanı ('kiraz') verir. Dilimlemede [1:3] başlangıç indeksini (1: 'muz') dahil eder, bitiş indeksini (3) dahil ETMEZ → ['muz', 'armut']."
    },
    {
      "id": "alg-65",
      "num": 65,
      "course": "algoritma",
      "topic": "2 · Koleksiyonlar (list, tuple, set, dict)",
      "question": "katilimcilar = ['Ada', 'Ece', 'Ada', 'Mert'] listesindeki tekrarlı kayıtları tekilleştirmek için en uygun yapı hangisidir?",
      "options": {
        "A": "tuple(katilimcilar)",
        "B": "list(katilimcilar)",
        "C": "set(katilimcilar)",
        "D": "str(katilimcilar)"
      },
      "answer": "C",
      "explanation": "set (küme) benzersiz elemanları tutar; set(katilimcilar) tekrar eden 'Ada' kaydını otomatik olarak teke indirir."
    },
    {
      "id": "alg-66",
      "num": 66,
      "course": "algoritma",
      "topic": "2 · Koleksiyonlar (list, tuple, set, dict)",
      "question": "Ürün kodundan ürün fiyatına ('K01' → 15 TL) hızlıca ulaşmak için hangi koleksiyon yapısı seçilmelidir?",
      "options": {
        "A": "dict (sözlük)",
        "B": "set (küme)",
        "C": "tuple (demet)",
        "D": "range"
      },
      "answer": "A",
      "explanation": "Anahtar-değer (key-value) eşleşmesi gerektiren durumlarda dictionary (sözlük) kullanılır: fiyatlar = {'K01': 15}."
    },
    {
      "id": "alg-67",
      "num": 67,
      "course": "algoritma",
      "topic": "3 · Koleksiyonlarda Döngüler",
      "question": "Bir listede hem elemanın sıra numarasını (indeksini) hem de değerini aynı anda almak için hangi yerleşik fonksiyon kullanılır?",
      "options": {
        "A": "zip()",
        "B": "enumerate()",
        "C": "reversed()",
        "D": "dir()"
      },
      "answer": "B",
      "explanation": "for i, isim in enumerate(isimler, start=1): yapısı hem sayacı/indeksi hem de elemanın kendisini verir."
    },
    {
      "id": "alg-68",
      "num": 68,
      "course": "algoritma",
      "topic": "3 · Koleksiyonlarda Döngüler",
      "question": "fiyatlar = {'kalem': 15, 'defter': 40} sözlüğünde hem ürün adını hem fiyatını döngüde birlikte almak için hangi metot çağrılır?",
      "options": {
        "A": "fiyatlar.keys()",
        "B": "fiyatlar.values()",
        "C": "fiyatlar.items()",
        "D": "fiyatlar.split()"
      },
      "answer": "C",
      "explanation": "Sözlük üzerinde doğrudan döngü kurulursa sadece anahtarlar gelir; .items() metodu (anahtar, değer) çiftlerini birlikte verir."
    },
    {
      "id": "alg-69",
      "num": 69,
      "course": "algoritma",
      "topic": "3 · Koleksiyonlarda Döngüler",
      "question": "notlar = [60, 80, 70, 90] listesinin ortalamasını hazır fonksiyonlarla doğru hesaplayan ifade hangisidir?",
      "options": {
        "A": "avg(notlar)",
        "B": "notlar.sum() / notlar.len()",
        "C": "sum(notlar) / len(notlar)",
        "D": "max(notlar) / min(notlar)"
      },
      "answer": "C",
      "explanation": "Python'da sum() ve len() nesne metodu değil yerleşik fonksiyondur; ortalama sum(notlar) / len(notlar) ile hesaplanır."
    },
    {
      "id": "alg-70",
      "num": 70,
      "course": "algoritma",
      "topic": "3 · Koleksiyonlarda Döngüler",
      "question": "sinif = [[60, 80, 90], [40, 50, 75]] şeklinde iç içe bir listede her öğrencinin kendi not ortalamasını hesaplamak için toplam değişkeni nerede sıfırlanmalıdır?",
      "options": {
        "A": "Dış döngüden önce bir kez",
        "B": "Dış döngünün içinde, iç döngüden hemen önce",
        "C": "İç döngünün her adımında",
        "D": "Her iki döngü bittikten sonra"
      },
      "answer": "B",
      "explanation": "Her öğrenci için yeni bir ortalama hesaplanacağından 'toplam = 0' dış döngünün her turunun başında (iç döngüden hemen önce) sıfırlanmalıdır."
    },
    {
      "id": "alg-71",
      "num": 71,
      "course": "algoritma",
      "topic": "4 · String Metotları",
      "question": "metin = 'merHaba python' tanımlandıktan sonra metin.upper() çağrılıyor ama atama yapılmıyor. Ardından print(metin) yazılırsa ne çıkar?",
      "options": {
        "A": "MERHABA PYTHON",
        "B": "merHaba python",
        "C": "Merhaba Python",
        "D": "None"
      },
      "answer": "B",
      "explanation": "Python'da stringler değiştirilemez (immutable). String metotları yeni bir string döndürür; yeniden atama yapılmazsa orijinal değişken değişmez."
    },
    {
      "id": "alg-72",
      "num": 72,
      "course": "algoritma",
      "topic": "4 · String Metotları",
      "question": "'  EVET  '.strip().lower() ifadesinin ürettiği sonuç nedir?",
      "options": {
        "A": "'  evet  '",
        "B": "'EVET'",
        "C": "'evet'",
        "D": "True"
      },
      "answer": "C",
      "explanation": "strip() kenarlardaki boşlukları siler ('EVET'), ardından zincirleme çağrılan lower() tüm harfleri küçültür ('evet')."
    },
    {
      "id": "alg-73",
      "num": 73,
      "course": "algoritma",
      "topic": "4 · String Metotları",
      "question": "'Ada,Ece,Mert'.split(',') ve ' - '.join(['Ada', 'Ece', 'Mert']) ifadelerinin dönüş tipleri sırasıyla nedir?",
      "options": {
        "A": "list ve str",
        "B": "str ve list",
        "C": "tuple ve str",
        "D": "list ve tuple"
      },
      "answer": "A",
      "explanation": "split(',') metni virgüllerden bölerek liste (list) döndürür; ' - '.join(...) ise listeyi birleştirerek metin (str) döndürür."
    },
    {
      "id": "alg-74",
      "num": 74,
      "course": "algoritma",
      "topic": "4 · String Metotları",
      "question": "Bir string içinde aranan parça BULUNAMADIĞINDA find() ve index() metotları nasıl davranır?",
      "options": {
        "A": "İkisi de -1 döndürür",
        "B": "find() -1 döndürür, index() hata (ValueError) üretir",
        "C": "find() False döndürür, index() None döndürür",
        "D": "find() hata üretir, index() -1 döndürür"
      },
      "answer": "B",
      "explanation": "metin.find('java') eşleşme bulamazsa -1 döndürür; metin.index('java') ise eşleşme yoksa ValueError hatası fırlatır."
    },
    {
      "id": "alg-75",
      "num": 75,
      "course": "algoritma",
      "topic": "4 · String Metotları",
      "question": "Aşağıdaki isdigit() çağrılarından hangisi True döndürür?",
      "options": {
        "A": "'12.5'.isdigit()",
        "B": "'-42'.isdigit()",
        "C": "'123'.isdigit()",
        "D": "'12a'.isdigit()"
      },
      "answer": "C",
      "explanation": "Nokta (.) ve eksi işareti (-) rakam karakteri olmadığı için '12.5'.isdigit() ve '-42'.isdigit() False döndürür. Yalnızca '123'.isdigit() True üretir."
    },
    {
      "id": "alg-76",
      "num": 76,
      "course": "algoritma",
      "topic": "4 · String Metotları",
      "question": "'42'.zfill(5) ve f'{83.456:.2f}' ifadelerinin çıktıları sırasıyla nedir?",
      "options": {
        "A": "'42000' ve '83.45'",
        "B": "'00042' ve '83.46'",
        "C": "'   42' ve '83.456'",
        "D": "'00042' ve '83.4'"
      },
      "answer": "B",
      "explanation": "zfill(5) metni 5 karaktere tamamlamak için soluna sıfır ekler ('00042'). :.2f ise ondalık sayıyı virgülden sonra 2 basamağa yuvarlayarak biçimlendirir ('83.46')."
    },
    {
      "id": "alg-77",
      "num": 77,
      "course": "algoritma",
      "topic": "4 · String Metotları",
      "question": "ad = '  ECE DEMIR  ' verisini temiz bir kullanıcı adına ('ece_demir') dönüştüren doğru metot zinciri hangisidir? (Uygulama 4)",
      "options": {
        "A": "ad.lower().replace(' ', '_')",
        "B": "ad.strip().lower().replace(' ', '_')",
        "C": "ad.split().upper().join('_')",
        "D": "ad.lstrip().rstrip().title()"
      },
      "answer": "B",
      "explanation": "Önce strip() ile kenar boşlukları kaldırılır ('ECE DEMIR'), lower() ile küçültülür ('ece demir') ve replace(' ', '_') ile aradaki boşluk alt çizgi yapılır ('ece_demir')."
    },
    {
      "id": "alg-78",
      "num": 78,
      "course": "algoritma",
      "topic": "4 · String Metotları",
      "question": "'rapor.pdf' dosya adının sonundaki '.pdf' uzantısını güvenle kaldırmak ve uzantısını kontrol etmek için hangi iki metot uygundur?",
      "options": {
        "A": "removesuffix('.pdf') ve endswith('.pdf')",
        "B": "rstrip('.pdf') ve find('.pdf')",
        "C": "removeprefix('.pdf') ve startswith('.pdf')",
        "D": "pop('.pdf') ve isalpha()"
      },
      "answer": "A",
      "explanation": "endswith('.pdf') uzantıyı True/False olarak kontrol eder; removesuffix('.pdf') ise yalnızca tam son eki kaldırır."
    },
    {
      "id": "alg-79",
      "num": 79,
      "course": "algoritma",
      "topic": "5 · Liste ve Koleksiyon Metotları",
      "question": "notlar = [60, 80, 70] listesi için 'notlar = notlar.append(90)' yazıldığında notlar değişkeninin yeni değeri ne olur?",
      "options": {
        "A": "[60, 80, 70, 90]",
        "B": "90",
        "C": "None",
        "D": "TypeError hatası"
      },
      "answer": "C",
      "explanation": "Çok önemli sınav tuzağı! append() listeyi yerinde (in-place) değiştirir ve geriye None döndürür. Sonucu değişkene geri atarsanız listenizi kaybedip None yaparsınız!"
    },
    {
      "id": "alg-80",
      "num": 80,
      "course": "algoritma",
      "topic": "5 · Liste ve Koleksiyon Metotları",
      "question": "Listenin sonuna tek bir eleman olarak değil, [55, 75] listesindeki birden fazla elemanı ayrı ayrı eklemek için hangi metot kullanılır?",
      "options": {
        "A": "notlar.append([55, 75])",
        "B": "notlar.extend([55, 75])",
        "C": "notlar.insert(0, 55)",
        "D": "notlar.add(55, 75)"
      },
      "answer": "B",
      "explanation": "append([55, 75]) listeyi tek bir alt liste elemanı olarak ekler; extend([55, 75]) ise elemanları açarak tek tek listeye ekler."
    },
    {
      "id": "alg-81",
      "num": 81,
      "course": "algoritma",
      "topic": "5 · Liste ve Koleksiyon Metotları",
      "question": "liste.remove(x) ile liste.pop() metotları arasındaki temel fark nedir?",
      "options": {
        "A": "remove() indekse göre siler, pop() değere göre siler",
        "B": "remove(x) ilk eşleşen değeri siler (None döner); pop() indeksteki (varsayılan son) elemanı çıkarıp değerini döndürür",
        "C": "remove() tüm listeyi siler, pop() kopyalar",
        "D": "İkisi tamamen aynı işi yapar"
      },
      "answer": "B",
      "explanation": "remove(değer) verilen değere sahip ilk elemanı siler. pop(indeks) ise konumdaki elemanı listeden çıkarır ve o elemanı döndürür."
    },
    {
      "id": "alg-82",
      "num": 82,
      "course": "algoritma",
      "topic": "5 · Liste ve Koleksiyon Metotları",
      "question": "sayilar.sort() ile sorted(sayilar) arasındaki fark nedir?",
      "options": {
        "A": "sort() yeni liste üretir; sorted() orijinal listeyi değiştirir",
        "B": "sort() orijinal listeyi yerinde sıralar (None döner); sorted() orijinali bozmadan yeni sıralı liste döndürür",
        "C": "sorted() yalnızca stringlerde çalışır",
        "D": "sort() büyükten küçüğe sıralayamaz"
      },
      "answer": "B",
      "explanation": "sayilar.sort() listeyi yerinde değiştirir. sorted(sayilar) orijinal listeye dokunmadan yeni bir liste döndürür."
    },
    {
      "id": "alg-83",
      "num": 83,
      "course": "algoritma",
      "topic": "5 · Liste ve Koleksiyon Metotları",
      "question": "len(liste) ile liste.count(5) arasındaki fark nedir? (Kendini Kontrol Et - Soru 6)",
      "options": {
        "A": "len() listedeki toplam eleman sayısını, count(5) ise 5 değerinin kaç kez geçtiğini verir",
        "B": "len() son elemanı, count(5) 5. indeksi verir",
        "C": "İkisi de toplam eleman sayısını verir",
        "D": "count(5) ilk 5 elemanı sayar"
      },
      "answer": "A",
      "explanation": "len(liste) koleksiyonun toplam uzunluğunu verirken, liste.count(5) yalnızca 5 değerinin listede kaç defa tekrarlandığını sayar."
    },
    {
      "id": "alg-84",
      "num": 84,
      "course": "algoritma",
      "topic": "5 · Liste ve Koleksiyon Metotları",
      "question": "sozluk = {'Ada': 85, 'Ece': 90} sözlüğünde olmayan bir anahtarı hata almadan varsayılan 0 değeriyle okumak için ne yazılır?",
      "options": {
        "A": "sozluk['Mert']",
        "B": "sozluk.find('Mert', 0)",
        "C": "sozluk.get('Mert', 0)",
        "D": "sozluk.discard('Mert')"
      },
      "answer": "C",
      "explanation": "sozluk['Mert'] KeyError hatası üretir. sozluk.get('Mert', 0) ise anahtar yoksa hata vermeden ikinci parametreyi (0) döndürür."
    },
    {
      "id": "alg-85",
      "num": 85,
      "course": "algoritma",
      "topic": "5 · Liste ve Koleksiyon Metotları",
      "question": "a = {1, 2, 3} kümesinden eleman silerken eleman kümede olmasa bile hata vermeyen metot hangisidir?",
      "options": {
        "A": "a.discard(99)",
        "B": "a.remove(99)",
        "C": "a.pop(99)",
        "D": "a.delete(99)"
      },
      "answer": "A",
      "explanation": "Set'te discard(x) eleman varsa siler, yoksa hata üretmez. remove(x) ise eleman yoksa KeyError üretir."
    },
    {
      "id": "alg-86",
      "num": 86,
      "course": "algoritma",
      "topic": "6 · Metot Keşfi ve Karma Uygulama",
      "question": "Daha önce görmediğimiz bir veri tipinin sahip olduğu metotları ve bir metodun açıklamasını Python'da keşfetmek için hangi üçlü kullanılır?",
      "options": {
        "A": "input(), print(), format()",
        "B": "type(veri), dir(veri), help(tip.metot)",
        "C": "len(veri), sum(veri), max(veri)",
        "D": "open(), read(), close()"
      },
      "answer": "B",
      "explanation": "1) type(veri) ile veri tipi bulunur, 2) dir(veri) ile kullanılabilir metot isimleri listelenir, 3) help(str.replace) ile parametre ve dönüş açıklaması okunur."
    },
    {
      "id": "alg-87",
      "num": 87,
      "course": "algoritma",
      "topic": "6 · Metot Keşfi ve Karma Uygulama",
      "question": "Öğrenci yönetim menüsünde (Bölüm 7) kullanıcı adını listeye eklemeden önce 'ad = input(...).strip().lower()' yapılmasının amacı nedir?",
      "options": {
        "A": "Programı hızlandırmak",
        "B": "Kenar boşluklarını temizleyip büyük/küçük harf farkından doğacak mükerrer kayıtları ('Ada' ve ' ada ') önlemek",
        "C": "Stringi tam sayıya çevirmek",
        "D": "Listeyi ters çevirmek"
      },
      "answer": "B",
      "explanation": "strip().lower() ile girdiler standart hale getirilir; böylece boşluk girilmesi ('   ' -> '') yakalanır ve 'ADA' ile 'ada' aynı kayıt olarak kontrol edilir."
    },
    {
      "id": "alg-88",
      "num": 88,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Değişkenler, Veri Tipleri ve Girdi-Çıktı",
      "question": "Programlamada değişkenlerin temel kullanım amacı nedir?",
      "options": {
        "A": "Programın çalışma hızını artırmak",
        "B": "Verileri saklamak ve gerektiğinde kullanmak",
        "C": "Programdaki hataları otomatik düzeltmek",
        "D": "Döngülerin çalışmasını engellemek",
        "E": "Programı sonlandırmak"
      },
      "answer": "B",
      "explanation": "Değişkenler, program çalışma süresince verileri bellekte adlandırılmış alanlarda saklamak ve gerektiğinde tekrar kullanmak/güncellemek için kullanılır."
    },
    {
      "id": "alg-89",
      "num": 89,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Değişkenler, Veri Tipleri ve Girdi-Çıktı",
      "question": "Python'un dinamik veri tipi özelliği ne anlama gelir?",
      "options": {
        "A": "Bütün değişkenlerin tam sayı olması",
        "B": "Değişkenlerin değerlerinin değiştirilememesi",
        "C": "Her değişkenin veri tipinin önceden belirtilmesi",
        "D": "Değişkenin veri tipinin atanan değere göre belirlenmesi",
        "E": "Değişkenlerin yalnızca metin saklayabilmesi"
      },
      "answer": "D",
      "explanation": "Python dinamik tipli bir dildir: değişken oluştururken veri tipini önceden yazmak gerekmez; tip, atanan değere göre çalışma zamanında otomatik belirlenir."
    },
    {
      "id": "alg-90",
      "num": 90,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Değişkenler, Veri Tipleri ve Girdi-Çıktı",
      "question": "Python'da tam sayıları temsil etmek için hangi veri tipi kullanılır?",
      "options": {
        "A": "int",
        "B": "str",
        "C": "float",
        "D": "bool",
        "E": "list"
      },
      "answer": "A",
      "explanation": "Tam sayılar (ör. -5, 0, 85) Python'da int (integer) veri tipi ile temsil edilir."
    },
    {
      "id": "alg-91",
      "num": 91,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Değişkenler, Veri Tipleri ve Girdi-Çıktı",
      "question": "True ve False değerlerini saklamak için hangi veri tipi kullanılır?",
      "options": {
        "A": "float",
        "B": "int",
        "C": "bool",
        "D": "str",
        "E": "tuple"
      },
      "answer": "C",
      "explanation": "Mantıksal doğruluk değerleri olan True ve False, bool (boolean) veri tipindedir."
    },
    {
      "id": "alg-92",
      "num": 92,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Değişkenler, Veri Tipleri ve Girdi-Çıktı",
      "question": "Python'da input() fonksiyonu kullanıcıdan aldığı veriyi varsayılan olarak hangi veri tipinde döndürür?",
      "options": {
        "A": "int",
        "B": "float",
        "C": "bool",
        "D": "list",
        "E": "str"
      },
      "answer": "E",
      "explanation": "input() fonksiyonu kullanıcı sayı girse bile her zaman str (metin) veri tipinde değer döndürür; sayısal işlem için int() veya float() ile dönüştürülmelidir."
    },
    {
      "id": "alg-93",
      "num": 93,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Değişkenler, Veri Tipleri ve Girdi-Çıktı",
      "question": "print() fonksiyonunun temel görevi nedir?",
      "options": {
        "A": "Kullanıcıdan veri almak",
        "B": "Veri tipini değiştirmek",
        "C": "Ekrana çıktı vermek",
        "D": "Değişken oluşturmak",
        "E": "Koşul kontrolü yapmak"
      },
      "answer": "C",
      "explanation": "print() fonksiyonu verilen değerleri veya metinleri standart çıktıya (ekrana/konsola) yazdırmak için kullanılır."
    },
    {
      "id": "alg-94",
      "num": 94,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Değişkenler, Veri Tipleri ve Girdi-Çıktı",
      "question": "Bir değişkenin veri tipini öğrenmek için hangi fonksiyon kullanılır?",
      "options": {
        "A": "type()",
        "B": "print()",
        "C": "input()",
        "D": "len()",
        "E": "range()"
      },
      "answer": "A",
      "explanation": "type(degisken) fonksiyonu, kendisine verilen değişkenin veya değerin veri tipini (ör. <class 'int'>) döndürür."
    },
    {
      "id": "alg-95",
      "num": 95,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Değişkenler, Veri Tipleri ve Girdi-Çıktı",
      "question": "Python'da f-string kullanımının temel amacı nedir?",
      "options": {
        "A": "Metindeki boşlukları silmek",
        "B": "Metni tam sayıya dönüştürmek",
        "C": "Metnin uzunluğunu hesaplamak",
        "D": "Değişkenlerin değerlerini metin içerisinde kullanmak",
        "E": "Metindeki karakterleri sıralamak"
      },
      "answer": "D",
      "explanation": "f-string (f\"...\"), süslü parantez {} içine yazılan değişken ve ifadelerin değerlerini doğrudan metnin içine yerleştirmek için kullanılır."
    },
    {
      "id": "alg-96",
      "num": 96,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Operatörler",
      "question": "Python'da = operatörü hangi amaçla kullanılır?",
      "options": {
        "A": "Eşitlik kontrolü yapmak",
        "B": "Değişkene değer atamak",
        "C": "Veri tiplerini karşılaştırmak",
        "D": "Bölme işlemi yapmak",
        "E": "Mantıksal işlem yapmak"
      },
      "answer": "B",
      "explanation": "Tek eşittir (=) atama operatörüdür ve sağdaki değeri soldaki değişkene atar. Eşitlik kontrolü için == kullanılır."
    },
    {
      "id": "alg-97",
      "num": 97,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Operatörler",
      "question": "İki değerin birbirine eşit olup olmadığını kontrol etmek için hangi operatör kullanılır?",
      "options": {
        "A": "=",
        "B": "!=",
        "C": ">=",
        "D": "%",
        "E": "=="
      },
      "answer": "E",
      "explanation": "İki değerin eşitliğini kontrol eden karşılaştırma operatörü == (çift eşittir) operatörüdür ve True veya False döndürür."
    },
    {
      "id": "alg-98",
      "num": 98,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Operatörler",
      "question": "Mod alma operatörünün (%) görevi nedir?",
      "options": {
        "A": "Bir sayının yüzdesini hesaplamak",
        "B": "İki sayıyı çarpmak",
        "C": "İki sayıyı karşılaştırmak",
        "D": "Bölme işleminin bölümünü bulmak",
        "E": "Bölme işleminden kalan değeri bulmak"
      },
      "answer": "E",
      "explanation": "Mod (%) operatörü bir bölme işleminden elde edilen kalan değeri verir (ör. 10 % 3 -> 1)."
    },
    {
      "id": "alg-99",
      "num": 99,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Operatörler",
      "question": "Python'da // operatörü hangi işlemi gerçekleştirir?",
      "options": {
        "A": "Mod alma",
        "B": "Taban bölmesi (Tam bölme)",
        "C": "Üs alma",
        "D": "Normal bölme",
        "E": "Çarpma"
      },
      "answer": "B",
      "explanation": "// operatörü taban bölmesi (tam bölme) yapar ve bölümün ondalık kısmını atarak tam kısmını döndürür (ör. 51 // 10 -> 5)."
    },
    {
      "id": "alg-100",
      "num": 100,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Operatörler",
      "question": "and mantıksal operatörüyle birleştirilen iki koşulun sonucunun True olması için hangi durum gereklidir?",
      "options": {
        "A": "En az bir koşulun doğru olması",
        "B": "İki koşulun da yanlış olması",
        "C": "Koşullardan yalnızca birinin doğru olması",
        "D": "İki koşulun da doğru olması",
        "E": "İlk koşulun yanlış olması"
      },
      "answer": "D",
      "explanation": "and (VE) operatörü yalnızca birleştirilen tüm koşullar True olduğunda True sonucunu üretir; biri bile False ise sonuç False olur."
    },
    {
      "id": "alg-101",
      "num": 101,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Operatörler",
      "question": "or mantıksal operatörünün sonucu hangi durumda True olur?",
      "options": {
        "A": "Koşullardan en az biri doğru olduğunda",
        "B": "Yalnızca iki koşul da yanlış olduğunda",
        "C": "Yalnızca ilk koşul doğru olduğunda",
        "D": "Yalnızca ikinci koşul doğru olduğunda",
        "E": "İki koşulun veri tipi aynı olduğunda"
      },
      "answer": "A",
      "explanation": "or (VEYA) operatörü koşullardan en az biri True olduğunda True döndürür; yalnızca tüm koşullar False iken False olur."
    },
    {
      "id": "alg-102",
      "num": 102,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Operatörler",
      "question": "not operatörünün görevi nedir?",
      "options": {
        "A": "İki koşulu birleştirmek",
        "B": "İki sayıyı karşılaştırmak",
        "C": "Mantıksal değeri tersine çevirmek",
        "D": "Değişkenin değerini silmek",
        "E": "Programı durdurmak"
      },
      "answer": "C",
      "explanation": "not (DEĞİL) operatörü mantıksal değeri tersine çevirir: not True -> False, not False -> True."
    },
    {
      "id": "alg-103",
      "num": 103,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Karar Yapıları",
      "question": "if yapısı hangi amaçla kullanılır?",
      "options": {
        "A": "Bir işlemi sürekli tekrarlamak",
        "B": "Kullanıcıdan veri almak",
        "C": "Bir liste oluşturmak",
        "D": "Belirli bir koşula göre işlem gerçekleştirmek",
        "E": "Değişkenin veri tipini değiştirmek"
      },
      "answer": "D",
      "explanation": "if karar yapısı, belirtilen koşul True olduğunda ilgili kod bloğunun çalışmasını sağlar."
    },
    {
      "id": "alg-104",
      "num": 104,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Karar Yapıları",
      "question": "elif ifadesinin kullanım amacı nedir?",
      "options": {
        "A": "Döngüden çıkmak",
        "B": "İlk koşulu tekrar çalıştırmak",
        "C": "Önceki koşullar sağlanmadığında alternatif bir koşulu kontrol etmek",
        "D": "Tüm koşulları aynı anda çalıştırmak",
        "E": "Programı baştan başlatmak"
      },
      "answer": "C",
      "explanation": "elif (else if), kendisinden önceki if/elif koşulları False olduğunda yeni bir alternatif koşulu kontrol etmek için kullanılır."
    },
    {
      "id": "alg-105",
      "num": 105,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Karar Yapıları",
      "question": "Bir if-elif-else yapısında else bloğu ne zaman çalışır?",
      "options": {
        "A": "Önceki koşulların hiçbiri sağlanmadığında",
        "B": "İlk koşul doğru olduğunda",
        "C": "Her durumda",
        "D": "Program başlatıldığında",
        "E": "Bütün koşullar doğru olduğunda"
      },
      "answer": "A",
      "explanation": "else bloğu, aynı zincirdeki if ve elif koşullarının hiçbiri sağlanmadığında (hepsi False olduğunda) varsayılan olarak çalışır."
    },
    {
      "id": "alg-106",
      "num": 106,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Karar Yapıları",
      "question": "Python'da girintilerin (indentation) önemi nedir?",
      "options": {
        "A": "Değişkenlerin veri tipini belirler.",
        "B": "Programdaki yorum satırlarını oluşturur.",
        "C": "Matematiksel işlemlerin sonucunu değiştirir.",
        "D": "Yalnızca kodun görünümünü düzenler.",
        "E": "Hangi komutların bir kod bloğuna ait olduğunu belirler."
      },
      "answer": "E",
      "explanation": "Python'da süslü parantez {} yerine girintiler (indentation) kullanılır; hangi satırların if, for, while veya fonksiyon bloğuna ait olduğunu girintiler belirler."
    },
    {
      "id": "alg-107",
      "num": 107,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Karar Yapıları",
      "question": "match-case yapısının temel kullanım amacı nedir?",
      "options": {
        "A": "Bir işlemi belirli sayıda tekrarlamak",
        "B": "Bir değeri farklı durumlarla eşleştirerek uygun işlemi gerçekleştirmek",
        "C": "Bir listenin elemanlarını sıralamak",
        "D": "Kullanıcıdan girdi almak",
        "E": "Bir değişkenin veri tipini öğrenmek"
      },
      "answer": "B",
      "explanation": "match-case yapısı, bir ifadeyi birden fazla olası durumla (case) karşılaştırıp eşleşen bloğu çalıştırmak için kullanılır."
    },
    {
      "id": "alg-108",
      "num": 108,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Karar Yapıları",
      "question": "match-case yapısında case _ hangi amaçla kullanılır?",
      "options": {
        "A": "Diğer durumlarla eşleşme olmadığında varsayılan işlemi gerçekleştirmek",
        "B": "Tüm durumları aynı anda çalıştırmak",
        "C": "Döngü oluşturmak",
        "D": "Değişkenin değerini sıfırlamak",
        "E": "Bir sonraki durumu atlamak"
      },
      "answer": "A",
      "explanation": "case _: joker (wildcard) desendir ve if-elif-else yapısındaki else gibi önceki case'lerin hiçbiri eşleşmediğinde çalışır."
    },
    {
      "id": "alg-109",
      "num": 109,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Döngüler ve Döngü Kontrolü",
      "question": "Python'da kullanılan iki temel döngü yapısı hangileridir?",
      "options": {
        "A": "if ve else",
        "B": "break ve continue",
        "C": "match ve case",
        "D": "for ve while",
        "E": "input ve print"
      },
      "answer": "D",
      "explanation": "Python'daki iki temel döngü yapısı for ve while döngüleridir."
    },
    {
      "id": "alg-110",
      "num": 110,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Döngüler ve Döngü Kontrolü",
      "question": "while döngüsünün temel çalışma mantığı nedir?",
      "options": {
        "A": "Her zaman bir kez çalışması",
        "B": "Bir listenin elemanlarını silmesi",
        "C": "Belirtilen koşul doğru olduğu sürece tekrarlanması",
        "D": "Yalnızca sayısal verilerle çalışması",
        "E": "Koşul yanlış olduğunda çalışmaya başlaması"
      },
      "answer": "C",
      "explanation": "while döngüsü, başındaki koşul True olduğu sürece içindeki kod bloğunu tekrar tekrar çalıştırır; koşul False olunca sonlanır."
    },
    {
      "id": "alg-111",
      "num": 111,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Döngüler ve Döngü Kontrolü",
      "question": "for döngüsü hangi durumda kullanıma daha uygundur?",
      "options": {
        "A": "Bir değişkenin veri tipini değiştirmek gerektiğinde",
        "B": "Bir koşulun sonucu yalnızca bir kez kontrol edileceğinde",
        "C": "Kullanıcıdan tek bir veri alınacağında",
        "D": "Programın sonlandırılması gerektiğinde",
        "E": "Bir koleksiyonun elemanları üzerinde sırasıyla işlem yapılacağında"
      },
      "answer": "E",
      "explanation": "for döngüsü bir liste, string, tuple veya range() gibi yinelenebilir (iterable) koleksiyonun elemanları üzerinde sırayla gezmek için en uygun yapıdır."
    },
    {
      "id": "alg-112",
      "num": 112,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Döngüler ve Döngü Kontrolü",
      "question": "Python'da range() fonksiyonunun temel görevi nedir?",
      "options": {
        "A": "Bir metni karakterlerine ayırmak",
        "B": "Belirli bir aralıkta tam sayılar oluşturmak",
        "C": "Bir listenin uzunluğunu bulmak",
        "D": "Koşulun sonucunu tersine çevirmek",
        "E": "Sayıları metne dönüştürmek"
      },
      "answer": "B",
      "explanation": "range(baslangic, bitis, adim) fonksiyonu belirli bir aralıkta düzenli artan veya azalan tam sayı dizisi üretir."
    },
    {
      "id": "alg-113",
      "num": 113,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Döngüler ve Döngü Kontrolü",
      "question": "range() fonksiyonunun bitiş değeriyle ilgili hangi ifade doğrudur?",
      "options": {
        "A": "Bitiş değeri her zaman dahil edilir.",
        "B": "Bitiş değeri oluşturulan sayı dizisine dahil edilmez.",
        "C": "Bitiş değeri başlangıç değerine eşit olmak zorundadır.",
        "D": "Bitiş değeri yalnızca negatif olabilir.",
        "E": "Bitiş değeri döngünün veri tipini belirler."
      },
      "answer": "B",
      "explanation": "range() fonksiyonunda bitiş (stop) değeri hariçtir; örneğin range(1, 6) ifadesi 1, 2, 3, 4, 5 sayılarını üretir, 6'yı dahil etmez."
    },
    {
      "id": "alg-114",
      "num": 114,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Döngüler ve Döngü Kontrolü",
      "question": "break komutunun görevi nedir?",
      "options": {
        "A": "Döngüyü baştan başlatmak",
        "B": "Döngünün yalnızca mevcut turunu atlamak",
        "C": "Döngü değişkenini sıfırlamak",
        "D": "Döngünün tekrar sayısını artırmak",
        "E": "İçinde bulunduğu döngüyü sonlandırmak"
      },
      "answer": "E",
      "explanation": "break komutu çalıştırıldığı anda içinde bulunduğu döngüyü tamamen sonlandırır ve döngüden sonraki satıra geçer."
    },
    {
      "id": "alg-115",
      "num": 115,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Döngüler ve Döngü Kontrolü",
      "question": "continue komutunun görevi nedir?",
      "options": {
        "A": "Programı tamamen sonlandırmak",
        "B": "Döngüyü tamamen sonlandırmak",
        "C": "Döngü koşulunu False yapmak",
        "D": "Mevcut turun kalan işlemlerini atlayarak sonraki tura geçmek",
        "E": "Döngü sayacını sıfırlamak"
      },
      "answer": "D",
      "explanation": "continue komutu o turdaki alt satırları çalıştırmadan atlar ve döngünün bir sonraki adımına (turuna) geçer."
    },
    {
      "id": "alg-116",
      "num": 116,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Döngüler ve Döngü Kontrolü",
      "question": "Döngülerde sayaç değişkeni hangi amaçla kullanılır?",
      "options": {
        "A": "Değişkenin veri tipini saklamak",
        "B": "Programın çıktısını gizlemek",
        "C": "Tekrar veya gerçekleşme sayısını takip etmek",
        "D": "Koşulları tamamen kaldırmak",
        "E": "Kullanıcı girdilerini silmek"
      },
      "answer": "C",
      "explanation": "Sayaç değişkeni (ör. hak, boslukSayisi, sayac) bir olayın kaç kez gerçekleştiğini veya döngünün kaç tur döndüğünü takip etmek için kullanılır."
    },
    {
      "id": "alg-117",
      "num": 117,
      "course": "algoritma",
      "topic": "Final Defteri · Teorik: Döngüler ve Döngü Kontrolü",
      "question": "Sonsuz döngü nedir?",
      "options": {
        "A": "Sonlanma koşulu gerçekleşmediği için sürekli çalışan döngü",
        "B": "Hiç çalışmayan döngü",
        "C": "Yalnızca bir kez çalışan döngü",
        "D": "İki farklı döngünün art arda kullanılması",
        "E": "Başlangıç değeri sıfır olan döngü"
      },
      "answer": "A",
      "explanation": "Döngü koşulu hiçbir zaman False olmazsa (ve break ile çıkılmazsa) döngü durmadan çalışır; buna sonsuz döngü denir."
    },
    {
      "id": "alg-118",
      "num": 118,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Değişkenler ve Tip Dönüşümleri",
      "question": "Koddaki değişkenlerin veri tipleri sırasıyla hangisidir?",
      "options": {
        "A": "str, int, bool, float",
        "B": "str, int, float, bool",
        "C": "str, int, float, str",
        "D": "str, float, int, bool",
        "E": "int, str, float, bool"
      },
      "answer": "B",
      "explanation": "\"Cemal\" -> str, 85 -> int, 80.5 -> float, True -> bool olduğu için tipler sırasıyla str, int, float, bool şeklindedir.",
      "code": "ogrenciAdi = \"Cemal\"\nvizeNotu = 85\nnotOrtalama = 80.5\ngecmeDurumu = True\n\nprint(type(ogrenciAdi))\nprint(type(vizeNotu))\nprint(type(notOrtalama))\nprint(type(gecmeDurumu))"
    },
    {
      "id": "alg-119",
      "num": 119,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Değişkenler ve Tip Dönüşümleri",
      "question": "vizeNotu = 85.0 olarak değiştirilirse type(vizeNotu) hangi veri tipini gösterir?",
      "options": {
        "A": "bool",
        "B": "float",
        "C": "list",
        "D": "int",
        "E": "str"
      },
      "answer": "B",
      "explanation": "Ondalık nokta içeren sayılar (85.0 gibi, ondalık kısmı sıfır olsa bile) Python'da float veri tipindedir.",
      "code": "ogrenciAdi = \"Cemal\"\nvizeNotu = 85\nnotOrtalama = 80.5\ngecmeDurumu = True\n\nprint(type(ogrenciAdi))\nprint(type(vizeNotu))\nprint(type(notOrtalama))\nprint(type(gecmeDurumu))"
    },
    {
      "id": "alg-120",
      "num": 120,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Değişkenler ve Tip Dönüşümleri",
      "question": "Kod çalıştırıldığında öğrenci not ortalaması hangi değerle yazdırılır?",
      "options": {
        "A": "True",
        "B": "85.0",
        "C": "85",
        "D": "80.5",
        "E": "80"
      },
      "answer": "D",
      "explanation": "f-string içindeki {notOrtalama} ifadesi notOrtalama değişkeninin değeri olan 80.5'i doğrudan yazdırır.",
      "code": "ogrenciAdi = \"Cemal\"\nvizeNotu = 85\nnotOrtalama = 80.5\ngecmeDurumu = True\n\nprint(\n    f\"Öğrenci Adı : {ogrenciAdi} \\n\"\n    f\"Öğrenci Vize Notu : {vizeNotu} \\n\"\n    f\"Öğrenci Not Ortalaması : {notOrtalama} \\n\"\n    f\"Öğrenci Geçme Durumu : {gecmeDurumu}\"\n)"
    },
    {
      "id": "alg-121",
      "num": 121,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Değişkenler ve Tip Dönüşümleri",
      "question": "Kodda kullanılan \\n ne işe yarar?",
      "options": {
        "A": "Metni büyük harfe çevirir.",
        "B": "Yeni satıra geçilmesini sağlar.",
        "C": "Değişkeni tam sayıya dönüştürür.",
        "D": "Önceki satırı siler.",
        "E": "Bir boşluk karakteri ekler."
      },
      "answer": "B",
      "explanation": "\\n (newline) kaçış karakteri, metin yazdırılırken imlecin bir alt (yeni) satıra geçmesini sağlar.",
      "code": "ogrenciAdi = \"Cemal\"\nvizeNotu = 85\nnotOrtalama = 80.5\ngecmeDurumu = True\n\nprint(\n    f\"Öğrenci Adı : {ogrenciAdi} \\n\"\n    f\"Öğrenci Vize Notu : {vizeNotu} \\n\"\n    f\"Öğrenci Not Ortalaması : {notOrtalama} \\n\"\n    f\"Öğrenci Geçme Durumu : {gecmeDurumu}\"\n)"
    },
    {
      "id": "alg-122",
      "num": 122,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Değişkenler ve Tip Dönüşümleri",
      "question": "Yukarıdaki kodda metnin başında kullanılan f harfinin görevi nedir?",
      "options": {
        "A": "Metni büyük harfe dönüştürmek.",
        "B": "Değişkenlerin değerlerini metin içerisinde kullanabilmek.",
        "C": "Değişkenlerin veri tiplerini değiştirmek.",
        "D": "Metin içerisinde boşluk oluşturmak.",
        "E": "Metni yeni bir satıra yazdırmak."
      },
      "answer": "B",
      "explanation": "Tırnak önündeki f harfi f-string oluşturur ve süslü parantez içindeki {ogrenciAdi}, {vizeNotu} değişkenlerinin değerlerini metne yerleştirir.",
      "code": "ogrenciAdi = \"Cemal\"\nvizeNotu = 85\n\nprint(f\"Öğrenci Adı: {ogrenciAdi}, Vize Notu: {vizeNotu}\")"
    },
    {
      "id": "alg-123",
      "num": 123,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Değişkenler ve Tip Dönüşümleri",
      "question": "Yukarıdaki kodda f harfi kaldırılırsa ekrana ne yazdırılır?",
      "options": {
        "A": "Öğrenci Adı: Cemal, Vize Notu: 85",
        "B": "Cemal, 85",
        "C": "SyntaxError",
        "D": "Öğrenci Adı: {ogrenciAdi}, Vize Notu: {vizeNotu}",
        "E": "Öğrenci Adı: ogrenciAdi, Vize Notu: vizeNotu"
      },
      "answer": "D",
      "explanation": "f öneki olmazsa string düz metin olarak değerlendirilir; {ogrenciAdi} ve {vizeNotu} süslü parantezleriyle birlikte aynen yazdırılır.",
      "code": "ogrenciAdi = \"Cemal\"\nvizeNotu = 85\n\nprint(f\"Öğrenci Adı: {ogrenciAdi}, Vize Notu: {vizeNotu}\")"
    },
    {
      "id": "alg-124",
      "num": 124,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Değişkenler ve Tip Dönüşümleri",
      "question": "Kullanıcı 20 girerse son print komutunda hangi mesaj yazdırılır?",
      "options": {
        "A": "Gelecek yıl yaşın: 1",
        "B": "Gelecek yıl yaşın: 21",
        "C": "Gelecek yıl yaşın: 201",
        "D": "Gelecek yıl yaşın: 20",
        "E": "Gelecek yıl yaşın: 19"
      },
      "answer": "B",
      "explanation": "yas = int(\"20\") ile 20 tam sayısına dönüştürülür; yas + 1 = 21 olur ve \"Gelecek yıl yaşın: 21\" yazdırılır.",
      "code": "yas_metni = input(\"Yaşın kaç? \")\nprint(\"İlk tür:\", type(yas_metni))\nyas = int(yas_metni)\nprint(\"Dönüşümden sonra:\", type(yas))\nprint(\"Gelecek yıl yaşın:\", yas + 1)"
    },
    {
      "id": "alg-125",
      "num": 125,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Değişkenler ve Tip Dönüşümleri",
      "question": "int(yas_metni) kullanılmadan doğrudan yas_metni + 1 yazılırsa ne olur?",
      "options": {
        "A": "TypeError oluşur.",
        "B": "20 sonucunu verir.",
        "C": "21 sonucunu verir.",
        "D": "201 sonucunu verir.",
        "E": "Değişken otomatik olarak float olur."
      },
      "answer": "A",
      "explanation": "yas_metni str tipindedir. Python'da str ile int doğrudan + operatörüyle toplanamaz ve TypeError hatası oluşur.",
      "code": "yas_metni = input(\"Yaşın kaç? \")\nprint(\"İlk tür:\", type(yas_metni))\nyas = int(yas_metni)\nprint(\"Dönüşümden sonra:\", type(yas))\nprint(\"Gelecek yıl yaşın:\", yas + 1)"
    },
    {
      "id": "alg-126",
      "num": 126,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Değişkenler ve Tip Dönüşümleri",
      "question": "Bu programın çalışması için int() kullanılmasının temel amacı nedir?",
      "options": {
        "A": "Metin olarak alınan doğum yılını aritmetik işlem yapılabilen tam sayıya dönüştürmek.",
        "B": "Doğum yılını otomatik olarak tahmin etmek.",
        "C": "Girdi alımını engellemek.",
        "D": "2026 sayısını metne çevirmek.",
        "E": "Çıktıyı metne çevirmek."
      },
      "answer": "A",
      "explanation": "input() metin (str) döndürdüğü için 2026 - dogumYili çıkarma işleminin yapılabilmesi adına girdiyi int() ile tam sayıya çevirmek gerekir.",
      "code": "dogumYili = int(input(\"Doğum Yılını Girin \"))\nyas = 2026 - dogumYili\nprint(\"Yaşınız : \", yas)"
    },
    {
      "id": "alg-127",
      "num": 127,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Operatörler",
      "question": "Sırasıyla sayi1 / sayi2, sayi1 // sayi2 ve sayi1 % sayi2 ifadelerinin çıktıları hangisidir?",
      "options": {
        "A": "5, 5.1, 1",
        "B": "5, 5, 0",
        "C": "5.1, 1, 5",
        "D": "5.1, 5, 1",
        "E": "5.1, 5, 0"
      },
      "answer": "D",
      "explanation": "51 / 10 = 5.1 (normal bölme), 51 // 10 = 5 (tam bölme), 51 % 10 = 1 (kalan).",
      "code": "sayi1 = 51\nsayi2 = 10\n\nprint(sayi1 + sayi2)\nprint(sayi1 - sayi2)\nprint(sayi1 * sayi2)\nprint(sayi1 / sayi2)\nprint(sayi1 // sayi2)\nprint(sayi1 % sayi2)"
    },
    {
      "id": "alg-128",
      "num": 128,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Operatörler",
      "question": "Hangisi bölme işleminden kalan değeri verir?",
      "options": {
        "A": "sayi1 / sayi2",
        "B": "sayi1 % sayi2",
        "C": "sayi1 - sayi2",
        "D": "sayi1 * sayi2",
        "E": "sayi1 // sayi2"
      },
      "answer": "B",
      "explanation": "Mod (%) operatörü bölme işleminden kalanı döndürür: sayi1 % sayi2.",
      "code": "sayi1 = 51\nsayi2 = 10\n\nprint(sayi1 + sayi2)\nprint(sayi1 - sayi2)\nprint(sayi1 * sayi2)\nprint(sayi1 / sayi2)\nprint(sayi1 // sayi2)\nprint(sayi1 % sayi2)"
    },
    {
      "id": "alg-129",
      "num": 129,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Operatörler",
      "question": "Kodun çıktısı kaçtır?",
      "options": {
        "A": "25",
        "B": "28",
        "C": "43",
        "D": "163",
        "E": "24"
      },
      "answer": "B",
      "explanation": "İşlem önceliğine göre önce parantez (4 - 1) = 3 ve çarpma 5 * 4 = 20 hesaplanır; ardından 45 - 20 + 3 = 28 bulunur.",
      "code": "a = 45\nb = 4\nprint(a - 5 * b + (b - 1))"
    },
    {
      "id": "alg-130",
      "num": 130,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Operatörler",
      "question": "Kod değiştirilmeden çalıştırılırsa üç print komutunun çıktısı sırasıyla nedir?",
      "options": {
        "A": "True, True, False",
        "B": "True, False, False",
        "C": "False, False, True",
        "D": "False, True, False",
        "E": "True, False, True"
      },
      "answer": "A",
      "explanation": "yas = 25 için: (25 >= 18 and 25 <= 65) -> True; (25 < 18 or 25 < 65) -> False or True -> True; (25 < 18 or 25 > 65) -> False or False -> False.",
      "code": "yas = 25\nprint(yas >= 18 and yas <= 65)\nprint(yas < 18 or yas < 65)\nprint(yas < 18 or yas > 65)"
    },
    {
      "id": "alg-131",
      "num": 131,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Operatörler",
      "question": "Yaşı 18 ile 65 arasında (sınırlar hariç) olan kişileri belirlemek için hangisi doğrudur?",
      "options": {
        "A": "yas < 18 and yas > 65",
        "B": "yas <= 18 or yas >= 65",
        "C": "yas < 18 or yas < 65",
        "D": "yas < 18 or yas > 65",
        "E": "yas > 18 and yas < 65"
      },
      "answer": "E",
      "explanation": "Sınırlar hariç (18 ve 65 dahil değil) aralığı belirtmek için yas > 18 and yas < 65 koşulu yazılır.",
      "code": "yas = 25\nprint(yas >= 18 and yas <= 65)\nprint(yas < 18 or yas < 65)\nprint(yas < 18 or yas > 65)"
    },
    {
      "id": "alg-132",
      "num": 132,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Operatörler",
      "question": "İki print komutunun çıktısı sırasıyla nedir?",
      "options": {
        "A": "28, 28",
        "B": "True, False",
        "C": "False, False",
        "D": "True, True",
        "E": "False, True"
      },
      "answer": "C",
      "explanation": "yas = 28 için ilk ifadede 28 <= 25 False olduğundan sonuç False; ikinci ifadede 28 < 18 False ve 28 > 65 False olduğundan sonuç False olur.",
      "code": "yas = 28\nprint(yas >= 18 and yas <= 25 and yas % 2 == 0)\nprint(yas < 18 or yas > 65)"
    },
    {
      "id": "alg-133",
      "num": 133,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Operatörler",
      "question": "İlk print komutunun True yazdırması için yas değişkeni hangi değeri almalıdır?",
      "options": {
        "A": "19",
        "B": "28",
        "C": "25",
        "D": "24",
        "E": "17"
      },
      "answer": "D",
      "explanation": "yas hem 18 ile 25 arasında (sınırlar dahil) hem de çift (yas % 2 == 0) olmalıdır. Şıklarda bunu sağlayan tek değer 24'tür.",
      "code": "yas = 28\nprint(yas >= 18 and yas <= 25 and yas % 2 == 0)\nprint(yas < 18 or yas > 65)"
    },
    {
      "id": "alg-134",
      "num": 134,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Karar Yapıları (if, elif, else)",
      "question": "Kodun çıktısı nedir?",
      "options": {
        "A": "Hiçbir şey yazdırılmaz.",
        "B": "Başarılı",
        "C": "40",
        "D": "Başarısız",
        "E": "False"
      },
      "answer": "A",
      "explanation": "puan = 40 olduğu için puan >= 60 koşulu False olur; else bloğu da bulunmadığından ekrana hiçbir şey yazdırılmaz.",
      "code": "puan = 40\nif puan >= 60:\n    print(\"Başarılı\")"
    },
    {
      "id": "alg-135",
      "num": 135,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Karar Yapıları (if, elif, else)",
      "question": "puan = 60 olarak değiştirilirse ekrana Başarılı yazdırılır. (Doğru/Yanlış)",
      "options": {
        "A": "Doğru",
        "B": "Yanlış"
      },
      "answer": "A",
      "explanation": "Koşul >= (büyük veya eşit) olduğundan 60 >= 60 True üretir ve ekrana \"Başarılı\" yazdırılır.",
      "code": "puan = 40\nif puan >= 60:\n    print(\"Başarılı\")"
    },
    {
      "id": "alg-136",
      "num": 136,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Karar Yapıları (if, elif, else)",
      "question": "Aşağıdaki koşullardan hangisi mevcut if koşuluyla eşdeğerdir?",
      "options": {
        "A": "if False:",
        "B": "if marketeGitmeDurumu == False:",
        "C": "if not marketeGitmeDurumu:",
        "D": "if marketeGitmeDurumu == 'True':",
        "E": "if marketeGitmeDurumu == True:"
      },
      "answer": "E",
      "explanation": "Boolean bir değişken için if marketeGitmeDurumu: yazımı if marketeGitmeDurumu == True: ile eşdeğerdir.",
      "code": "marketeGitmeDurumu = True\nif marketeGitmeDurumu:\n    print(\"Ekmek Al\")"
    },
    {
      "id": "alg-137",
      "num": 137,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Karar Yapıları (if, elif, else)",
      "question": "marketeGitmeDurumu = False olarak değiştirilirse yine Ekmek Al yazdırılır. (Doğru/Yanlış)",
      "options": {
        "A": "Doğru",
        "B": "Yanlış"
      },
      "answer": "B",
      "explanation": "marketeGitmeDurumu False olduğunda if koşulu sağlanmaz ve print(\"Ekmek Al\") satırı çalışmaz.",
      "code": "marketeGitmeDurumu = True\nif marketeGitmeDurumu:\n    print(\"Ekmek Al\")"
    },
    {
      "id": "alg-138",
      "num": 138,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Karar Yapıları (if, elif, else)",
      "question": "Puan 60 iken kod ne yazdırır?",
      "options": {
        "A": "Waaoow",
        "B": "Geçti",
        "C": "Waaoow ve Geçti",
        "D": "Kaldı",
        "E": "Hiçbir çıktı üretmez."
      },
      "answer": "B",
      "explanation": "60 == 100 False olduğu için ilk if çalışmaz; 60 >= 50 True olduğu için ikinci if çalışır ve \"Geçti\" yazdırılır.",
      "code": "puan = 60\n\nif puan == 100:\n    print(\"Waaoow\")\n\nif puan >= 50:\n    print(\"Geçti\")\nelse:\n    print(\"Kaldı\")"
    },
    {
      "id": "alg-139",
      "num": 139,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Karar Yapıları (if, elif, else)",
      "question": "Puan 100 olursa programın çıktısı ne olur?",
      "options": {
        "A": "Hiçbir çıktı oluşmaz.",
        "B": "Sadece Waaoow",
        "C": "Sadece Geçti",
        "D": "Sadece Kaldı",
        "E": "Sırasıyla Waaoow ve Geçti"
      },
      "answer": "E",
      "explanation": "İki ayrı (bağımsız) if bloğu bulunduğu için puan = 100 hem puan == 100 hem de puan >= 50 koşulunu sağlar; sırasıyla \"Waaoow\" ve \"Geçti\" yazdırılır.",
      "code": "puan = 60\n\nif puan == 100:\n    print(\"Waaoow\")\n\nif puan >= 50:\n    print(\"Geçti\")\nelse:\n    print(\"Kaldı\")"
    },
    {
      "id": "alg-140",
      "num": 140,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Karar Yapıları (if, elif, else)",
      "question": "havaDurumu = 'Karlı' olarak değiştirilirse program ne yazdırır?",
      "options": {
        "A": "Bot Giy",
        "B": "Yağmurlu",
        "C": "Spor Ayakkabı Giy",
        "D": "Karlı",
        "E": "Hiçbir çıktı oluşmaz."
      },
      "answer": "C",
      "explanation": "\"Karlı\" == \"Yağmurlu\" False olacağından else bloğu çalışır ve \"Spor Ayakkabı Giy\" yazdırılır.",
      "code": "havaDurumu = \"Yağmurlu\"\nif havaDurumu == \"Yağmurlu\":\n    print(\"Bot Giy\")\nelse:\n    print(\"Spor Ayakkabı Giy\")"
    },
    {
      "id": "alg-141",
      "num": 141,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Karar Yapıları (if, elif, else)",
      "question": "Kullanıcı Karlı girerse hangi çıktı oluşur?",
      "options": {
        "A": "Sandalet Giy",
        "B": "Hiçbir çıktı oluşmaz.",
        "C": "Spor Ayakkabı Giy",
        "D": "Bot Giy",
        "E": "Waterproof Ayakkabını Giy"
      },
      "answer": "D",
      "explanation": "Kullanıcı \"Karlı\" girdiğinde elif havaDurumu == \"Karlı\": bloğu eşleşir ve \"Bot Giy\" yazdırılır.",
      "code": "havaDurumu = input(\"Hava Durumu Girin \")\nif havaDurumu == \"Güneşli\":\n    print(\"Sandalet Giy\")\nelif havaDurumu == \"Yağmurlu\":\n    print(\"Waterproof Ayakkabını Giy\")\nelif havaDurumu == \"Karlı\":\n    print(\"Bot Giy\")\nelse:\n    print(\"Spor Ayakkabı Giy\")"
    },
    {
      "id": "alg-142",
      "num": 142,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Karar Yapıları (if, elif, else)",
      "question": "Kullanıcı küçük harfle güneş yazarsa hangi çıktı oluşur?",
      "options": {
        "A": "Waterproof Ayakkabını Giy",
        "B": "Spor Ayakkabı Giy",
        "C": "Sandalet Giy",
        "D": "Bot Giy",
        "E": "Hiçbir çıktı oluşmaz."
      },
      "answer": "B",
      "explanation": "Python string karşılaştırmasında büyük/küçük harfe ve birebir eşleşmeye duyarlıdır. \"güneş\" hiçbir if/elif ile eşleşmediği için else bloğu çalışır ve \"Spor Ayakkabı Giy\" yazdırılır.",
      "code": "havaDurumu = input(\"Hava Durumu Girin \")\nif havaDurumu == \"Güneşli\":\n    print(\"Sandalet Giy\")\nelif havaDurumu == \"Yağmurlu\":\n    print(\"Waterproof Ayakkabını Giy\")\nelif havaDurumu == \"Karlı\":\n    print(\"Bot Giy\")\nelse:\n    print(\"Spor Ayakkabı Giy\")"
    },
    {
      "id": "alg-143",
      "num": 143,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Karar Yapıları (if, elif, else)",
      "question": "Kullanıcı 18 girerse hangi çıktı oluşur?",
      "options": {
        "A": "Kahvaltı Zamanı",
        "B": "Yemek Yeme Zamanı Değil",
        "C": "Hiçbir çıktı oluşmaz.",
        "D": "Akşam Yemeği Zamanı",
        "E": "Öğle Yemeği Zamanı"
      },
      "answer": "B",
      "explanation": "Akşam yemeği koşulu saat < 18 (18 hariç) olduğundan 18 değeri hiçbir aralığa girmez; else bloğu çalışır ve \"Yemek Yeme Zamanı Değil\" yazdırılır.",
      "code": "saat = int(input(\"Saat Aralığı Girin \"))\nif saat >= 8 and saat < 12:\n    print(\"Kahvaltı Zamanı\")\nelif saat >= 12 and saat < 15:\n    print(\"Öğle Yemeği Zamanı\")\nelif saat >= 15 and saat < 18:\n    print(\"Akşam Yemeği Zamanı\")\nelse:\n    print(\"Yemek Yeme Zamanı Değil\")"
    },
    {
      "id": "alg-144",
      "num": 144,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: match-case Yapısı",
      "question": "Birinci sayı 12, ikinci sayı 5 ve işlem - olduğunda iki yöntemin çıktısı sırasıyla hangisidir?",
      "options": {
        "A": "7 ve 7",
        "B": "12 ve 5",
        "C": "7 ve -7",
        "D": "60 ve 60",
        "E": "17 ve 17"
      },
      "answer": "A",
      "explanation": "Her iki yöntem de (match-case ve if-elif-else) islem == \"-\" durumunda sayi1 - sayi2 yani 12 - 5 = 7 sonucunu yazdırır.",
      "code": "sayi1 = int(input(\"Birinci Sayıyı Girin \"))\nsayi2 = int(input(\"İkinci Sayıyı Girin \"))\nislem = input(\"İşlemi Giriniz (+ , - , * , /) \")\n\n# Yöntem 1\nmatch islem:\n    case \"+\":\n        print(sayi1 + sayi2)\n    case \"-\":\n        print(sayi1 - sayi2)\n    case \"*\":\n        print(sayi1 * sayi2)\n    case \"/\":\n        print(sayi1 / sayi2)\n    case _:\n        print(\"Geçersiz İşlem\")\n\n# Yöntem 2\nif islem == \"+\":\n    print(sayi1 + sayi2)\nelif islem == \"-\":\n    print(sayi1 - sayi2)\nelif islem == \"*\":\n    print(sayi1 * sayi2)\nelif islem == \"/\":\n    print(sayi1 / sayi2)\nelse:\n    print(\"Geçersiz İşlem\")"
    },
    {
      "id": "alg-145",
      "num": 145,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: match-case Yapısı",
      "question": "match-case içindeki case _: ne işe yarar?",
      "options": {
        "A": "İkinci sayıyı sıfıra eşitler.",
        "B": "Döngüyü durdurur.",
        "C": "Hiçbir önceki case eşleşmezse çalışır.",
        "D": "Yalnızca toplama işleminde çalışır.",
        "E": "Her durumda çalışır."
      },
      "answer": "C",
      "explanation": "case _: varsayılan (default) durumdur; yukarıdaki case'lerden hiçbiri eşleşmediğinde çalışır.",
      "code": "sayi1 = int(input(\"Birinci Sayıyı Girin \"))\nsayi2 = int(input(\"İkinci Sayıyı Girin \"))\nislem = input(\"İşlemi Giriniz (+ , - , * , /) \")\n\n# Yöntem 1\nmatch islem:\n    case \"+\":\n        print(sayi1 + sayi2)\n    case \"-\":\n        print(sayi1 - sayi2)\n    case \"*\":\n        print(sayi1 * sayi2)\n    case \"/\":\n        print(sayi1 / sayi2)\n    case _:\n        print(\"Geçersiz İşlem\")\n\n# Yöntem 2\nif islem == \"+\":\n    print(sayi1 + sayi2)\nelif islem == \"-\":\n    print(sayi1 - sayi2)\nelif islem == \"*\":\n    print(sayi1 * sayi2)\nelif islem == \"/\":\n    print(sayi1 / sayi2)\nelse:\n    print(\"Geçersiz İşlem\")"
    },
    {
      "id": "alg-146",
      "num": 146,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: match-case Yapısı",
      "question": "Yukarıdaki case satırlarında kullanılan | işareti burada hangi anlama gelir?",
      "options": {
        "A": "Belirtilen değerlerden herhangi biri eşleşebilir.",
        "B": "Program sonlanır.",
        "C": "Girdi tam sayıya dönüştürülür.",
        "D": "İki metin birleştirilir.",
        "E": "İki değerin aynı anda girilmesi gerekir."
      },
      "answer": "A",
      "explanation": "match-case desenlerinde | (OR) operatörü birden fazla değeri aynı case bloğunda toplar; belirtilen değerlerden herhangi biri eşleşirse o blok çalışır.",
      "code": "girilenGun = input(\"Gün Giriniz \")\nmatch girilenGun:\n    case \"Cumartesi\" | \"Pazar\":\n        print(\"Hafta sonu\")\n    case \"Pazartesi\" | \"Salı\" | \"Çarşamba\" | \"Perşembe\" | \"Cuma\":\n        print(\"Hafta içi\")\n    case _:\n        print(\"Bilinmeyen gün\")"
    },
    {
      "id": "alg-147",
      "num": 147,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: match-case Yapısı",
      "question": "Kullanıcı 6 girerse gunAdi değişkeninin değeri ve ekrana yazdırılan mesaj sırasıyla hangisidir?",
      "options": {
        "A": "Pazar / Hafta Sonu",
        "B": "Cumartesi / Hafta Sonu",
        "C": "Cumartesi / Hafta İçi",
        "D": "6 / Bilinmeyen Gün",
        "E": "Cuma / Hafta İçi"
      },
      "answer": "B",
      "explanation": "İlk match bloğunda case 6 eşleşip gunAdi = \"Cumartesi\" olur; ikinci match bloğunda \"Cumartesi\" eşleşip \"Hafta Sonu\" yazdırılır.",
      "code": "girilenGun = int(input(\"Gün Giriniz \"))\nmatch girilenGun:\n    case 1:\n        gunAdi = \"Pazartesi\"\n    case 2:\n        gunAdi = \"Salı\"\n    case 3:\n        gunAdi = \"Çarşamba\"\n    case 4:\n        gunAdi = \"Perşembe\"\n    case 5:\n        gunAdi = \"Cuma\"\n    case 6:\n        gunAdi = \"Cumartesi\"\n    case 7:\n        gunAdi = \"Pazar\"\n    case _:\n        gunAdi = \"Bilinmeyen Gün\"\n\nmatch gunAdi:\n    case \"Cumartesi\" | \"Pazar\":\n        print(\"Hafta Sonu\")\n    case \"Pazartesi\" | \"Salı\" | \"Çarşamba\" | \"Perşembe\" | \"Cuma\":\n        print(\"Hafta İçi\")"
    },
    {
      "id": "alg-148",
      "num": 148,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: for ve range()",
      "question": "A, B, C ve D döngüleri sırasıyla kaç kez çalışır?",
      "options": {
        "A": "3, 5, 5, 6",
        "B": "2, 4, 5, 5",
        "C": "3, 4, 6, 5",
        "D": "3, 5, 6, 6",
        "E": "4, 4, 7, 5"
      },
      "answer": "C",
      "explanation": "A: range(3) -> 0,1,2 (3 kez); B: range(1,5) -> 1,2,3,4 (4 kez); C: range(6) -> 0..5 (6 kez); D: range(1,6) -> 1..5 (5 kez).",
      "code": "# A\nfor i in range(3):\n    print(i)\n\n# B\nfor i in range(1, 5):\n    print(i)\n\n# C\nfor sayi in range(6):\n    print(sayi)\n\n# D\nfor sayi in range(1, 6):\n    print(sayi)"
    },
    {
      "id": "alg-149",
      "num": 149,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: for ve range()",
      "question": "1, 2, 3, 4, 5 sayılarını yazdıran range ifadesi hangisidir?",
      "options": {
        "A": "range(1, 6)",
        "B": "range(1, 5)",
        "C": "range(2, 6)",
        "D": "range(5)",
        "E": "range(0, 6)"
      },
      "answer": "A",
      "explanation": "Başlangıç 1 dahil, bitiş 6 hariç olduğundan range(1, 6) ifadesi 1, 2, 3, 4, 5 sayılarını üretir.",
      "code": "# A\nfor i in range(3):\n    print(i)\n\n# B\nfor i in range(1, 5):\n    print(i)\n\n# C\nfor sayi in range(6):\n    print(sayi)\n\n# D\nfor sayi in range(1, 6):\n    print(sayi)"
    },
    {
      "id": "alg-150",
      "num": 150,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: for ve range()",
      "question": "A ve C döngülerinde yazdırılan son sayılar sırasıyla hangisidir?",
      "options": {
        "A": "13 ve 50",
        "B": "10 ve 55",
        "C": "12 ve 50",
        "D": "10 ve 50",
        "E": "13 ve 55"
      },
      "answer": "D",
      "explanation": "A: range(1, 13, 3) -> 1, 4, 7, 10 (13 hariç, son sayı 10). C: range(10, 55, 5) -> 10, 15, ..., 50 (55 hariç, son sayı 50).",
      "code": "# A\nfor i in range(1, 13, 3):\n    print(i)\n\n# B\nfor sayi in range(1, 30, 3):\n    print(sayi)\n\n# C\nfor i in range(10, 55, 5):\n    print(i)\n\n# D\nfor sayi in range(1, 7, 2):\n    print(sayi)"
    },
    {
      "id": "alg-151",
      "num": 151,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: for ve range()",
      "question": "D döngüsünün çıktıları hangisidir?",
      "options": {
        "A": "2, 4, 6",
        "B": "1, 3, 5, 7",
        "C": "1, 2, 3, 4, 5, 6",
        "D": "1, 3, 5",
        "E": "0, 2, 4, 6"
      },
      "answer": "D",
      "explanation": "range(1, 7, 2) 1'den başlayıp 2'şer artarak 7 hariç 1, 3, 5 sayılarını üretir.",
      "code": "# A\nfor i in range(1, 13, 3):\n    print(i)\n\n# B\nfor sayi in range(1, 30, 3):\n    print(sayi)\n\n# C\nfor i in range(10, 55, 5):\n    print(i)\n\n# D\nfor sayi in range(1, 7, 2):\n    print(sayi)"
    },
    {
      "id": "alg-152",
      "num": 152,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: for ve range()",
      "question": "A döngüsünde yazdırılan son sayı kaçtır?",
      "options": {
        "A": "15",
        "B": "50",
        "C": "10",
        "D": "20",
        "E": "5"
      },
      "answer": "A",
      "explanation": "range(50, 10, -5) 50'den geriye 5'er azalır: 50, 45, 40, 35, 30, 25, 20, 15 (10 bitiş değeri hariçtir).",
      "code": "# A\nfor i in range(50, 10, -5):\n    print(i)\n\n# B\nfor sayi in range(50, 0, -2):\n    print(sayi)\n\n# C\nfor sayi in range(6, 1, -2):\n    print(sayi)\n\n# D\nfor i in range(30, 0, -3):\n    print(i)"
    },
    {
      "id": "alg-153",
      "num": 153,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: for ve range()",
      "question": "C döngüsü hangi sayıları yazdırır?",
      "options": {
        "A": "6, 4, 2",
        "B": "6, 5, 4, 3, 2",
        "C": "1, 3, 5",
        "D": "6, 4",
        "E": "6, 4, 2, 0"
      },
      "answer": "A",
      "explanation": "range(6, 1, -2) 6'dan başlayıp 2'şer azalır ve 1'den büyük değerleri üretir: 6, 4, 2.",
      "code": "# A\nfor i in range(50, 10, -5):\n    print(i)\n\n# B\nfor sayi in range(50, 0, -2):\n    print(sayi)\n\n# C\nfor sayi in range(6, 1, -2):\n    print(sayi)\n\n# D\nfor i in range(30, 0, -3):\n    print(i)"
    },
    {
      "id": "alg-154",
      "num": 154,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: for ve range()",
      "question": "BOM mesajının yazdırılma koşulu hangisidir?",
      "options": {
        "A": "Sayı 3'e tam bölünüyorsa.",
        "B": "Sayı 3'ten küçükse.",
        "C": "Sayı çift ise.",
        "D": "Sayı 100'e eşitse.",
        "E": "Sayı tek ise."
      },
      "answer": "A",
      "explanation": "i % 3 == 0 koşulu, i sayısının 3 ile bölümünden kalanın 0 olmasını yani 3'e tam bölünmesini kontrol eder.",
      "code": "for i in range(1, 101):\n    if i % 3 == 0:\n        print(\"BOM\")\n    else:\n        print(i)"
    },
    {
      "id": "alg-155",
      "num": 155,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: for ve range()",
      "question": "i değeri 5 olduğunda ne olur?",
      "options": {
        "A": "Yalnızca 5 yazdırılır.",
        "B": "Döngü tamamen sona erer.",
        "C": "i değeri 0 olur.",
        "D": "Bom yazdırılır ve 5 yazdırılmadan bir sonraki tura geçilir.",
        "E": "Bom yazdırılır, ardından 5 de yazdırılır."
      },
      "answer": "D",
      "explanation": "5 % 5 == 0 True olduğu için \"Bom\" yazdırılır; hemen ardından continue çalıştığından print(i) atlanır ve 5 yazdırılmadan sonraki tura geçilir.",
      "code": "for i in range(1, 100):\n    if i % 5 == 0:\n        print(\"Bom\")\n        continue\n    print(i)"
    },
    {
      "id": "alg-156",
      "num": 156,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: for ve range()",
      "question": "continue kaldırılırsa i = 10 olan turda ekrana neler yazdırılır?",
      "options": {
        "A": "Sırasıyla Bom ve 10",
        "B": "Yalnızca 10",
        "C": "Sırasıyla 10 ve Bom",
        "D": "Hiçbir şey yazdırılmaz.",
        "E": "Yalnızca Bom"
      },
      "answer": "A",
      "explanation": "continue olmazsa 10 % 5 == 0 bloğunda önce \"Bom\" yazdırılır, ardından if dışındaki print(i) de çalışarak 10 yazdırılır.",
      "code": "for i in range(1, 100):\n    if i % 5 == 0:\n        print(\"Bom\")\n        continue\n    print(i)"
    },
    {
      "id": "alg-157",
      "num": 157,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: while, Sayaç, break ve Şifre Kontrolü",
      "question": "Bu döngü hangi durumda sona erer?",
      "options": {
        "A": "Girilen şifre sistem şifresiyle eşleştiğinde.",
        "B": "Beş giriş yapıldığında.",
        "C": "İlk giriş yapıldığında.",
        "D": "Üç yanlış giriş yapıldığında.",
        "E": "Girilen şifre boş olmadığında."
      },
      "answer": "A",
      "explanation": "Döngü girilenSifre != sistemSifre olduğu sürece döner; kullanıcı \"admin123\" girdiğinde koşul False olur ve döngü biter.",
      "code": "sistemSifre = \"admin123\"\ngirilenSifre = \"\"\nwhile girilenSifre != sistemSifre:\n    girilenSifre = input(\"Şifre Girin \")"
    },
    {
      "id": "alg-158",
      "num": 158,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: while, Sayaç, break ve Şifre Kontrolü",
      "question": "Program hangi durumda döngüden çıkar?",
      "options": {
        "A": "Doğru isim girildiğinde veya hak bittiğinde.",
        "B": "Yalnızca hak 0 olduğunda.",
        "C": "İlk yanlış isim girildiğinde.",
        "D": "Hiçbir zaman.",
        "E": "Yalnızca doğru isim girildiğinde."
      },
      "answer": "A",
      "explanation": "Doğru isim girilirse break ile hemen çıkılır; yanlış girilmeye devam edilirse hak 0'a düştüğünde hak > 0 koşulu False olarak döngü sonlanır.",
      "code": "isim = \"ahmet\"\ngirilenIsim = \"\"\nhak = 3\n\nwhile girilenIsim != isim and hak > 0:\n    girilenIsim = input(\"İsim Giriniz \")\n    hak -= 1\n    if girilenIsim == isim:\n        break"
    },
    {
      "id": "alg-159",
      "num": 159,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: while, Sayaç, break ve Şifre Kontrolü",
      "question": "Kullanıcı ilk denemede doğru şifreyi girerse döngü kaç kez çalışır ve kalan hak kaçtır?",
      "options": {
        "A": "1 kez, 2 hak",
        "B": "0 kez, 3 hak",
        "C": "3 kez, 0 hak",
        "D": "1 kez, 3 hak",
        "E": "2 kez, 1 hak"
      },
      "answer": "A",
      "explanation": "İlk turda şifre alınır, hak 3'ten 2'ye düşer; sonraki koşul kontrolünde girilenSifre == sistemSifre olduğu için döngü 1 kez çalışmış ve 2 hak kalmış olur.",
      "code": "sistemSifre = \"admin123\"\ngirilenSifre = \"\"\nhak = 3\n\nwhile girilenSifre != sistemSifre:\n    girilenSifre = input(\"Şifre Girin \")\n    hak -= 1\n    if hak == 0:\n        break"
    },
    {
      "id": "alg-160",
      "num": 160,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: while, Sayaç, break ve Şifre Kontrolü",
      "question": "Üç girişin tamamı hatalıysa hangi ifade doğrudur?",
      "options": {
        "A": "Sistem şifresi değişir.",
        "B": "Döngü durmadan çalışır.",
        "C": "hak 0 olur ve döngü break ile sonlanır.",
        "D": "hak 3 olur.",
        "E": "Dördüncü kez şifre istenir."
      },
      "answer": "C",
      "explanation": "Her hatalı girişte hak 1 azalır (2, 1, 0). Üçüncü girişte hak == 0 koşulu sağlanır ve break komutu döngüyü sonlandırır.",
      "code": "sistemSifre = \"admin123\"\ngirilenSifre = \"\"\nhak = 3\n\nwhile girilenSifre != sistemSifre:\n    girilenSifre = input(\"Şifre Girin \")\n    hak -= 1\n    if hak == 0:\n        break"
    },
    {
      "id": "alg-161",
      "num": 161,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: while, Sayaç, break ve Şifre Kontrolü",
      "question": "İlk denemede yanlış, ikinci denemede doğru şifre girilirse hangi mesajlar sırasıyla yazdırılır?",
      "options": {
        "A": "Yalnızca Şifre Doğru",
        "B": "Şifre Yanlış / Şifre Yanlış / Şifre Doğru",
        "C": "Şifre Yanlış / Şifre Doğru",
        "D": "Yalnızca Şifre Yanlış",
        "E": "Şifre Doğru / Şifre Yanlış"
      },
      "answer": "C",
      "explanation": "İlk turda else çalışıp \"Şifre Yanlış\" yazdırılır; ikinci turda if çalışıp \"Şifre Doğru\" yazdırılır ve break ile döngüden çıkılır.",
      "code": "sifre = \"admin123\"\nfor hak in range(3):\n    girilenSifre = input(\"Şifre Girin \")\n    if girilenSifre == sifre:\n        print(\"Şifre Doğru\")\n        break\n    else:\n        print(\"Şifre Yanlış\")"
    },
    {
      "id": "alg-162",
      "num": 162,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: while, Sayaç, break ve Şifre Kontrolü",
      "question": "Doğru şifre girildiğinde break kullanılmasının amacı nedir?",
      "options": {
        "A": "Karşılaştırmayı tersine çevirmek.",
        "B": "Giriş sayacını sıfırlamak.",
        "C": "Her zaman üç kez şifre istemek.",
        "D": "Tüm programı kapatmak.",
        "E": "Kalan denemeleri yapmadan döngüden çıkmak."
      },
      "answer": "E",
      "explanation": "Doğru şifre bulunduktan sonra kalan haklar için tekrar şifre sormamak adına break ile döngü derhal sonlandırılır.",
      "code": "sifre = \"admin123\"\nfor hak in range(3):\n    girilenSifre = input(\"Şifre Girin \")\n    if girilenSifre == sifre:\n        print(\"Şifre Doğru\")\n        break\n    else:\n        print(\"Şifre Yanlış\")"
    },
    {
      "id": "alg-163",
      "num": 163,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: while, Sayaç, break ve Şifre Kontrolü",
      "question": "Üç girişin tamamı yanlış olduğunda girisDurumu değişkeninin son değeri ve son mesaj hangisidir?",
      "options": {
        "A": "False / Giriş Başarılı",
        "B": "True / Giriş Başarısız",
        "C": "False / Giriş Başarısız",
        "D": "0 / Hatalı Giriş",
        "E": "True / Giriş Başarılı"
      },
      "answer": "C",
      "explanation": "Doğru isim hiç girilmediği için girisDurumu False kalır; döngü sonrası else bloğu çalışarak \"Giriş Başarısız\" yazdırılır.",
      "code": "isim = \"ahmet\"\ngirilenIsim = \"\"\ngirisDurumu = False\n\nfor hak in range(3):\n    girilenIsim = input(\"İsim Giriniz \")\n    if girilenIsim == isim:\n        girisDurumu = True\n        break\n    else:\n        print(\"Hatalı Giriş\")\n\nif girisDurumu == True:\n    print(\"Giriş Başarılı\")\nelse:\n    print(\"Giriş Başarısız\")"
    },
    {
      "id": "alg-164",
      "num": 164,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: while, Sayaç, break ve Şifre Kontrolü",
      "question": "girisDurumu değişkeninin görevi nedir?",
      "options": {
        "A": "Başarılı giriş yapılıp yapılmadığını döngü dışında da kontrol etmek.",
        "B": "Girilen ismi saklamak.",
        "C": "Döngünün başlangıç değerini belirlemek.",
        "D": "Her denemede hakkı azaltmak.",
        "E": "İsmi tam sayıya çevirmek."
      },
      "answer": "A",
      "explanation": "girisDurumu bir bayrak (flag) değişkendir; döngü bittikten sonra girişin başarılı mı başarısız mı olduğunu anlamak için kullanılır.",
      "code": "isim = \"ahmet\"\ngirilenIsim = \"\"\ngirisDurumu = False\n\nfor hak in range(3):\n    girilenIsim = input(\"İsim Giriniz \")\n    if girilenIsim == isim:\n        girisDurumu = True\n        break\n    else:\n        print(\"Hatalı Giriş\")\n\nif girisDurumu == True:\n    print(\"Giriş Başarılı\")\nelse:\n    print(\"Giriş Başarısız\")"
    },
    {
      "id": "alg-165",
      "num": 165,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: while, Sayaç, break ve Şifre Kontrolü",
      "question": "Aşağıdaki değişikliklerden hangisi aynı bloke kontrolünü sağlar?",
      "options": {
        "A": "if tur == 0:",
        "B": "if eslesmeDurumu == True:",
        "C": "if sistemSifre == False:",
        "D": "if not eslesmeDurumu:",
        "E": "if eslesmeDurumu:"
      },
      "answer": "D",
      "explanation": "if eslesmeDurumu == False: ifadesi Python'da if not eslesmeDurumu: ile birebir aynı mantıksal kontrolü yapar.",
      "code": "sistemSifre = \"3434\"\neslesmeDurumu = False\n\nfor tur in range(3):\n    girilenSifre = input(\"Şifre Girin \")\n    if girilenSifre == sistemSifre:\n        print(\"Giriş Başarılı\")\n        eslesmeDurumu = True\n        break\n    else:\n        print(\"Hatalı Giriş\")\n\nif eslesmeDurumu == False:\n    print(\"Pin Kodu Bloke Oldu\")"
    },
    {
      "id": "alg-166",
      "num": 166,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: while, Sayaç, break ve Şifre Kontrolü",
      "question": "Kullanıcı ikinci denemede doğru PIN kodunu girerse Pin Kodu Bloke Oldu mesajı yazdırılmaz. (Doğru/Yanlış)",
      "options": {
        "A": "Doğru",
        "B": "Yanlış"
      },
      "answer": "A",
      "explanation": "İkinci denemede doğru PIN girilince eslesmeDurumu = True yapılır ve break ile çıkılır; döngü sonrası eslesmeDurumu == False sağlanmadığı için bloke mesajı yazdırılmaz.",
      "code": "sistemSifre = \"3434\"\neslesmeDurumu = False\n\nfor tur in range(3):\n    girilenSifre = input(\"Şifre Girin \")\n    if girilenSifre == sistemSifre:\n        print(\"Giriş Başarılı\")\n        eslesmeDurumu = True\n        break\n    else:\n        print(\"Hatalı Giriş\")\n\nif eslesmeDurumu == False:\n    print(\"Pin Kodu Bloke Oldu\")"
    },
    {
      "id": "alg-167",
      "num": 167,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Listeler ve İndeksleme",
      "question": "İlk print komutunun çıktısı nedir?",
      "options": {
        "A": "Ece",
        "B": "Gökçe",
        "C": "1",
        "D": "Şirin",
        "E": "IndexError"
      },
      "answer": "B",
      "explanation": "Python listelerinde indeksleme 0'dan başlar: ogrenciler[0] = \"Ece\", ogrenciler[1] = \"Gökçe\", ogrenciler[2] = \"Şirin\".",
      "code": "ogrenciler = [\"Ece\", \"Gökçe\", \"Şirin\"]\nprint(ogrenciler[1])\nprint(ogrenciler[2])"
    },
    {
      "id": "alg-168",
      "num": 168,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Listeler ve İndeksleme",
      "question": "A döngüsünün sonucunda ekrana ne yazılır?",
      "options": {
        "A": "Yiğit ve 0",
        "B": "Yiğit ve Yiğit",
        "C": "Kaan Ömür",
        "D": "1 ve Yiğit",
        "E": "Yiğit Kaan Ömür"
      },
      "answer": "E",
      "explanation": "for i in ogrenciler: döngüsü listedeki tüm elemanları sırayla gezerek Yiğit, Kaan ve Ömür değerlerini yazdırır.",
      "code": "ogrenciler = [\"Yiğit\", \"Kaan\", \"Ömür\"]\n\n# A\nfor i in ogrenciler:\n    print(i)\n\n# B\nfor i in range(len(ogrenciler)):\n    print(ogrenciler[i])"
    },
    {
      "id": "alg-169",
      "num": 169,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Listeler ve İndeksleme",
      "question": "Kod çalıştırıldığında hangi çıktı oluşur?",
      "options": {
        "A": "Ömür üç kez",
        "B": "IndexError",
        "C": "Kaan üç kez",
        "D": "2 üç kez",
        "E": "Yiğit, Kaan, Ömür"
      },
      "answer": "A",
      "explanation": "Döngü 3 kez çalışır ancak her turda sabit olarak ogrenciler[2] (\"Ömür\") yazdırıldığı için ekrana 3 kez \"Ömür\" çıkar.",
      "code": "ogrenciler = [\"Yiğit\", \"Kaan\", \"Ömür\"]\n\nfor i in range(3):\n    print(ogrenciler[2])"
    },
    {
      "id": "alg-170",
      "num": 170,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Listeler ve İndeksleme",
      "question": "Tüm liste elemanlarının sırasıyla yazdırılması için print satırı nasıl değiştirilmelidir?",
      "options": {
        "A": "print(ogrenciler[i])",
        "B": "print(ogrenciler[0])",
        "C": "print(len(ogrenciler))",
        "D": "print(i)",
        "E": "print(ogrenciler[3])"
      },
      "answer": "A",
      "explanation": "Sabit 2 yerine döngü değişkeni i kullanılırsa (print(ogrenciler[i])) sırasıyla 0., 1. ve 2. indekslerdeki tüm elemanlar yazdırılır.",
      "code": "ogrenciler = [\"Yiğit\", \"Kaan\", \"Ömür\"]\n\nfor i in range(3):\n    print(ogrenciler[2])"
    },
    {
      "id": "alg-171",
      "num": 171,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Listeler ve İndeksleme",
      "question": "İlk for döngüsünde hangi öğrenci ekrana yazdırılmaz?",
      "options": {
        "A": "İrem",
        "B": "Yağmur",
        "C": "Mert",
        "D": "Hepsi yazdırılır.",
        "E": "Samet"
      },
      "answer": "A",
      "explanation": "Liste 4 elemanlıdır (indeks 0..3). İlk döngü range(3) ile yalnızca 0, 1 ve 2. indeksleri yazdırdığı için 3. indeksteki \"İrem\" yazdırılmaz.",
      "code": "ogrenciler = [\"Yağmur\", \"Mert\", \"Samet\", \"İrem\"]\n\nprint(ogrenciler[2])\n\nfor i in range(3):\n    print(ogrenciler[i])\n\nelemanSayisi = len(ogrenciler)\nfor i in range(elemanSayisi):\n    print(ogrenciler[i])"
    },
    {
      "id": "alg-172",
      "num": 172,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: Listeler ve İndeksleme",
      "question": "Beş elemanlı ogrenciler = ['Yiğit', 'Kaan', 'Ömür', 'Semih', 'Muhammet'] listesinde print(ogrenciler[5]) çalıştırılırsa ne olur?",
      "options": {
        "A": "Muhammet yazdırılır.",
        "B": "Boş satır yazdırılır.",
        "C": "Semih yazdırılır.",
        "D": "5 yazdırılır.",
        "E": "IndexError oluşur."
      },
      "answer": "E",
      "explanation": "5 elemanlı bir listenin geçerli indeksleri 0, 1, 2, 3, 4'tür. 5. indeks liste sınırlarının dışında olduğundan IndexError hatası oluşur."
    },
    {
      "id": "alg-173",
      "num": 173,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: String Üzerinde Döngüler",
      "question": "Bu döngünün ilk ve son i değerleri nelerdir?",
      "options": {
        "A": "h ve l",
        "B": "1 ve 5",
        "C": "1 ve 4",
        "D": "0 ve 4",
        "E": "0 ve 5"
      },
      "answer": "D",
      "explanation": "len(\"hazal\") = 5 olduğundan range(5) ifadesi 0, 1, 2, 3, 4 değerlerini üretir; ilk değer 0, son değer 4'tür.",
      "code": "isim = \"hazal\"\nfor i in range(len(isim)):\n    print(isim[i])"
    },
    {
      "id": "alg-174",
      "num": 174,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: String Üzerinde Döngüler",
      "question": "len(isim) ve isim[2] ifadelerinin değerleri sırasıyla nedir?",
      "options": {
        "A": "5 ve 'a'",
        "B": "4 ve 'z'",
        "C": "5 ve 'z'",
        "D": "4 ve 'a'",
        "E": "6 ve 'l'"
      },
      "answer": "C",
      "explanation": "\"hazal\" 5 karakterlidir (len(isim) = 5). İndeksler 0:'h', 1:'a', 2:'z' olduğundan isim[2] değeri 'z' olur.",
      "code": "isim = \"hazal\"\nfor i in range(len(isim)):\n    print(isim[i])"
    },
    {
      "id": "alg-175",
      "num": 175,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: String Üzerinde Döngüler",
      "question": "Kullanıcı Hazal Hoca girerse, her satırda bir karakter olacak şekilde hangi karakterler yazdırılır?",
      "options": {
        "A": "H, a, z, a, l, H, o, c, a",
        "B": "H, a, z, a",
        "C": "H, a, z, a, l",
        "D": "H, o, c, a",
        "E": "Boşluk karakteri"
      },
      "answer": "C",
      "explanation": "H, a, z, a, l karakterleri sırayla yazdırılır; 5. indekste boşluk karakteri (\" \") geldiğinde break çalışır ve döngü durur.",
      "code": "metin = input(\"Bir Metin Girin \")\nfor i in range(len(metin)):\n    if metin[i] == \" \":\n        break\n    print(metin[i])"
    },
    {
      "id": "alg-176",
      "num": 176,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: String Üzerinde Döngüler",
      "question": "Kodun çalışma amacı hangisidir?",
      "options": {
        "A": "Metnin son kelimesini yazdırmak.",
        "B": "Metnin tamamını büyük harfe çevirmek.",
        "C": "Yalnızca boşlukları yazdırmak.",
        "D": "İlk boşluğa kadar karakterleri yazdırmak.",
        "E": "Metindeki boşlukları saymak."
      },
      "answer": "D",
      "explanation": "Boşluk karakteriyle karşılaşıldığında break ile döngüden çıkıldığı için kod metnin ilk boşluğuna kadar olan karakterleri yazdırır.",
      "code": "metin = input(\"Bir Metin Girin \")\nfor i in range(len(metin)):\n    if metin[i] == \" \":\n        break\n    print(metin[i])"
    },
    {
      "id": "alg-177",
      "num": 177,
      "course": "algoritma",
      "topic": "Final Defteri · Uygulamalı: String Üzerinde Döngüler",
      "question": "Aşağıdaki ifadelerden hangisi yanlıştır?",
      "options": {
        "A": "Sayaç başlangıçta 0'dır.",
        "B": "Her boşluk bulunduğunda sayaç 1 artar.",
        "C": "Sonuç döngü bittikten sonra yazdırılır.",
        "D": "Metnin her karakteri kontrol edilir.",
        "E": "İlk boşluk bulunduğunda döngü sona erer."
      },
      "answer": "E",
      "explanation": "Kodda break bulunmadığı için ilk boşluk bulunduğunda döngü sona ermez; sayaç 1 artırılır ve metnin sonuna kadar tüm karakterler kontrol edilir.",
      "code": "boslukSayisi = 0\nmetin = input(\"Bir Metin Girin \")\n\nfor i in range(len(metin)):\n    if metin[i] == \" \":\n        boslukSayisi += 1\n\nprint(f\"Bu metinde {boslukSayisi} adet boşluk vardır\")"
    },
    {
      "id": "net-1",
      "num": 1,
      "course": "ag",
      "topic": "Ağ Türleri, Mimariler ve Topolojiler",
      "question": "Bilgisayar ağlarının kurulmasının temel amaçlarından biri nedir?",
      "options": {
        "A": "Her bilgisayarı diğerlerinden yalıtmak",
        "B": "Dosyaları yalnızca yerel diskte tutmak",
        "C": "Bilgi ve donanım kaynaklarını paylaşmak",
        "D": "İşlemci frekansını artırmak"
      },
      "answer": "C",
      "explanation": "Ağ Türleri, Mimariler ve Topolojiler konusu kapsamında doğru yanıt 'C) Bilgi ve donanım kaynaklarını paylaşmak' seçeneğidir."
    },
    {
      "id": "net-2",
      "num": 2,
      "course": "ag",
      "topic": "Ağ Türleri, Mimariler ve Topolojiler",
      "question": "Bir ofiste birden fazla bilgisayarın tek bir yazıcıyı kullanması hangi ağ avantajına örnektir?",
      "options": {
        "A": "Kaynak paylaşımı",
        "B": "Sinyal modülasyonu",
        "C": "Paket parçalama",
        "D": "Adres maskeleme"
      },
      "answer": "A",
      "explanation": "Ağ Türleri, Mimariler ve Topolojiler konusu kapsamında doğru yanıt 'A) Kaynak paylaşımı' seçeneğidir."
    },
    {
      "id": "net-3",
      "num": 3,
      "course": "ag",
      "topic": "Ağ Türleri, Mimariler ve Topolojiler",
      "question": "Bir okulun aynı bina içindeki bilgisayarlarını birbirine bağlayan ağ hangi türdedir?",
      "options": {
        "A": "MAN",
        "B": "LAN",
        "C": "VPN",
        "D": "WAN"
      },
      "answer": "B",
      "explanation": "Ağ Türleri, Mimariler ve Topolojiler konusu kapsamında doğru yanıt 'B) LAN' seçeneğidir."
    },
    {
      "id": "net-4",
      "num": 4,
      "course": "ag",
      "topic": "Ağ Türleri, Mimariler ve Topolojiler",
      "question": "Bir şehirde farklı kampüslerin yerel ağlarını birbirine bağlayan ağ türü hangisidir?",
      "options": {
        "A": "SAN",
        "B": "PAN",
        "C": "MAN",
        "D": "LAN"
      },
      "answer": "C",
      "explanation": "Ağ Türleri, Mimariler ve Topolojiler konusu kapsamında doğru yanıt 'C) MAN' seçeneğidir."
    },
    {
      "id": "net-5",
      "num": 5,
      "course": "ag",
      "topic": "Ağ Türleri, Mimariler ve Topolojiler",
      "question": "Farklı ülkelerdeki şubeleri birbirine bağlayan ağ hangi coğrafi sınıfa girer?",
      "options": {
        "A": "MAN",
        "B": "LAN",
        "C": "WAN",
        "D": "PAN"
      },
      "answer": "C",
      "explanation": "Ağ Türleri, Mimariler ve Topolojiler konusu kapsamında doğru yanıt 'C) WAN' seçeneğidir."
    },
    {
      "id": "net-6",
      "num": 6,
      "course": "ag",
      "topic": "Ağ Türleri, Mimariler ve Topolojiler",
      "question": "Bluetooth ile telefon ve kulaklık arasında kurulan küçük ölçekli ağ hangisidir?",
      "options": {
        "A": "MAN",
        "B": "LAN",
        "C": "PAN",
        "D": "WAN"
      },
      "answer": "C",
      "explanation": "Ağ Türleri, Mimariler ve Topolojiler konusu kapsamında doğru yanıt 'C) PAN' seçeneğidir."
    },
    {
      "id": "net-7",
      "num": 7,
      "course": "ag",
      "topic": "Ağ Türleri, Mimariler ve Topolojiler",
      "question": "İstemci-sunucu mimarisinde istemcinin temel rolü nedir?",
      "options": {
        "A": "Bütün trafiği yönlendirmek",
        "B": "İnternet adreslerini dağıtmayı zorunlu kılmak",
        "C": "Sinyalleri yükseltmek",
        "D": "Sunucudan hizmet talep etmek"
      },
      "answer": "D",
      "explanation": "Ağ Türleri, Mimariler ve Topolojiler konusu kapsamında doğru yanıt 'D) Sunucudan hizmet talep etmek' seçeneğidir."
    },
    {
      "id": "net-8",
      "num": 8,
      "course": "ag",
      "topic": "Ağ Türleri, Mimariler ve Topolojiler",
      "question": "Eşler arası (Peer-to-Peer) ağ mimarisinde bir bilgisayar hangi rolü üstlenebilir?",
      "options": {
        "A": "Hem istemci hem sunucu",
        "B": "Yalnızca sunucu",
        "C": "Yalnızca istemci",
        "D": "Yalnızca yönlendirici"
      },
      "answer": "A",
      "explanation": "Ağ Türleri, Mimariler ve Topolojiler konusu kapsamında doğru yanıt 'A) Hem istemci hem sunucu' seçeneğidir."
    },
    {
      "id": "net-9",
      "num": 9,
      "course": "ag",
      "topic": "Ağ Türleri, Mimariler ve Topolojiler",
      "question": "Dosya sunucusunun temel görevi nedir?",
      "options": {
        "A": "Kablodaki paraziti ölçmek",
        "B": "Kablosuz bağlantının frekansını değiştirmek",
        "C": "Dosyaları ağ üzerinden erişime sunmak",
        "D": "Analog sinyali sayısala dönüştürmek"
      },
      "answer": "C",
      "explanation": "Ağ Türleri, Mimariler ve Topolojiler konusu kapsamında doğru yanıt 'C) Dosyaları ağ üzerinden erişime sunmak' seçeneğidir."
    },
    {
      "id": "net-10",
      "num": 10,
      "course": "ag",
      "topic": "Ağ Türleri, Mimariler ve Topolojiler",
      "question": "Ana makine (mainframe) modelindeki basit terminallerin işlevi nedir?",
      "options": {
        "A": "Bağımsız veri merkezi işletmek",
        "B": "Merkezi sistemle kullanıcı etkileşimini sağlamak",
        "C": "Ağdaki bütün sunucuların yedeğini almak",
        "D": "Her paketi internete yönlendirmek"
      },
      "answer": "B",
      "explanation": "Ağ Türleri, Mimariler ve Topolojiler konusu kapsamında doğru yanıt 'B) Merkezi sistemle kullanıcı etkileşimini sağlamak' seçeneğidir."
    },
    {
      "id": "net-11",
      "num": 11,
      "course": "ag",
      "topic": "Ağ Türleri, Mimariler ve Topolojiler",
      "question": "Topoloji kavramı ağlarda neyi ifade eder?",
      "options": {
        "A": "Parolaların karakter sayısını",
        "B": "IP adreslerinin kiralama süresini",
        "C": "Dosya türlerinin uzantılarını",
        "D": "Düğümlerin bağlantı ve yerleşim düzenini"
      },
      "answer": "D",
      "explanation": "Ağ Türleri, Mimariler ve Topolojiler konusu kapsamında doğru yanıt 'D) Düğümlerin bağlantı ve yerleşim düzenini' seçeneğidir."
    },
    {
      "id": "net-12",
      "num": 12,
      "course": "ag",
      "topic": "Ağ Türleri, Mimariler ve Topolojiler",
      "question": "Doğrusal (bus) topolojide cihazlar nasıl bağlanır?",
      "options": {
        "A": "Ayrı ayrı merkezi anahtarlara",
        "B": "Ortak bir ana hat kablosuna",
        "C": "Her cihaz diğer tüm cihazlara",
        "D": "Her cihaz yalnızca iki komşusuna"
      },
      "answer": "B",
      "explanation": "Ağ Türleri, Mimariler ve Topolojiler konusu kapsamında doğru yanıt 'B) Ortak bir ana hat kablosuna' seçeneğidir."
    },
    {
      "id": "net-13",
      "num": 13,
      "course": "ag",
      "topic": "Ağ Türleri, Mimariler ve Topolojiler",
      "question": "Doğrusal koaksiyel ağın uçlarında sonlandırıcı kullanılmasının amacı nedir?",
      "options": {
        "A": "Veriyi optik sinyale çevirmek",
        "B": "IP adresi dağıtmak",
        "C": "Sinyal yansımasını önlemek",
        "D": "MAC adresi oluşturmak"
      },
      "answer": "C",
      "explanation": "Ağ Türleri, Mimariler ve Topolojiler konusu kapsamında doğru yanıt 'C) Sinyal yansımasını önlemek' seçeneğidir."
    },
    {
      "id": "net-14",
      "num": 14,
      "course": "ag",
      "topic": "Ağ Türleri, Mimariler ve Topolojiler",
      "question": "Klasik paylaşımlı Ethernet ortamında CSMA/CD hangi olayı algılamak için kullanılır?",
      "options": {
        "A": "Şifreleme anahtarı uzunluğu",
        "B": "Alan adı uyuşmazlığı",
        "C": "Veri çarpışması",
        "D": "IP adresi kiralama süresi"
      },
      "answer": "C",
      "explanation": "Ağ Türleri, Mimariler ve Topolojiler konusu kapsamında doğru yanıt 'C) Veri çarpışması' seçeneğidir."
    },
    {
      "id": "net-15",
      "num": 15,
      "course": "ag",
      "topic": "Ağ Türleri, Mimariler ve Topolojiler",
      "question": "Token Ring ağında gönderme hakkı hangi mekanizma ile düzenlenir?",
      "options": {
        "A": "DNS sorgusu",
        "B": "DHCP teklifi",
        "C": "Dolaşan jeton",
        "D": "Yönlendirme tablosu"
      },
      "answer": "C",
      "explanation": "Ağ Türleri, Mimariler ve Topolojiler konusu kapsamında doğru yanıt 'C) Dolaşan jeton' seçeneğidir."
    },
    {
      "id": "net-16",
      "num": 16,
      "course": "ag",
      "topic": "Ağ Türleri, Mimariler ve Topolojiler",
      "question": "Klasik halka topolojisinde bir bağlantının kopması hangi sonuca yol açabilir?",
      "options": {
        "A": "Ağ kapasitesinin iki katına çıkmasına",
        "B": "Topolojinin otomatik olarak mesh yapısına dönüşmesine",
        "C": "Tüm düğümlerin IP adresinin değişmesine",
        "D": "Halka boyunca iletişimin kesilmesine"
      },
      "answer": "D",
      "explanation": "Ağ Türleri, Mimariler ve Topolojiler konusu kapsamında doğru yanıt 'D) Halka boyunca iletişimin kesilmesine' seçeneğidir."
    },
    {
      "id": "net-17",
      "num": 17,
      "course": "ag",
      "topic": "Ağ Türleri, Mimariler ve Topolojiler",
      "question": "Star-wired ring topolojisinin fiziksel ve mantıksal görünümü nasıldır?",
      "options": {
        "A": "Fiziksel bus, mantıksal ağaç",
        "B": "Fiziksel yıldız, mantıksal halka",
        "C": "Fiziksel mesh, mantıksal yıldız",
        "D": "Fiziksel halka, mantıksal mesh"
      },
      "answer": "B",
      "explanation": "Ağ Türleri, Mimariler ve Topolojiler konusu kapsamında doğru yanıt 'B) Fiziksel yıldız, mantıksal halka' seçeneğidir."
    },
    {
      "id": "net-18",
      "num": 18,
      "course": "ag",
      "topic": "Ağ Türleri, Mimariler ve Topolojiler",
      "question": "Token Ring sisteminde iki MAU'yu bağlamak için kullanılan portlar hangileridir?",
      "options": {
        "A": "RI ve RO",
        "B": "WAN ve DHCP",
        "C": "TX ve USB",
        "D": "HDMI ve RJ11"
      },
      "answer": "A",
      "explanation": "Ağ Türleri, Mimariler ve Topolojiler konusu kapsamında doğru yanıt 'A) RI ve RO' seçeneğidir."
    },
    {
      "id": "net-19",
      "num": 19,
      "course": "ag",
      "topic": "Ağ Türleri, Mimariler ve Topolojiler",
      "question": "Yıldız topolojisinde bir bilgisayarın bağlantı kablosu koparsa normalde ne olur?",
      "options": {
        "A": "Sunucunun IP adresi sıfırlanır",
        "B": "Bütün bilgisayarlar ağdan çıkar",
        "C": "Yalnızca o bilgisayarın bağlantısı kesilir",
        "D": "Diğer cihazların MAC adresleri değişir"
      },
      "answer": "C",
      "explanation": "Ağ Türleri, Mimariler ve Topolojiler konusu kapsamında doğru yanıt 'C) Yalnızca o bilgisayarın bağlantısı kesilir' seçeneğidir."
    },
    {
      "id": "net-20",
      "num": 20,
      "course": "ag",
      "topic": "Ağ Türleri, Mimariler ve Topolojiler",
      "question": "Yıldız topolojisinde bütün cihazların bağlı olduğu anahtar arızalanırsa ne beklenir?",
      "options": {
        "A": "Yalnızca en son bağlanan cihaz etkilenir",
        "B": "Ağın fiziksel yapısı halka olur",
        "C": "Veri transfer hızı artar",
        "D": "Anahtara bağlı cihazlar arası iletişim kesilir"
      },
      "answer": "D",
      "explanation": "Ağ Türleri, Mimariler ve Topolojiler konusu kapsamında doğru yanıt 'D) Anahtara bağlı cihazlar arası iletişim kesilir' seçeneğidir."
    },
    {
      "id": "net-21",
      "num": 21,
      "course": "ag",
      "topic": "Ağ Türleri, Mimariler ve Topolojiler",
      "question": "Birden fazla yıldız ağın hiyerarşik olarak bağlanması hangi topolojiye örnektir?",
      "options": {
        "A": "Doğrusal",
        "B": "Halka",
        "C": "Tam örgü",
        "D": "Ağaç"
      },
      "answer": "D",
      "explanation": "Ağ Türleri, Mimariler ve Topolojiler konusu kapsamında doğru yanıt 'D) Ağaç' seçeneğidir."
    },
    {
      "id": "net-22",
      "num": 22,
      "course": "ag",
      "topic": "Ağ Türleri, Mimariler ve Topolojiler",
      "question": "Tam mesh topolojisinde cihazlar nasıl bağlantı kurar?",
      "options": {
        "A": "Cihazlar yalnızca halka şeklinde bağlanır",
        "B": "Tüm cihazlar tek kabloyu paylaşır",
        "C": "Her cihaz tek bir merkezle bağlantı kurar",
        "D": "Her cihaz diğer tüm cihazlara doğrudan bağlanır"
      },
      "answer": "D",
      "explanation": "Ağ Türleri, Mimariler ve Topolojiler konusu kapsamında doğru yanıt 'D) Her cihaz diğer tüm cihazlara doğrudan bağlanır' seçeneğidir."
    },
    {
      "id": "net-23",
      "num": 23,
      "course": "ag",
      "topic": "Ağ Türleri, Mimariler ve Topolojiler",
      "question": "Tam mesh topolojisinde 5 düğüm arasında kaç çift yönlü fiziksel bağlantı gerekir?",
      "options": {
        "A": "5",
        "B": "15",
        "C": "10",
        "D": "20"
      },
      "answer": "C",
      "explanation": "Tam mesh topolojisinde bağlantı sayısı n·(n-1)/2 formülüyle bulunur: 5·4/2 = 10 bağlantı."
    },
    {
      "id": "net-24",
      "num": 24,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "Ağ arabirim kartının (NIC) temel görevi nedir?",
      "options": {
        "A": "Güç kaynağının voltajını sabitlemek",
        "B": "Veritabanını yedeklemek",
        "C": "Cihazın ağ üzerinden veri alıp göndermesini sağlamak",
        "D": "Alan adlarını kaydetmek"
      },
      "answer": "C",
      "explanation": "Ağ Cihazları ve Kablolama konusu kapsamında doğru yanıt 'C) Cihazın ağ üzerinden veri alıp göndermesini sağlamak' seçeneğidir."
    },
    {
      "id": "net-25",
      "num": 25,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "Standart Ethernet MAC adresinin uzunluğu kaç bittir?",
      "options": {
        "A": "48",
        "B": "32",
        "C": "128",
        "D": "16"
      },
      "answer": "A",
      "explanation": "Standart Ethernet MAC (fiziksel) adresi 48 bittir (6 bayt, onaltılık gösterilir). IPv4 32 bit, IPv6 128 bittir."
    },
    {
      "id": "net-26",
      "num": 26,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "MAC adreslerine göre Ethernet çerçevelerini uygun porta ileten cihaz hangisidir?",
      "options": {
        "A": "Hub",
        "B": "Switch",
        "C": "Repeater",
        "D": "Modem"
      },
      "answer": "B",
      "explanation": "Ağ Cihazları ve Kablolama konusu kapsamında doğru yanıt 'B) Switch' seçeneğidir."
    },
    {
      "id": "net-27",
      "num": 27,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "Bir hub aldığı sinyali genel olarak nasıl iletir?",
      "options": {
        "A": "Alan adını çözüp sunucuya gönderir",
        "B": "Yalnızca hedef MAC adresinin portuna gönderir",
        "C": "Geldiği port dışındaki diğer portlara tekrarlar",
        "D": "IP adresine göre uzak ağa yollar"
      },
      "answer": "C",
      "explanation": "Ağ Cihazları ve Kablolama konusu kapsamında doğru yanıt 'C) Geldiği port dışındaki diğer portlara tekrarlar' seçeneğidir."
    },
    {
      "id": "net-28",
      "num": 28,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "Farklı IP ağları arasında paket iletmek için kullanılan cihaz hangisidir?",
      "options": {
        "A": "Hub",
        "B": "Router",
        "C": "Repeater",
        "D": "Print server"
      },
      "answer": "B",
      "explanation": "Ağ Cihazları ve Kablolama konusu kapsamında doğru yanıt 'B) Router' seçeneğidir."
    },
    {
      "id": "net-29",
      "num": 29,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "Modem terimindeki modülasyon ve demodülasyon ne ile ilgilidir?",
      "options": {
        "A": "Ağ kullanıcılarının yetkilendirilmesiyle",
        "B": "Sinyallerin iletim ortamına uygun biçime dönüştürülmesiyle",
        "C": "Dosyaların yedeklenmesiyle",
        "D": "MAC adreslerinin atanmasıyla"
      },
      "answer": "B",
      "explanation": "Ağ Cihazları ve Kablolama konusu kapsamında doğru yanıt 'B) Sinyallerin iletim ortamına uygun biçime dönüştürülmesiyle' seçeneğidir."
    },
    {
      "id": "net-30",
      "num": 30,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "ADSL bağlantısının asimetrik olarak adlandırılmasının nedeni nedir?",
      "options": {
        "A": "İndirme ve yükleme hızlarının farklı olması",
        "B": "Sadece tek yönlü veri iletmesi",
        "C": "Yalnızca fiber optik çalışabilmesi",
        "D": "IP adresi kullanmaması"
      },
      "answer": "A",
      "explanation": "Ağ Cihazları ve Kablolama konusu kapsamında doğru yanıt 'A) İndirme ve yükleme hızlarının farklı olması' seçeneğidir."
    },
    {
      "id": "net-31",
      "num": 31,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "VDSL teknolojisi esas olarak hangi ortamda yüksek hızlı veri iletimi sağlar?",
      "options": {
        "A": "Bakır telefon hatlarında",
        "B": "Bluetooth bağlantısında",
        "C": "Kızılötesi bağlantıda",
        "D": "Koaksiyel televizyon hattında"
      },
      "answer": "A",
      "explanation": "Ağ Cihazları ve Kablolama konusu kapsamında doğru yanıt 'A) Bakır telefon hatlarında' seçeneğidir."
    },
    {
      "id": "net-32",
      "num": 32,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "Kablolu bir yerel ağa kablosuz cihazların erişmesini sağlayan aygıt hangisidir?",
      "options": {
        "A": "Media terminator",
        "B": "Print server",
        "C": "Access point",
        "D": "Hub"
      },
      "answer": "C",
      "explanation": "Ağ Cihazları ve Kablolama konusu kapsamında doğru yanıt 'C) Access point' seçeneğidir."
    },
    {
      "id": "net-33",
      "num": 33,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "Zayıflayan dijital ağ sinyalini yeniden üreterek iletim mesafesini artıran cihaz hangisidir?",
      "options": {
        "A": "Firewall",
        "B": "Repeater",
        "C": "DNS sunucusu",
        "D": "Router"
      },
      "answer": "B",
      "explanation": "Ağ Cihazları ve Kablolama konusu kapsamında doğru yanıt 'B) Repeater' seçeneğidir."
    },
    {
      "id": "net-34",
      "num": 34,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "Bir ağ yazıcısını ağdaki kullanıcıların erişimine sunmak için hangi aygıt kullanılabilir?",
      "options": {
        "A": "DSL filtresi",
        "B": "Hub terminatörü",
        "C": "Print server",
        "D": "Repeater"
      },
      "answer": "C",
      "explanation": "Ağ Cihazları ve Kablolama konusu kapsamında doğru yanıt 'C) Print server' seçeneğidir."
    },
    {
      "id": "net-35",
      "num": 35,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "Powerline teknolojisi veriyi hangi mevcut altyapı üzerinden taşır?",
      "options": {
        "A": "Elektrik tesisatı",
        "B": "Telefon santrali",
        "C": "Uydu anteni",
        "D": "Kızılötesi ışık"
      },
      "answer": "A",
      "explanation": "Ağ Cihazları ve Kablolama konusu kapsamında doğru yanıt 'A) Elektrik tesisatı' seçeneğidir."
    },
    {
      "id": "net-36",
      "num": 36,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "Gelen ve giden ağ trafiğini güvenlik kurallarına göre filtreleyen cihaz hangisidir?",
      "options": {
        "A": "Hub",
        "B": "Repeater",
        "C": "Print server",
        "D": "Firewall"
      },
      "answer": "D",
      "explanation": "Ağ Cihazları ve Kablolama konusu kapsamında doğru yanıt 'D) Firewall' seçeneğidir."
    },
    {
      "id": "net-37",
      "num": 37,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "Koaksiyel kablonun Ethernet uygulamalarında kullanılan bağlayıcı türü hangisidir?",
      "options": {
        "A": "RJ45",
        "B": "BNC",
        "C": "RJ11",
        "D": "SC"
      },
      "answer": "B",
      "explanation": "Ağ Cihazları ve Kablolama konusu kapsamında doğru yanıt 'B) BNC' seçeneğidir."
    },
    {
      "id": "net-38",
      "num": 38,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "10BASE2 Ethernet standardında bir kablo segmentinin azami uzunluğu nedir?",
      "options": {
        "A": "100 m",
        "B": "500 m",
        "C": "1000 m",
        "D": "185 m"
      },
      "answer": "D",
      "explanation": "10BASE2 (ince koaksiyel / Thinnet) maksimum 185 metre; 10BASE5 (kalın koaksiyel) 500 metre; 10BASE-T (UTP) 100 metredir."
    },
    {
      "id": "net-39",
      "num": 39,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "10BASE5 standardında kullanılan kalın koaksiyel kablonun azami segment uzunluğu nedir?",
      "options": {
        "A": "500 m",
        "B": "50 m",
        "C": "100 m",
        "D": "185 m"
      },
      "answer": "A",
      "explanation": "10BASE5 (Thicknet / kalın koaksiyel) segment uzunluğu en fazla 500 metredir."
    },
    {
      "id": "net-40",
      "num": 40,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "10BASE-T standardındaki 10 sayısı hangi özelliği belirtir?",
      "options": {
        "A": "10 metre kablo sınırını",
        "B": "10 bit MAC adresini",
        "C": "10 Mbit/s veri hızını",
        "D": "10 adet kablo çiftini"
      },
      "answer": "C",
      "explanation": "Ağ Cihazları ve Kablolama konusu kapsamında doğru yanıt 'C) 10 Mbit/s veri hızını' seçeneğidir."
    },
    {
      "id": "net-41",
      "num": 41,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "UTP ifadesinin açılımı hangisidir?",
      "options": {
        "A": "Unified Transport Port",
        "B": "Unicast Transmission Packet",
        "C": "Universal Transfer Protocol",
        "D": "Unshielded Twisted Pair"
      },
      "answer": "D",
      "explanation": "Ağ Cihazları ve Kablolama konusu kapsamında doğru yanıt 'D) Unshielded Twisted Pair' seçeneğidir."
    },
    {
      "id": "net-42",
      "num": 42,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "STP kablonun UTP kablodan temel farkı nedir?",
      "options": {
        "A": "Elektromanyetik parazite karşı ekranlama içermesi",
        "B": "Veriyi ışıkla taşıması",
        "C": "Yalnızca tek telden oluşması",
        "D": "Koaksiyel yapıda olması"
      },
      "answer": "A",
      "explanation": "Ağ Cihazları ve Kablolama konusu kapsamında doğru yanıt 'A) Elektromanyetik parazite karşı ekranlama içermesi' seçeneğidir."
    },
    {
      "id": "net-43",
      "num": 43,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "Standart dört çiftli Ethernet UTP kablosunda kaç iletken bulunur?",
      "options": {
        "A": "8",
        "B": "16",
        "C": "4",
        "D": "2"
      },
      "answer": "A",
      "explanation": "Ağ Cihazları ve Kablolama konusu kapsamında doğru yanıt 'A) 8' seçeneğidir."
    },
    {
      "id": "net-44",
      "num": 44,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "Bükümlü çift kablolarda tellerin birbirine sarılmasının amacı nedir?",
      "options": {
        "A": "Kabloyu optik ortama çevirmek",
        "B": "Elektromanyetik girişimin etkisini azaltmak",
        "C": "IP adresini sabitlemek",
        "D": "Konektör pin sayısını artırmak"
      },
      "answer": "B",
      "explanation": "Ağ Cihazları ve Kablolama konusu kapsamında doğru yanıt 'B) Elektromanyetik girişimin etkisini azaltmak' seçeneğidir."
    },
    {
      "id": "net-45",
      "num": 45,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "Bakır Ethernet bükümlü çift bağlantılarında yaygın azami kanal uzunluğu nedir?",
      "options": {
        "A": "100 m",
        "B": "500 m",
        "C": "2 km",
        "D": "10 m"
      },
      "answer": "A",
      "explanation": "Bakır bükümlü çift (UTP/STP) Ethernet kablolarında standart maksimum kanal uzunluğu 100 metredir."
    },
    {
      "id": "net-46",
      "num": 46,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "UTP Ethernet kablolarının cihazlara takılmasında kullanılan yaygın konektör hangisidir?",
      "options": {
        "A": "SC",
        "B": "BNC",
        "C": "RJ45",
        "D": "ST"
      },
      "answer": "C",
      "explanation": "Ağ Cihazları ve Kablolama konusu kapsamında doğru yanıt 'C) RJ45' seçeneğidir."
    },
    {
      "id": "net-47",
      "num": 47,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "RJ45 konektörü kabloya takıldıktan sonra damarların doğru bağlandığını denetlemek için hangi araç kullanılır?",
      "options": {
        "A": "Kablo test cihazı",
        "B": "Modem",
        "C": "DNS sunucusu",
        "D": "Erişim noktası"
      },
      "answer": "A",
      "explanation": "Ağ Cihazları ve Kablolama konusu kapsamında doğru yanıt 'A) Kablo test cihazı' seçeneğidir."
    },
    {
      "id": "net-48",
      "num": 48,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "Fiber optik kabloda bilgi hangi biçimde taşınır?",
      "options": {
        "A": "Manyetik şerit",
        "B": "Elektrik akımı",
        "C": "Işık sinyalleri",
        "D": "Ses dalgaları"
      },
      "answer": "C",
      "explanation": "Ağ Cihazları ve Kablolama konusu kapsamında doğru yanıt 'C) Işık sinyalleri' seçeneğidir."
    },
    {
      "id": "net-49",
      "num": 49,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "Yoğun elektromanyetik girişimin olduğu bir ortamda hangi iletim ortamı bu girişimden etkilenmez?",
      "options": {
        "A": "Koaksiyel bakır kablo",
        "B": "Fiber optik kablo",
        "C": "Ekranlı bükümlü çift",
        "D": "Ekransız bükümlü çift"
      },
      "answer": "B",
      "explanation": "Ağ Cihazları ve Kablolama konusu kapsamında doğru yanıt 'B) Fiber optik kablo' seçeneğidir."
    },
    {
      "id": "net-50",
      "num": 50,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "Uzun mesafeli optik iletişimde genellikle tercih edilen fiber türü hangisidir?",
      "options": {
        "A": "Tek modlu fiber",
        "B": "UTP",
        "C": "Çok modlu basamak indisli fiber",
        "D": "STP"
      },
      "answer": "A",
      "explanation": "Ağ Cihazları ve Kablolama konusu kapsamında doğru yanıt 'A) Tek modlu fiber' seçeneğidir."
    },
    {
      "id": "net-51",
      "num": 51,
      "course": "ag",
      "topic": "Ağ Cihazları ve Kablolama",
      "question": "Fiber optik ağlarda kullanılan bağlayıcı çiftlerinden hangisi doğrudur?",
      "options": {
        "A": "SC ve ST",
        "B": "BNC ve RJ45",
        "C": "RJ45 ve RJ11",
        "D": "USB ve HDMI"
      },
      "answer": "A",
      "explanation": "Ağ Cihazları ve Kablolama konusu kapsamında doğru yanıt 'A) SC ve ST' seçeneğidir."
    },
    {
      "id": "net-52",
      "num": 52,
      "course": "ag",
      "topic": "Kablosuz Ağlar ve Standartlar",
      "question": "Kablosuz yerel ağlarda (WLAN) veri aktarımının temel fiziksel ortamı nedir?",
      "options": {
        "A": "Bakır telefon hattı",
        "B": "Koaksiyel kablo",
        "C": "Cam fiber",
        "D": "Radyo dalgaları"
      },
      "answer": "D",
      "explanation": "Kablosuz Ağlar ve Standartlar konusu kapsamında doğru yanıt 'D) Radyo dalgaları' seçeneğidir."
    },
    {
      "id": "net-53",
      "num": 53,
      "course": "ag",
      "topic": "Kablosuz Ağlar ve Standartlar",
      "question": "Wi-Fi altyapı (infrastructure) modunda kablosuz istemciler genellikle hangi cihazla haberleşir?",
      "options": {
        "A": "Koaksiyel sonlandırıcı",
        "B": "Kablo test cihazı",
        "C": "Yazdırma sunucusu",
        "D": "Erişim noktası"
      },
      "answer": "D",
      "explanation": "Kablosuz Ağlar ve Standartlar konusu kapsamında doğru yanıt 'D) Erişim noktası' seçeneğidir."
    },
    {
      "id": "net-54",
      "num": 54,
      "course": "ag",
      "topic": "Kablosuz Ağlar ve Standartlar",
      "question": "Ad-hoc kablosuz ağın temel özelliği nedir?",
      "options": {
        "A": "Tüm düğümlerin kablolu bir hub kullanması",
        "B": "Yalnızca fiber kablo ile haberleşmesi",
        "C": "Cihazların erişim noktası olmadan doğrudan haberleşebilmesi",
        "D": "Her cihazın ayrı bir modem kullanması"
      },
      "answer": "C",
      "explanation": "Kablosuz Ağlar ve Standartlar konusu kapsamında doğru yanıt 'C) Cihazların erişim noktası olmadan doğrudan haberleşebilmesi' seçeneğidir."
    },
    {
      "id": "net-55",
      "num": 55,
      "course": "ag",
      "topic": "Kablosuz Ağlar ve Standartlar",
      "question": "IEEE 802.11 standart ailesi hangi teknolojiyi tanımlar?",
      "options": {
        "A": "Kablosuz yerel alan ağları",
        "B": "Elektronik posta aktarımı",
        "C": "Kablolu telefon santralleri",
        "D": "IPv6 adresleme"
      },
      "answer": "A",
      "explanation": "Kablosuz Ağlar ve Standartlar konusu kapsamında doğru yanıt 'A) Kablosuz yerel alan ağları' seçeneğidir."
    },
    {
      "id": "net-56",
      "num": 56,
      "course": "ag",
      "topic": "Kablosuz Ağlar ve Standartlar",
      "question": "IEEE 802.3 standart ailesi hangi ağ teknolojisiyle ilişkilidir?",
      "options": {
        "A": "Wi-Fi",
        "B": "ISDN",
        "C": "Bluetooth",
        "D": "Ethernet"
      },
      "answer": "D",
      "explanation": "Kablosuz Ağlar ve Standartlar konusu kapsamında doğru yanıt 'D) Ethernet' seçeneğidir."
    },
    {
      "id": "net-57",
      "num": 57,
      "course": "ag",
      "topic": "Kablosuz Ağlar ve Standartlar",
      "question": "IEEE 802.15 standart ailesi hangi ağ türüyle ilişkilidir?",
      "options": {
        "A": "Geniş alan fiber omurgası",
        "B": "Uydu televizyon ağı",
        "C": "Kablosuz kişisel alan ağı",
        "D": "Kablolu şehir ağı"
      },
      "answer": "C",
      "explanation": "Kablosuz Ağlar ve Standartlar konusu kapsamında doğru yanıt 'C) Kablosuz kişisel alan ağı' seçeneğidir."
    },
    {
      "id": "net-58",
      "num": 58,
      "course": "ag",
      "topic": "Kablosuz Ağlar ve Standartlar",
      "question": "IrDA teknolojisinin iletişim ortamı nedir?",
      "options": {
        "A": "Fiber optik hat",
        "B": "Kızılötesi ışık",
        "C": "Mikrodalga uydu",
        "D": "Bakır Ethernet"
      },
      "answer": "B",
      "explanation": "Kablosuz Ağlar ve Standartlar konusu kapsamında doğru yanıt 'B) Kızılötesi ışık' seçeneğidir."
    },
    {
      "id": "net-59",
      "num": 59,
      "course": "ag",
      "topic": "Kablosuz Ağlar ve Standartlar",
      "question": "GPRS'in temel özelliği nedir?",
      "options": {
        "A": "GSM üzerinden paket anahtarlamalı veri iletimi",
        "B": "Analog televizyon yayınının güçlendirilmesi",
        "C": "Kablolu ağda MAC adresi ataması",
        "D": "Yerel ağda fiber üzerinden çerçeve iletimi"
      },
      "answer": "A",
      "explanation": "Kablosuz Ağlar ve Standartlar konusu kapsamında doğru yanıt 'A) GSM üzerinden paket anahtarlamalı veri iletimi' seçeneğidir."
    },
    {
      "id": "net-60",
      "num": 60,
      "course": "ag",
      "topic": "Kablosuz Ağlar ve Standartlar",
      "question": "WiMAX hangi amaçla geliştirilmiş bir teknolojidir?",
      "options": {
        "A": "Geniş kapsama alanında kablosuz geniş bant erişim",
        "B": "Kısa mesafeli kızılötesi kumanda",
        "C": "Koaksiyel ağ sonlandırma",
        "D": "Yerel dosya şifreleme"
      },
      "answer": "A",
      "explanation": "Kablosuz Ağlar ve Standartlar konusu kapsamında doğru yanıt 'A) Geniş kapsama alanında kablosuz geniş bant erişim' seçeneğidir."
    },
    {
      "id": "net-61",
      "num": 61,
      "course": "ag",
      "topic": "Kablosuz Ağlar ve Standartlar",
      "question": "IEEE kuruluşunun ağ alanındaki temel katkısı nedir?",
      "options": {
        "A": "Alan adlarını tek tek çözümlemek",
        "B": "Her bilgisayara IP adresi kiralamak",
        "C": "İnternet trafiğini uç cihazlarda filtrelemek",
        "D": "Yerel ağ teknolojileri için standartlar geliştirmek"
      },
      "answer": "D",
      "explanation": "Kablosuz Ağlar ve Standartlar konusu kapsamında doğru yanıt 'D) Yerel ağ teknolojileri için standartlar geliştirmek' seçeneğidir."
    },
    {
      "id": "net-62",
      "num": 62,
      "course": "ag",
      "topic": "Kablosuz Ağlar ve Standartlar",
      "question": "ITU'nun temel çalışma alanı nedir?",
      "options": {
        "A": "Uygulama parolalarının saklanması",
        "B": "Uluslararası telekomünikasyonun koordinasyonu ve standartları",
        "C": "Yerel dosya sistemlerinin biçimlendirilmesi",
        "D": "Bilgisayar işlemci tasarımı"
      },
      "answer": "B",
      "explanation": "Kablosuz Ağlar ve Standartlar konusu kapsamında doğru yanıt 'B) Uluslararası telekomünikasyonun koordinasyonu ve standartları' seçeneğidir."
    },
    {
      "id": "net-63",
      "num": 63,
      "course": "ag",
      "topic": "Sinyaller, Anahtarlama ve WAN",
      "question": "Analog sinyalin temel özelliği nedir?",
      "options": {
        "A": "Zaman içinde sürekli değerler alabilmesi",
        "B": "Daima paketlere ayrılması",
        "C": "Yalnızca iki ayrık değer alması",
        "D": "Sadece optik kabloda iletilebilmesi"
      },
      "answer": "A",
      "explanation": "Sinyaller, Anahtarlama ve WAN konusu kapsamında doğru yanıt 'A) Zaman içinde sürekli değerler alabilmesi' seçeneğidir."
    },
    {
      "id": "net-64",
      "num": 64,
      "course": "ag",
      "topic": "Sinyaller, Anahtarlama ve WAN",
      "question": "Dijital ikili verinin temel sembolleri hangileridir?",
      "options": {
        "A": "0 ve 9",
        "B": "A ve F",
        "C": "+ ve -",
        "D": "0 ve 1"
      },
      "answer": "D",
      "explanation": "Sinyaller, Anahtarlama ve WAN konusu kapsamında doğru yanıt 'D) 0 ve 1' seçeneğidir."
    },
    {
      "id": "net-65",
      "num": 65,
      "course": "ag",
      "topic": "Sinyaller, Anahtarlama ve WAN",
      "question": "Frekansın ölçü birimi nedir?",
      "options": {
        "A": "Hertz",
        "B": "Ohm",
        "C": "Volt",
        "D": "Bayt"
      },
      "answer": "A",
      "explanation": "Sinyaller, Anahtarlama ve WAN konusu kapsamında doğru yanıt 'A) Hertz' seçeneğidir."
    },
    {
      "id": "net-66",
      "num": 66,
      "course": "ag",
      "topic": "Sinyaller, Anahtarlama ve WAN",
      "question": "Senkron iletişim hangi kavramla ilişkilidir?",
      "options": {
        "A": "Zamanlama uyumu",
        "B": "Rastgele IP dağıtımı",
        "C": "Ağ maskesinin uzunluğu",
        "D": "Dosya şifrelemesi"
      },
      "answer": "A",
      "explanation": "Sinyaller, Anahtarlama ve WAN konusu kapsamında doğru yanıt 'A) Zamanlama uyumu' seçeneğidir."
    },
    {
      "id": "net-67",
      "num": 67,
      "course": "ag",
      "topic": "Sinyaller, Anahtarlama ve WAN",
      "question": "Bir bağlantının bant genişliği genel olarak neyi ifade eder?",
      "options": {
        "A": "Kablonun fiziksel rengini",
        "B": "Alan adı uzunluğunu",
        "C": "MAC adresi sayısını",
        "D": "Veri taşıma kapasitesini"
      },
      "answer": "D",
      "explanation": "Sinyaller, Anahtarlama ve WAN konusu kapsamında doğru yanıt 'D) Veri taşıma kapasitesini' seçeneğidir."
    },
    {
      "id": "net-68",
      "num": 68,
      "course": "ag",
      "topic": "Sinyaller, Anahtarlama ve WAN",
      "question": "Broadcast iletiminde paket yerel yayın alanında kimlere gönderilir?",
      "options": {
        "A": "Tüm ilgili alıcılara",
        "B": "Yalnızca DNS sunucularına",
        "C": "Yalnızca yönlendiricilere",
        "D": "Yalnızca tek hedefe"
      },
      "answer": "A",
      "explanation": "Sinyaller, Anahtarlama ve WAN konusu kapsamında doğru yanıt 'A) Tüm ilgili alıcılara' seçeneğidir."
    },
    {
      "id": "net-69",
      "num": 69,
      "course": "ag",
      "topic": "Sinyaller, Anahtarlama ve WAN",
      "question": "Devre anahtarlamalı iletişimde veri gönderilmeden önce ne yapılır?",
      "options": {
        "A": "Tüm veriler farklı rotalara bölünür",
        "B": "Her paket için DNS kaydı oluşturulur",
        "C": "Her cihazın MAC adresi silinir",
        "D": "Uçtan uca iletişim yolu kurulur"
      },
      "answer": "D",
      "explanation": "Sinyaller, Anahtarlama ve WAN konusu kapsamında doğru yanıt 'D) Uçtan uca iletişim yolu kurulur' seçeneğidir."
    },
    {
      "id": "net-70",
      "num": 70,
      "course": "ag",
      "topic": "Sinyaller, Anahtarlama ve WAN",
      "question": "Paket anahtarlama yönteminde veri nasıl iletilir?",
      "options": {
        "A": "Kesintisiz tek bir fiziksel devre zorunluluğuyla",
        "B": "Parçalara ayrılarak paketler halinde",
        "C": "Sadece analog ses dalgası olarak",
        "D": "Yalnızca sabit boyutlu ATM hücreleri halinde"
      },
      "answer": "B",
      "explanation": "Sinyaller, Anahtarlama ve WAN konusu kapsamında doğru yanıt 'B) Parçalara ayrılarak paketler halinde' seçeneğidir."
    },
    {
      "id": "net-71",
      "num": 71,
      "course": "ag",
      "topic": "Sinyaller, Anahtarlama ve WAN",
      "question": "Paket anahtarlamalı ağlarda paketler hedefe farklı sıralarda ulaşırsa ne gerekir?",
      "options": {
        "A": "Her paketi yeni bir IP ağına dönüştürme",
        "B": "Bütün yönlendiricileri kapatma",
        "C": "Gerektiğinde doğru sırada yeniden birleştirme",
        "D": "Kablo uzunluğunu değiştirme"
      },
      "answer": "C",
      "explanation": "Sinyaller, Anahtarlama ve WAN konusu kapsamında doğru yanıt 'C) Gerektiğinde doğru sırada yeniden birleştirme' seçeneğidir."
    },
    {
      "id": "net-72",
      "num": 72,
      "course": "ag",
      "topic": "Sinyaller, Anahtarlama ve WAN",
      "question": "Hücre anahtarlamada veri birimleri hangi özelliktedir?",
      "options": {
        "A": "Yalnızca ses sinyali taşır",
        "B": "Her zaman farklı uzunluktadır",
        "C": "Başlık içermez",
        "D": "Sabit uzunlukludur"
      },
      "answer": "D",
      "explanation": "Sinyaller, Anahtarlama ve WAN konusu kapsamında doğru yanıt 'D) Sabit uzunlukludur' seçeneğidir."
    },
    {
      "id": "net-73",
      "num": 73,
      "course": "ag",
      "topic": "Sinyaller, Anahtarlama ve WAN",
      "question": "ATM teknolojisinde bir hücre toplam kaç bayttır?",
      "options": {
        "A": "32",
        "B": "53",
        "C": "64",
        "D": "128"
      },
      "answer": "B",
      "explanation": "ATM (Asynchronous Transfer Mode) sabit boyutlu 53 baytlık hücreler kullanır (5 bayt başlık + 48 bayt veri)."
    },
    {
      "id": "net-74",
      "num": 74,
      "course": "ag",
      "topic": "Sinyaller, Anahtarlama ve WAN",
      "question": "Çevirmeli ağ (dial-up) bağlantısı geleneksel olarak hangi altyapıyı kullanır?",
      "options": {
        "A": "Fiber Metro Ethernet",
        "B": "Standart telefon hattı ve modem",
        "C": "Kablosuz kişisel ağ",
        "D": "Uydu televizyon alıcısı"
      },
      "answer": "B",
      "explanation": "Sinyaller, Anahtarlama ve WAN konusu kapsamında doğru yanıt 'B) Standart telefon hattı ve modem' seçeneğidir."
    },
    {
      "id": "net-75",
      "num": 75,
      "course": "ag",
      "topic": "Sinyaller, Anahtarlama ve WAN",
      "question": "Kiralık hat (leased line) bağlantısının ayırt edici özelliği nedir?",
      "options": {
        "A": "Her oturumda fiziksel kablo değiştirmesi",
        "B": "Ağdaki tüm cihazlara aynı IP'yi vermesi",
        "C": "İki nokta arasında tahsis edilmiş sürekli bağlantı sunması",
        "D": "Yalnızca kısa mesafede radyo yayını yapması"
      },
      "answer": "C",
      "explanation": "Sinyaller, Anahtarlama ve WAN konusu kapsamında doğru yanıt 'C) İki nokta arasında tahsis edilmiş sürekli bağlantı sunması' seçeneğidir."
    },
    {
      "id": "net-76",
      "num": 76,
      "course": "ag",
      "topic": "Sinyaller, Anahtarlama ve WAN",
      "question": "Frame Relay ağlarında kalıcı sanal devre hangi kısaltmayla ifade edilir?",
      "options": {
        "A": "PVC",
        "B": "MAC",
        "C": "SSID",
        "D": "NIC"
      },
      "answer": "A",
      "explanation": "Sinyaller, Anahtarlama ve WAN konusu kapsamında doğru yanıt 'A) PVC' seçeneğidir."
    },
    {
      "id": "net-77",
      "num": 77,
      "course": "ag",
      "topic": "Sinyaller, Anahtarlama ve WAN",
      "question": "ISDN BRI bağlantısının kanal yapısı hangisidir?",
      "options": {
        "A": "30 B ve 1 D",
        "B": "1 B ve 2 D",
        "C": "2 B ve 1 D",
        "D": "23 B ve 2 D"
      },
      "answer": "C",
      "explanation": "ISDN BRI (Basic Rate Interface) 2 adet 64 kbps B (veri/ses) kanalı ve 1 adet 16 kbps D (işaretleşme) kanalından (2B+D) oluşur."
    },
    {
      "id": "net-78",
      "num": 78,
      "course": "ag",
      "topic": "Sinyaller, Anahtarlama ve WAN",
      "question": "Kablo modem internet erişimi hangi şebekeyi kullanır?",
      "options": {
        "A": "Yalnızca fiber optik telefon santrali",
        "B": "Geleneksel Bluetooth ağı",
        "C": "Kablo TV şebekesi",
        "D": "Kızılötesi şebeke"
      },
      "answer": "C",
      "explanation": "Sinyaller, Anahtarlama ve WAN konusu kapsamında doğru yanıt 'C) Kablo TV şebekesi' seçeneğidir."
    },
    {
      "id": "net-79",
      "num": 79,
      "course": "ag",
      "topic": "Sinyaller, Anahtarlama ve WAN",
      "question": "G.SHDSL bağlantısında indirme ve yükleme hızları nasıl ilişkilidir?",
      "options": {
        "A": "İkisi birbirinden bağımsız olarak sürekli değişir",
        "B": "Birbirine eşittir",
        "C": "Yükleme hızı sıfırdır",
        "D": "İndirme daima yüklemenin iki katıdır"
      },
      "answer": "B",
      "explanation": "Sinyaller, Anahtarlama ve WAN konusu kapsamında doğru yanıt 'B) Birbirine eşittir' seçeneğidir."
    },
    {
      "id": "net-80",
      "num": 80,
      "course": "ag",
      "topic": "Sinyaller, Anahtarlama ve WAN",
      "question": "Metro Ethernet'in başlıca kullanım amacı nedir?",
      "options": {
        "A": "Bluetooth kulaklık eşleştirmek",
        "B": "Ölçeklenebilir yüksek bant genişlikli Ethernet erişimi sağlamak",
        "C": "Klasik Token Ring jetonunu yönetmek",
        "D": "Çevirmeli ağda analog ses taşımak"
      },
      "answer": "B",
      "explanation": "Sinyaller, Anahtarlama ve WAN konusu kapsamında doğru yanıt 'B) Ölçeklenebilir yüksek bant genişlikli Ethernet erişimi sağlamak' seçeneğidir."
    },
    {
      "id": "net-81",
      "num": 81,
      "course": "ag",
      "topic": "Ağ Güvenliği ve Tehditler",
      "question": "Ağ güvenliğinin temel amaçlarından biri nedir?",
      "options": {
        "A": "Yetkisiz erişimi engellemek ve veriyi korumak",
        "B": "İnternet hızını her koşulda ikiye katlamak",
        "C": "Her bağlantının fiziksel uzunluğunu artırmak",
        "D": "Tüm ağlarda aynı parolayı kullanmak"
      },
      "answer": "A",
      "explanation": "Ağ Güvenliği ve Tehditler konusu kapsamında doğru yanıt 'A) Yetkisiz erişimi engellemek ve veriyi korumak' seçeneğidir."
    },
    {
      "id": "net-82",
      "num": 82,
      "course": "ag",
      "topic": "Ağ Güvenliği ve Tehditler",
      "question": "Güvenilir bir sistemin ayırt edici özelliği nedir?",
      "options": {
        "A": "Bütün verileri şifresiz saklaması",
        "B": "Beklenen hizmeti istikrarlı biçimde yerine getirmesi",
        "C": "Hiçbir ağ bağlantısı kurmaması",
        "D": "Her kullanıcıya yönetici yetkisi vermesi"
      },
      "answer": "B",
      "explanation": "Ağ Güvenliği ve Tehditler konusu kapsamında doğru yanıt 'B) Beklenen hizmeti istikrarlı biçimde yerine getirmesi' seçeneğidir."
    },
    {
      "id": "net-83",
      "num": 83,
      "course": "ag",
      "topic": "Ağ Güvenliği ve Tehditler",
      "question": "Korumalı kurumsal bilgilerin izinsiz olarak elde edilmesi hangi güvenlik ihlalidir?",
      "options": {
        "A": "Yük dengeleme",
        "B": "Veri sıkıştırma",
        "C": "Bilgi hırsızlığı",
        "D": "Adresleme"
      },
      "answer": "C",
      "explanation": "Ağ Güvenliği ve Tehditler konusu kapsamında doğru yanıt 'C) Bilgi hırsızlığı' seçeneğidir."
    },
    {
      "id": "net-84",
      "num": 84,
      "course": "ag",
      "topic": "Ağ Güvenliği ve Tehditler",
      "question": "Bir kişinin kişisel bilgilerinin onun izni olmadan ele geçirilip kullanılması nedir?",
      "options": {
        "A": "Veri yedekleme",
        "B": "Paket anahtarlama",
        "C": "Hata denetimi",
        "D": "Kimlik hırsızlığı"
      },
      "answer": "D",
      "explanation": "Ağ Güvenliği ve Tehditler konusu kapsamında doğru yanıt 'D) Kimlik hırsızlığı' seçeneğidir."
    },
    {
      "id": "net-85",
      "num": 85,
      "course": "ag",
      "topic": "Ağ Güvenliği ve Tehditler",
      "question": "Bir sistemin meşru kullanıcılarının hizmete erişememesi hangi saldırı amacını gösterir?",
      "options": {
        "A": "Veri bütünlüğü kontrolü",
        "B": "Hizmet reddi",
        "C": "Kimlik doğrulama",
        "D": "Sinyal yükseltme"
      },
      "answer": "B",
      "explanation": "Ağ Güvenliği ve Tehditler konusu kapsamında doğru yanıt 'B) Hizmet reddi' seçeneğidir."
    },
    {
      "id": "net-86",
      "num": 86,
      "course": "ag",
      "topic": "Ağ Güvenliği ve Tehditler",
      "question": "Dış kaynaklı ağ tehdidi hangi duruma örnektir?",
      "options": {
        "A": "IT personelinin güvenlik yaması uygulaması",
        "B": "Yetkisi olmayan dış bir kişinin kuruma erişmeye çalışması",
        "C": "Sistem yöneticisinin yedek alması",
        "D": "Yetkili bir çalışanın kurum içi hesabı kötüye kullanması"
      },
      "answer": "B",
      "explanation": "Ağ Güvenliği ve Tehditler konusu kapsamında doğru yanıt 'B) Yetkisi olmayan dış bir kişinin kuruma erişmeye çalışması' seçeneğidir."
    },
    {
      "id": "net-87",
      "num": 87,
      "course": "ag",
      "topic": "Ağ Güvenliği ve Tehditler",
      "question": "Bir çalışanın kendisine verilen erişim yetkisini kötüye kullanması hangi tehdit kategorisindedir?",
      "options": {
        "A": "DNS önbellekleme",
        "B": "Harici fiziksel parazit",
        "C": "Dahili tehdit",
        "D": "Optik sinyal kaybı"
      },
      "answer": "C",
      "explanation": "Ağ Güvenliği ve Tehditler konusu kapsamında doğru yanıt 'C) Dahili tehdit' seçeneğidir."
    },
    {
      "id": "net-88",
      "num": 88,
      "course": "ag",
      "topic": "Ağ Güvenliği ve Tehditler",
      "question": "Sosyal mühendislik saldırılarının temel hedefi nedir?",
      "options": {
        "A": "Yönlendirme algoritmasını iyileştirmek",
        "B": "İnsanların güvenini ve dikkatsizliğini istismar etmek",
        "C": "Kablo kapasitesini düşürmek",
        "D": "Veri sıkıştırma oranını artırmak"
      },
      "answer": "B",
      "explanation": "Ağ Güvenliği ve Tehditler konusu kapsamında doğru yanıt 'B) İnsanların güvenini ve dikkatsizliğini istismar etmek' seçeneğidir."
    },
    {
      "id": "net-89",
      "num": 89,
      "course": "ag",
      "topic": "Ağ Güvenliği ve Tehditler",
      "question": "Saldırganın kendisini güvenilir bir kuruluş olarak gösteren sahte e-posta ile parola istemesi hangi saldırıdır?",
      "options": {
        "A": "Adware",
        "B": "Paket kaybı",
        "C": "Phishing",
        "D": "DDoS"
      },
      "answer": "C",
      "explanation": "Ağ Güvenliği ve Tehditler konusu kapsamında doğru yanıt 'C) Phishing' seçeneğidir."
    },
    {
      "id": "net-90",
      "num": 90,
      "course": "ag",
      "topic": "Ağ Güvenliği ve Tehditler",
      "question": "Telefon veya sesli görüşme üzerinden yapılan kimlik avına ne ad verilir?",
      "options": {
        "A": "Vishing",
        "B": "Spoofing",
        "C": "Spamming",
        "D": "Sniffing"
      },
      "answer": "A",
      "explanation": "Ağ Güvenliği ve Tehditler konusu kapsamında doğru yanıt 'A) Vishing' seçeneğidir."
    },
    {
      "id": "net-91",
      "num": 91,
      "course": "ag",
      "topic": "Ağ Güvenliği ve Tehditler",
      "question": "DoS ile DDoS arasındaki temel fark nedir?",
      "options": {
        "A": "DoS'un bir şifreleme protokolü olması",
        "B": "DDoS saldırısının birden çok kaynaktan gerçekleştirilmesi",
        "C": "DDoS'un yalnızca kimlik bilgisi çalması",
        "D": "DoS'un yalnızca kablosuz ağda gerçekleşmesi"
      },
      "answer": "B",
      "explanation": "Ağ Güvenliği ve Tehditler konusu kapsamında doğru yanıt 'B) DDoS saldırısının birden çok kaynaktan gerçekleştirilmesi' seçeneğidir."
    },
    {
      "id": "net-92",
      "num": 92,
      "course": "ag",
      "topic": "Ağ Güvenliği ve Tehditler",
      "question": "Olası parolaların art arda denenmesi hangi saldırı türüne örnektir?",
      "options": {
        "A": "Vishing",
        "B": "Phishing",
        "C": "Hizmet kümesi tanımlama",
        "D": "Kaba kuvvet (brute force)"
      },
      "answer": "D",
      "explanation": "Ağ Güvenliği ve Tehditler konusu kapsamında doğru yanıt 'D) Kaba kuvvet (brute force)' seçeneğidir."
    },
    {
      "id": "net-93",
      "num": 93,
      "course": "ag",
      "topic": "Ağ Güvenliği ve Tehditler",
      "question": "Kullanıcının bilgisi dışında kişisel veri toplayan yazılım nedir?",
      "options": {
        "A": "Antivirüs",
        "B": "VPN istemcisi",
        "C": "Yedekleme yazılımı",
        "D": "Casus yazılım (spyware)"
      },
      "answer": "D",
      "explanation": "Ağ Güvenliği ve Tehditler konusu kapsamında doğru yanıt 'D) Casus yazılım (spyware)' seçeneğidir."
    },
    {
      "id": "net-94",
      "num": 94,
      "course": "ag",
      "topic": "Ağ Güvenliği ve Tehditler",
      "question": "Kullanıcıya istenmeyen reklamlar gösteren yazılım türü hangisidir?",
      "options": {
        "A": "DHCP",
        "B": "Hipervizör",
        "C": "Adware",
        "D": "Firewall"
      },
      "answer": "C",
      "explanation": "Ağ Güvenliği ve Tehditler konusu kapsamında doğru yanıt 'C) Adware' seçeneğidir."
    },
    {
      "id": "net-95",
      "num": 95,
      "course": "ag",
      "topic": "Ağ Güvenliği ve Tehditler",
      "question": "Talep edilmemiş toplu elektronik postalara ne ad verilir?",
      "options": {
        "A": "Datagram",
        "B": "Frame",
        "C": "Spam",
        "D": "Token"
      },
      "answer": "C",
      "explanation": "Ağ Güvenliği ve Tehditler konusu kapsamında doğru yanıt 'C) Spam' seçeneğidir."
    },
    {
      "id": "net-96",
      "num": 96,
      "course": "ag",
      "topic": "Ağ Güvenliği ve Tehditler",
      "question": "Bir kullanıcının beyan ettiği kimliğin gerçekten ona ait olup olmadığının denetlenmesi nedir?",
      "options": {
        "A": "Sıkıştırma",
        "B": "Kimlik doğrulama",
        "C": "Yetki devri",
        "D": "Yönlendirme"
      },
      "answer": "B",
      "explanation": "Ağ Güvenliği ve Tehditler konusu kapsamında doğru yanıt 'B) Kimlik doğrulama' seçeneğidir."
    },
    {
      "id": "net-97",
      "num": 97,
      "course": "ag",
      "topic": "Ağ Güvenliği ve Tehditler",
      "question": "Aşağıdaki parola uygulamalarından hangisi ağ güvenliği açısından daha uygundur?",
      "options": {
        "A": "Parolayı herkese açık yerde saklamak",
        "B": "Uzun ve benzersiz parolalar kullanmak",
        "C": "Parolayı kullanıcı adıyla aynı yapmak",
        "D": "Tüm hesaplarda aynı parolayı kullanmak"
      },
      "answer": "B",
      "explanation": "Ağ Güvenliği ve Tehditler konusu kapsamında doğru yanıt 'B) Uzun ve benzersiz parolalar kullanmak' seçeneğidir."
    },
    {
      "id": "net-98",
      "num": 98,
      "course": "ag",
      "topic": "Ağ Güvenliği ve Tehditler",
      "question": "VPN'in ağ güvenliğindeki temel işlevi nedir?",
      "options": {
        "A": "Her ağda DHCP'yi devre dışı bırakmak",
        "B": "Uzak ağ erişimi için korumalı bağlantı sağlamak",
        "C": "İnternet paketlerinin IP adresini ortadan kaldırmak",
        "D": "Kabloların veri hızını fiziksel olarak artırmak"
      },
      "answer": "B",
      "explanation": "Ağ Güvenliği ve Tehditler konusu kapsamında doğru yanıt 'B) Uzak ağ erişimi için korumalı bağlantı sağlamak' seçeneğidir."
    },
    {
      "id": "net-99",
      "num": 99,
      "course": "ag",
      "topic": "Ağ Güvenliği ve Tehditler",
      "question": "İstenmeyen e-postaların gelen kutusuna ulaşmasını azaltmak için hangi araç kullanılır?",
      "options": {
        "A": "Kablo modem",
        "B": "Repeater",
        "C": "Spam filtresi",
        "D": "Hub"
      },
      "answer": "C",
      "explanation": "Ağ Güvenliği ve Tehditler konusu kapsamında doğru yanıt 'C) Spam filtresi' seçeneğidir."
    },
    {
      "id": "net-100",
      "num": 100,
      "course": "ag",
      "topic": "Ağ Güvenliği ve Tehditler",
      "question": "Yazılım güvenlik yamalarının uygulanmasının başlıca amacı nedir?",
      "options": {
        "A": "Bilinen güvenlik açıklarını gidermek",
        "B": "Ağ topolojisini değiştirmek",
        "C": "Konektör pin sayısını artırmak",
        "D": "MAC adreslerini yeniden dağıtmak"
      },
      "answer": "A",
      "explanation": "Ağ Güvenliği ve Tehditler konusu kapsamında doğru yanıt 'A) Bilinen güvenlik açıklarını gidermek' seçeneğidir."
    },
    {
      "id": "net-101",
      "num": 101,
      "course": "ag",
      "topic": "Ağ Güvenliği ve Tehditler",
      "question": "Antivirüs yazılımının temel işlevi nedir?",
      "options": {
        "A": "Ağ kablolarını test etmek",
        "B": "IP adresi kiralamak",
        "C": "Zararlı yazılımları tespit etmek ve engellemek",
        "D": "Fiziksel sinyali yükseltmek"
      },
      "answer": "C",
      "explanation": "Ağ Güvenliği ve Tehditler konusu kapsamında doğru yanıt 'C) Zararlı yazılımları tespit etmek ve engellemek' seçeneğidir."
    },
    {
      "id": "net-102",
      "num": 102,
      "course": "ag",
      "topic": "Ağ Güvenliği ve Tehditler",
      "question": "Kablosuz ağlarda SSID neyi ifade eder?",
      "options": {
        "A": "Şifreleme anahtarının bit uzunluğunu",
        "B": "Kablosuz ağın adını",
        "C": "Kablonun iletim hızını",
        "D": "IP adresinin ilk sekiz bitini"
      },
      "answer": "B",
      "explanation": "Ağ Güvenliği ve Tehditler konusu kapsamında doğru yanıt 'B) Kablosuz ağın adını' seçeneğidir."
    },
    {
      "id": "net-103",
      "num": 103,
      "course": "ag",
      "topic": "Ağ Güvenliği ve Tehditler",
      "question": "Kablosuz ağ erişim noktasının varsayılan yönetici parolası için hangi işlem uygundur?",
      "options": {
        "A": "Boş bırakmak",
        "B": "SSID ile aynı yapmak",
        "C": "Tüm kullanıcılarla paylaşmak",
        "D": "Güçlü ve benzersiz bir parola ile değiştirmek"
      },
      "answer": "D",
      "explanation": "Ağ Güvenliği ve Tehditler konusu kapsamında doğru yanıt 'D) Güçlü ve benzersiz bir parola ile değiştirmek' seçeneğidir."
    },
    {
      "id": "net-104",
      "num": 104,
      "course": "ag",
      "topic": "Ağ Güvenliği ve Tehditler",
      "question": "WEP sisteminin yetersizliklerine karşı geliştirilmiş kablosuz güvenlik standardı hangisidir?",
      "options": {
        "A": "WPA",
        "B": "PPP",
        "C": "SMTP",
        "D": "HTTP"
      },
      "answer": "A",
      "explanation": "Ağ Güvenliği ve Tehditler konusu kapsamında doğru yanıt 'A) WPA' seçeneğidir."
    },
    {
      "id": "net-105",
      "num": 105,
      "course": "ag",
      "topic": "OSI ve TCP/IP Katman Modelleri",
      "question": "OSI referans modeli kaç katmandan oluşur?",
      "options": {
        "A": "7",
        "B": "5",
        "C": "8",
        "D": "4"
      },
      "answer": "A",
      "explanation": "OSI referans modeli 7 katmandır (Fiziksel, Veri Bağlantı, Ağ, Taşıma, Oturum, Sunum, Uygulama)."
    },
    {
      "id": "net-106",
      "num": 106,
      "course": "ag",
      "topic": "OSI ve TCP/IP Katman Modelleri",
      "question": "OSI modelinin temel geliştirilme amacı nedir?",
      "options": {
        "A": "Bütün ağlarda aynı donanımı zorunlu kılmak",
        "B": "Ağ iletişimini katmanlara ayırarak standartlaştırmak",
        "C": "Yalnızca kablosuz ağlara IP dağıtmak",
        "D": "Kullanıcı verilerini tek bir sunucuda saklamak"
      },
      "answer": "B",
      "explanation": "OSI ve TCP/IP Katman Modelleri konusu kapsamında doğru yanıt 'B) Ağ iletişimini katmanlara ayırarak standartlaştırmak' seçeneğidir."
    },
    {
      "id": "net-107",
      "num": 107,
      "course": "ag",
      "topic": "OSI ve TCP/IP Katman Modelleri",
      "question": "OSI modelinde kullanıcı uygulamalarına en yakın katman hangisidir?",
      "options": {
        "A": "Fiziksel",
        "B": "Ağ",
        "C": "Veri bağlantı",
        "D": "Uygulama"
      },
      "answer": "D",
      "explanation": "OSI ve TCP/IP Katman Modelleri konusu kapsamında doğru yanıt 'D) Uygulama' seçeneğidir."
    },
    {
      "id": "net-108",
      "num": 108,
      "course": "ag",
      "topic": "OSI ve TCP/IP Katman Modelleri",
      "question": "Verinin biçim dönüştürme, sıkıştırma ve şifreleme işlevleri OSI'nin hangi katmanında tanımlanır?",
      "options": {
        "A": "Fiziksel",
        "B": "Sunum",
        "C": "Ağ",
        "D": "Oturum"
      },
      "answer": "B",
      "explanation": "OSI ve TCP/IP Katman Modelleri konusu kapsamında doğru yanıt 'B) Sunum' seçeneğidir."
    },
    {
      "id": "net-109",
      "num": 109,
      "course": "ag",
      "topic": "OSI ve TCP/IP Katman Modelleri",
      "question": "İki uygulama arasındaki iletişim oturumunun kurulması ve sonlandırılması hangi OSI katmanının işidir?",
      "options": {
        "A": "Fiziksel",
        "B": "Oturum",
        "C": "Veri bağlantı",
        "D": "Sunum"
      },
      "answer": "B",
      "explanation": "OSI ve TCP/IP Katman Modelleri konusu kapsamında doğru yanıt 'B) Oturum' seçeneğidir."
    },
    {
      "id": "net-110",
      "num": 110,
      "course": "ag",
      "topic": "OSI ve TCP/IP Katman Modelleri",
      "question": "OSI modelinde bir oturumun kesinti sonrası senkronizasyon noktasından sürdürülmesi hangi katmanla ilişkilidir?",
      "options": {
        "A": "Fiziksel",
        "B": "Oturum",
        "C": "Uygulama",
        "D": "Ağ"
      },
      "answer": "B",
      "explanation": "OSI ve TCP/IP Katman Modelleri konusu kapsamında doğru yanıt 'B) Oturum' seçeneğidir."
    },
    {
      "id": "net-111",
      "num": 111,
      "course": "ag",
      "topic": "OSI ve TCP/IP Katman Modelleri",
      "question": "Üst katmandan gelen veriyi segmentlere ayırıp uçtan uca iletimi düzenleyen OSI katmanı hangisidir?",
      "options": {
        "A": "Fiziksel",
        "B": "Sunum",
        "C": "Taşıma",
        "D": "Uygulama"
      },
      "answer": "C",
      "explanation": "OSI ve TCP/IP Katman Modelleri konusu kapsamında doğru yanıt 'C) Taşıma' seçeneğidir."
    },
    {
      "id": "net-112",
      "num": 112,
      "course": "ag",
      "topic": "OSI ve TCP/IP Katman Modelleri",
      "question": "Paketlerin hedef ağlara yönlendirilmesi hangi OSI katmanının görevidir?",
      "options": {
        "A": "Uygulama",
        "B": "Sunum",
        "C": "Oturum",
        "D": "Ağ"
      },
      "answer": "D",
      "explanation": "OSI ve TCP/IP Katman Modelleri konusu kapsamında doğru yanıt 'D) Ağ' seçeneğidir."
    },
    {
      "id": "net-113",
      "num": 113,
      "course": "ag",
      "topic": "OSI ve TCP/IP Katman Modelleri",
      "question": "OSI modelinde çerçeve oluşturma ve çerçeve hata denetimi hangi katmanda gerçekleşir?",
      "options": {
        "A": "Ağ",
        "B": "Taşıma",
        "C": "Veri bağlantı",
        "D": "Oturum"
      },
      "answer": "C",
      "explanation": "OSI ve TCP/IP Katman Modelleri konusu kapsamında doğru yanıt 'C) Veri bağlantı' seçeneğidir."
    },
    {
      "id": "net-114",
      "num": 114,
      "course": "ag",
      "topic": "OSI ve TCP/IP Katman Modelleri",
      "question": "Kabloların ve konektörlerin özellikleri OSI modelinde hangi katmanda tanımlanır?",
      "options": {
        "A": "Sunum",
        "B": "Fiziksel",
        "C": "Oturum",
        "D": "Taşıma"
      },
      "answer": "B",
      "explanation": "OSI ve TCP/IP Katman Modelleri konusu kapsamında doğru yanıt 'B) Fiziksel' seçeneğidir."
    },
    {
      "id": "net-115",
      "num": 115,
      "course": "ag",
      "topic": "OSI ve TCP/IP Katman Modelleri",
      "question": "OSI modelinde fiziksel katmanın veri birimi hangisidir?",
      "options": {
        "A": "Segment",
        "B": "Paket",
        "C": "Bit",
        "D": "Çerçeve"
      },
      "answer": "C",
      "explanation": "OSI ve TCP/IP Katman Modelleri konusu kapsamında doğru yanıt 'C) Bit' seçeneğidir."
    },
    {
      "id": "net-116",
      "num": 116,
      "course": "ag",
      "topic": "OSI ve TCP/IP Katman Modelleri",
      "question": "OSI modelinde ağ katmanının veri birimi hangisidir?",
      "options": {
        "A": "Paket",
        "B": "Çerçeve",
        "C": "Segment",
        "D": "Bit"
      },
      "answer": "A",
      "explanation": "OSI ve TCP/IP Katman Modelleri konusu kapsamında doğru yanıt 'A) Paket' seçeneğidir."
    },
    {
      "id": "net-117",
      "num": 117,
      "course": "ag",
      "topic": "OSI ve TCP/IP Katman Modelleri",
      "question": "OSI modelinde veri bağlantı katmanının veri birimi hangisidir?",
      "options": {
        "A": "Oturum",
        "B": "Bit",
        "C": "Segment",
        "D": "Çerçeve"
      },
      "answer": "D",
      "explanation": "OSI ve TCP/IP Katman Modelleri konusu kapsamında doğru yanıt 'D) Çerçeve' seçeneğidir."
    },
    {
      "id": "net-118",
      "num": 118,
      "course": "ag",
      "topic": "OSI ve TCP/IP Katman Modelleri",
      "question": "OSI modelinde 4. katmanın tipik veri birimi hangisidir?",
      "options": {
        "A": "Ethernet adresi",
        "B": "Çerçeve",
        "C": "Segment",
        "D": "Bit"
      },
      "answer": "C",
      "explanation": "OSI ve TCP/IP Katman Modelleri konusu kapsamında doğru yanıt 'C) Segment' seçeneğidir."
    },
    {
      "id": "net-119",
      "num": 119,
      "course": "ag",
      "topic": "OSI ve TCP/IP Katman Modelleri",
      "question": "OSI katmanlarından hangisi oturum katmanının hemen üstünde bulunur?",
      "options": {
        "A": "Taşıma",
        "B": "Sunum",
        "C": "Veri bağlantı",
        "D": "Ağ"
      },
      "answer": "B",
      "explanation": "OSI ve TCP/IP Katman Modelleri konusu kapsamında doğru yanıt 'B) Sunum' seçeneğidir."
    },
    {
      "id": "net-120",
      "num": 120,
      "course": "ag",
      "topic": "OSI ve TCP/IP Katman Modelleri",
      "question": "OSI modelinde 3. katman ile 1. katman arasında hangisi yer alır?",
      "options": {
        "A": "Taşıma",
        "B": "Veri bağlantı",
        "C": "Uygulama",
        "D": "Sunum"
      },
      "answer": "B",
      "explanation": "OSI ve TCP/IP Katman Modelleri konusu kapsamında doğru yanıt 'B) Veri bağlantı' seçeneğidir."
    },
    {
      "id": "net-121",
      "num": 121,
      "course": "ag",
      "topic": "OSI ve TCP/IP Katman Modelleri",
      "question": "Bir Ethernet anahtarı temel anahtarlama görevini OSI modelinin hangi katmanında gerçekleştirir?",
      "options": {
        "A": "Uygulama",
        "B": "Oturum",
        "C": "Sunum",
        "D": "Veri bağlantı"
      },
      "answer": "D",
      "explanation": "OSI ve TCP/IP Katman Modelleri konusu kapsamında doğru yanıt 'D) Veri bağlantı' seçeneğidir."
    },
    {
      "id": "net-122",
      "num": 122,
      "course": "ag",
      "topic": "OSI ve TCP/IP Katman Modelleri",
      "question": "Yönlendiricinin temel IP yönlendirme işlemi OSI modelinin hangi katmanındadır?",
      "options": {
        "A": "Fiziksel",
        "B": "Oturum",
        "C": "Sunum",
        "D": "Ağ"
      },
      "answer": "D",
      "explanation": "OSI ve TCP/IP Katman Modelleri konusu kapsamında doğru yanıt 'D) Ağ' seçeneğidir."
    },
    {
      "id": "net-123",
      "num": 123,
      "course": "ag",
      "topic": "OSI ve TCP/IP Katman Modelleri",
      "question": "TCP/IP modelinin sunularda kullanılan klasik yapısı kaç katmandan oluşur?",
      "options": {
        "A": "4",
        "B": "2",
        "C": "8",
        "D": "7"
      },
      "answer": "A",
      "explanation": "Klasik TCP/IP modeli 4 katmandan oluşur: Ağ Erişim, İnternet, Taşıma ve Uygulama."
    },
    {
      "id": "net-124",
      "num": 124,
      "course": "ag",
      "topic": "OSI ve TCP/IP Katman Modelleri",
      "question": "TCP/IP modelinin temel katman sıralaması üstten alta hangisidir?",
      "options": {
        "A": "Uygulama, internet, taşıma, ağ erişim",
        "B": "Taşıma, uygulama, ağ erişim, internet",
        "C": "Uygulama, taşıma, internet, ağ erişim",
        "D": "Ağ erişim, internet, taşıma, uygulama"
      },
      "answer": "C",
      "explanation": "OSI ve TCP/IP Katman Modelleri konusu kapsamında doğru yanıt 'C) Uygulama, taşıma, internet, ağ erişim' seçeneğidir."
    },
    {
      "id": "net-125",
      "num": 125,
      "course": "ag",
      "topic": "OSI ve TCP/IP Katman Modelleri",
      "question": "OSI'nin uygulama, sunum ve oturum katmanları TCP/IP modelinde hangi katmana karşılık gelir?",
      "options": {
        "A": "İnternet",
        "B": "Taşıma",
        "C": "Uygulama",
        "D": "Ağ erişim"
      },
      "answer": "C",
      "explanation": "OSI ve TCP/IP Katman Modelleri konusu kapsamında doğru yanıt 'C) Uygulama' seçeneğidir."
    },
    {
      "id": "net-126",
      "num": 126,
      "course": "ag",
      "topic": "OSI ve TCP/IP Katman Modelleri",
      "question": "TCP/IP internet katmanı OSI'nin hangi katmanına karşılık gelir?",
      "options": {
        "A": "Sunum",
        "B": "Fiziksel",
        "C": "Oturum",
        "D": "Ağ"
      },
      "answer": "D",
      "explanation": "OSI ve TCP/IP Katman Modelleri konusu kapsamında doğru yanıt 'D) Ağ' seçeneğidir."
    },
    {
      "id": "net-127",
      "num": 127,
      "course": "ag",
      "topic": "Protokoller ve Port Numaraları",
      "question": "Web sayfalarının aktarımında kullanılan temel uygulama protokolü hangisidir?",
      "options": {
        "A": "PPP",
        "B": "ICMP",
        "C": "ARP",
        "D": "HTTP"
      },
      "answer": "D",
      "explanation": "Protokoller ve Port Numaraları konusu kapsamında doğru yanıt 'D) HTTP' seçeneğidir."
    },
    {
      "id": "net-128",
      "num": 128,
      "course": "ag",
      "topic": "Protokoller ve Port Numaraları",
      "question": "FTP'nin temel kullanım alanı nedir?",
      "options": {
        "A": "Ağ sinyali yenileme",
        "B": "IP adresi kiralama",
        "C": "Dosya aktarımı",
        "D": "Ses sinyali modülasyonu"
      },
      "answer": "C",
      "explanation": "Protokoller ve Port Numaraları konusu kapsamında doğru yanıt 'C) Dosya aktarımı' seçeneğidir."
    },
    {
      "id": "net-129",
      "num": 129,
      "course": "ag",
      "topic": "Protokoller ve Port Numaraları",
      "question": "Elektronik posta gönderimi için kullanılan protokol hangisidir?",
      "options": {
        "A": "ICMP",
        "B": "SLIP",
        "C": "HTTP",
        "D": "SMTP"
      },
      "answer": "D",
      "explanation": "Protokoller ve Port Numaraları konusu kapsamında doğru yanıt 'D) SMTP' seçeneğidir."
    },
    {
      "id": "net-130",
      "num": 130,
      "course": "ag",
      "topic": "Protokoller ve Port Numaraları",
      "question": "Uzak bir sisteme metin tabanlı terminal bağlantısı sağlayan klasik protokol hangisidir?",
      "options": {
        "A": "SMTP",
        "B": "Telnet",
        "C": "TFTP",
        "D": "ICMP"
      },
      "answer": "B",
      "explanation": "Protokoller ve Port Numaraları konusu kapsamında doğru yanıt 'B) Telnet' seçeneğidir."
    },
    {
      "id": "net-131",
      "num": 131,
      "course": "ag",
      "topic": "Protokoller ve Port Numaraları",
      "question": "Ağ cihazlarını merkezi olarak izleme ve yönetme protokolü hangisidir?",
      "options": {
        "A": "SNMP",
        "B": "PPP",
        "C": "HTTP",
        "D": "FTP"
      },
      "answer": "A",
      "explanation": "Protokoller ve Port Numaraları konusu kapsamında doğru yanıt 'A) SNMP' seçeneğidir."
    },
    {
      "id": "net-132",
      "num": 132,
      "course": "ag",
      "topic": "Protokoller ve Port Numaraları",
      "question": "Basit dosya aktarımı için kullanılan ve genellikle UDP üzerinde çalışan protokol hangisidir?",
      "options": {
        "A": "TFTP",
        "B": "SMTP",
        "C": "HTTP",
        "D": "Telnet"
      },
      "answer": "A",
      "explanation": "Protokoller ve Port Numaraları konusu kapsamında doğru yanıt 'A) TFTP' seçeneğidir."
    },
    {
      "id": "net-133",
      "num": 133,
      "course": "ag",
      "topic": "Protokoller ve Port Numaraları",
      "question": "Bağlantı yönelimli ve güvenilir veri iletimi sağlayan taşıma protokolü hangisidir?",
      "options": {
        "A": "IP",
        "B": "ICMP",
        "C": "UDP",
        "D": "TCP"
      },
      "answer": "D",
      "explanation": "Protokoller ve Port Numaraları konusu kapsamında doğru yanıt 'D) TCP' seçeneğidir."
    },
    {
      "id": "net-134",
      "num": 134,
      "course": "ag",
      "topic": "Protokoller ve Port Numaraları",
      "question": "UDP'nin TCP'den temel farkı nedir?",
      "options": {
        "A": "Sıralı teslimatı garanti etmesi",
        "B": "Her teslimatı onaylaması",
        "C": "Bağlantı kurmadan datagram gönderebilmesi",
        "D": "Kayıp verileri zorunlu olarak yeniden göndermesi"
      },
      "answer": "C",
      "explanation": "Protokoller ve Port Numaraları konusu kapsamında doğru yanıt 'C) Bağlantı kurmadan datagram gönderebilmesi' seçeneğidir."
    },
    {
      "id": "net-135",
      "num": 135,
      "course": "ag",
      "topic": "Protokoller ve Port Numaraları",
      "question": "TCP'de sıra numaraları hangi amaçla kullanılır?",
      "options": {
        "A": "Alan adı kiralamak",
        "B": "Kablosuz ağ adını belirlemek",
        "C": "MAC adreslerini dönüştürmek",
        "D": "Verinin doğru sırada birleştirilmesini sağlamak"
      },
      "answer": "D",
      "explanation": "Protokoller ve Port Numaraları konusu kapsamında doğru yanıt 'D) Verinin doğru sırada birleştirilmesini sağlamak' seçeneğidir."
    },
    {
      "id": "net-136",
      "num": 136,
      "course": "ag",
      "topic": "Protokoller ve Port Numaraları",
      "question": "TCP'de kaybolan veri parçalarının alınmasını sağlamak üzere hangi mekanizma kullanılır?",
      "options": {
        "A": "Yeniden iletim",
        "B": "Analog modülasyon",
        "C": "IP maskeleme",
        "D": "Optik yayılım"
      },
      "answer": "A",
      "explanation": "Protokoller ve Port Numaraları konusu kapsamında doğru yanıt 'A) Yeniden iletim' seçeneğidir."
    },
    {
      "id": "net-137",
      "num": 137,
      "course": "ag",
      "topic": "Protokoller ve Port Numaraları",
      "question": "TCP ve UDP port numaraları kaç bit uzunluğundadır?",
      "options": {
        "A": "8",
        "B": "16",
        "C": "32",
        "D": "48"
      },
      "answer": "B",
      "explanation": "TCP ve UDP port numaraları 16 bittir (0 ile 65535 arası değer alır)."
    },
    {
      "id": "net-138",
      "num": 138,
      "course": "ag",
      "topic": "Protokoller ve Port Numaraları",
      "question": "HTTP'nin varsayılan TCP port numarası hangisidir?",
      "options": {
        "A": "21",
        "B": "80",
        "C": "25",
        "D": "23"
      },
      "answer": "B",
      "explanation": "Temel TCP portları: FTP=21, Telnet=23, SMTP=25, HTTP=80, HTTPS=443."
    },
    {
      "id": "net-139",
      "num": 139,
      "course": "ag",
      "topic": "Protokoller ve Port Numaraları",
      "question": "FTP'nin geleneksel kontrol bağlantısı için varsayılan TCP portu kaçtır?",
      "options": {
        "A": "23",
        "B": "25",
        "C": "21",
        "D": "80"
      },
      "answer": "C",
      "explanation": "Protokoller ve Port Numaraları konusu kapsamında doğru yanıt 'C) 21' seçeneğidir."
    },
    {
      "id": "net-140",
      "num": 140,
      "course": "ag",
      "topic": "Protokoller ve Port Numaraları",
      "question": "SMTP sunucuları arasındaki geleneksel e-posta aktarımında kullanılan varsayılan port hangisidir?",
      "options": {
        "A": "21",
        "B": "23",
        "C": "80",
        "D": "25"
      },
      "answer": "D",
      "explanation": "Protokoller ve Port Numaraları konusu kapsamında doğru yanıt 'D) 25' seçeneğidir."
    },
    {
      "id": "net-141",
      "num": 141,
      "course": "ag",
      "topic": "Protokoller ve Port Numaraları",
      "question": "Telnet protokolünün varsayılan TCP portu hangisidir?",
      "options": {
        "A": "80",
        "B": "21",
        "C": "23",
        "D": "25"
      },
      "answer": "C",
      "explanation": "Protokoller ve Port Numaraları konusu kapsamında doğru yanıt 'C) 23' seçeneğidir."
    },
    {
      "id": "net-142",
      "num": 142,
      "course": "ag",
      "topic": "Protokoller ve Port Numaraları",
      "question": "ICMP'nin temel görevi nedir?",
      "options": {
        "A": "Dosyaları yedeklemek",
        "B": "IP iletişiminde kontrol ve hata mesajları taşımak",
        "C": "Elektronik posta göndermek",
        "D": "Web sayfalarını sunmak"
      },
      "answer": "B",
      "explanation": "Protokoller ve Port Numaraları konusu kapsamında doğru yanıt 'B) IP iletişiminde kontrol ve hata mesajları taşımak' seçeneğidir."
    },
    {
      "id": "net-143",
      "num": 143,
      "course": "ag",
      "topic": "Protokoller ve Port Numaraları",
      "question": "PPP protokolünün SLIP'e göre sunduğu ek işlevlerden biri nedir?",
      "options": {
        "A": "Bağlantıda kimlik doğrulama desteği",
        "B": "Sadece tek bir porttan web sayfası iletme",
        "C": "DNS sunucusunu devreden çıkarma",
        "D": "MAC adresini 128 bite yükseltme"
      },
      "answer": "A",
      "explanation": "Protokoller ve Port Numaraları konusu kapsamında doğru yanıt 'A) Bağlantıda kimlik doğrulama desteği' seçeneğidir."
    },
    {
      "id": "net-144",
      "num": 144,
      "course": "ag",
      "topic": "Bulut Bilişim ve Sanallaştırma",
      "question": "Bulut bilişimin temel tanımı hangisidir?",
      "options": {
        "A": "Verilerin yalnızca harici diskte saklanması",
        "B": "Tüm yazılımların çevrimdışı olarak tek bilgisayarda çalıştırılması",
        "C": "Bilişim kaynaklarının ağ üzerinden hizmet olarak sunulması",
        "D": "Yerel ağ kablolarının kablosuz sinyale dönüştürülmesi"
      },
      "answer": "C",
      "explanation": "Bulut Bilişim ve Sanallaştırma konusu kapsamında doğru yanıt 'C) Bilişim kaynaklarının ağ üzerinden hizmet olarak sunulması' seçeneğidir."
    },
    {
      "id": "net-145",
      "num": 145,
      "course": "ag",
      "topic": "Bulut Bilişim ve Sanallaştırma",
      "question": "Tarayıcı üzerinden doğrudan hazır bir e-posta uygulamasını kullanmak hangi hizmet modelidir?",
      "options": {
        "A": "DaaS",
        "B": "SaaS",
        "C": "PaaS",
        "D": "IaaS"
      },
      "answer": "B",
      "explanation": "Bulut Bilişim ve Sanallaştırma konusu kapsamında doğru yanıt 'B) SaaS' seçeneğidir."
    },
    {
      "id": "net-146",
      "num": 146,
      "course": "ag",
      "topic": "Bulut Bilişim ve Sanallaştırma",
      "question": "Geliştiricinin kendi uygulamasını yönetilen bir çalışma ortamına yüklediği bulut modeli hangisidir?",
      "options": {
        "A": "SaaS",
        "B": "PaaS",
        "C": "IaaS",
        "D": "PAN"
      },
      "answer": "B",
      "explanation": "Bulut Bilişim ve Sanallaştırma konusu kapsamında doğru yanıt 'B) PaaS' seçeneğidir."
    },
    {
      "id": "net-147",
      "num": 147,
      "course": "ag",
      "topic": "Bulut Bilişim ve Sanallaştırma",
      "question": "Sanal işlemci, bellek, depolama ve ağ kaynaklarının kiralandığı bulut hizmeti hangisidir?",
      "options": {
        "A": "SaaS",
        "B": "WLAN",
        "C": "IaaS",
        "D": "PaaS"
      },
      "answer": "C",
      "explanation": "Bulut Bilişim ve Sanallaştırma konusu kapsamında doğru yanıt 'C) IaaS' seçeneğidir."
    },
    {
      "id": "net-148",
      "num": 148,
      "course": "ag",
      "topic": "Bulut Bilişim ve Sanallaştırma",
      "question": "Sanal makinelerin oluşturulmasını ve yönetilmesini sağlayan yazılım katmanına ne ad verilir?",
      "options": {
        "A": "Hipervizör",
        "B": "Paket anahtarı",
        "C": "DNS çözümleyici",
        "D": "Spam filtresi"
      },
      "answer": "A",
      "explanation": "Bulut Bilişim ve Sanallaştırma konusu kapsamında doğru yanıt 'A) Hipervizör' seçeneğidir."
    },
    {
      "id": "net-149",
      "num": 149,
      "course": "ag",
      "topic": "Bulut Bilişim ve Sanallaştırma",
      "question": "SaaS modelinde kullanıcı temel olarak hangi kaynağı tüketir?",
      "options": {
        "A": "Hazır uygulama yazılımını",
        "B": "Sunucu işletim sisteminin çekirdeğini",
        "C": "Hipervizörün kaynak kodunu",
        "D": "Fiziksel veri merkezi donanımını"
      },
      "answer": "A",
      "explanation": "Bulut Bilişim ve Sanallaştırma konusu kapsamında doğru yanıt 'A) Hazır uygulama yazılımını' seçeneğidir."
    },
    {
      "id": "net-150",
      "num": 150,
      "course": "ag",
      "topic": "Bulut Bilişim ve Sanallaştırma",
      "question": "Kamuya veya geniş bir müşteri kitlesine hizmet sunan bulut kurulum modeli hangisidir?",
      "options": {
        "A": "Genel bulut",
        "B": "Özel bulut",
        "C": "Topluluk bulutu",
        "D": "Karma bulut"
      },
      "answer": "A",
      "explanation": "Bulut Bilişim ve Sanallaştırma konusu kapsamında doğru yanıt 'A) Genel bulut' seçeneğidir."
    },
    {
      "id": "net-151",
      "num": 151,
      "course": "ag",
      "topic": "Bulut Bilişim ve Sanallaştırma",
      "question": "Tek bir kuruluşun kullanımına ayrılmış bulut altyapısı hangi modeldir?",
      "options": {
        "A": "Topluluk bulutu",
        "B": "Karma bulut",
        "C": "Özel bulut",
        "D": "Genel bulut"
      },
      "answer": "C",
      "explanation": "Bulut Bilişim ve Sanallaştırma konusu kapsamında doğru yanıt 'C) Özel bulut' seçeneğidir."
    },
    {
      "id": "net-152",
      "num": 152,
      "course": "ag",
      "topic": "Bulut Bilişim ve Sanallaştırma",
      "question": "Ortak güvenlik gereksinimleri olan birden çok kurumun paylaştığı bulut türü nedir?",
      "options": {
        "A": "Kişisel alan ağı",
        "B": "Özel bulut",
        "C": "Genel bulut",
        "D": "Topluluk bulutu"
      },
      "answer": "D",
      "explanation": "Bulut Bilişim ve Sanallaştırma konusu kapsamında doğru yanıt 'D) Topluluk bulutu' seçeneğidir."
    },
    {
      "id": "net-153",
      "num": 153,
      "course": "ag",
      "topic": "Bulut Bilişim ve Sanallaştırma",
      "question": "Bir kurumun özel bulutunu genel bulut kaynaklarıyla birlikte kullanması hangi modeldir?",
      "options": {
        "A": "Karma bulut",
        "B": "Yalnız özel bulut",
        "C": "Topluluk bulutu",
        "D": "Yalnız genel bulut"
      },
      "answer": "A",
      "explanation": "Bulut Bilişim ve Sanallaştırma konusu kapsamında doğru yanıt 'A) Karma bulut' seçeneğidir."
    },
    {
      "id": "net-154",
      "num": 154,
      "course": "ag",
      "topic": "Bulut Bilişim ve Sanallaştırma",
      "question": "Bulut kaynaklarının talebe göre artırılıp azaltılması hangi özelliği ifade eder?",
      "options": {
        "A": "Frekans modülasyonu",
        "B": "Kalıcı IP adresleme",
        "C": "Topoloji sonlandırma",
        "D": "Ölçeklenebilirlik"
      },
      "answer": "D",
      "explanation": "Bulut Bilişim ve Sanallaştırma konusu kapsamında doğru yanıt 'D) Ölçeklenebilirlik' seçeneğidir."
    },
    {
      "id": "net-155",
      "num": 155,
      "course": "ag",
      "topic": "Bulut Bilişim ve Sanallaştırma",
      "question": "Bulut tabanlı dokümanların aynı anda birden çok kişi tarafından düzenlenmesi hangi avantajdır?",
      "options": {
        "A": "Tüm güvenlik risklerini önleme",
        "B": "Fiziksel kablo gecikmesini sıfırlama",
        "C": "İnternet bağımlılığını ortadan kaldırma",
        "D": "İş birliğini kolaylaştırma"
      },
      "answer": "D",
      "explanation": "Bulut Bilişim ve Sanallaştırma konusu kapsamında doğru yanıt 'D) İş birliğini kolaylaştırma' seçeneğidir."
    },
    {
      "id": "net-156",
      "num": 156,
      "course": "ag",
      "topic": "Bulut Bilişim ve Sanallaştırma",
      "question": "Çevrimiçi bulut uygulamasına internet kesildiğinde erişilememesi hangi dezavantaja örnektir?",
      "options": {
        "A": "Uzaktan iş birliği",
        "B": "Fiziksel donanım kapasitesinin artması",
        "C": "Otomatik güncelleme",
        "D": "Bağlantıya bağımlılık"
      },
      "answer": "D",
      "explanation": "Bulut Bilişim ve Sanallaştırma konusu kapsamında doğru yanıt 'D) Bağlantıya bağımlılık' seçeneğidir."
    },
    {
      "id": "net-157",
      "num": 157,
      "course": "ag",
      "topic": "Bulut Bilişim ve Sanallaştırma",
      "question": "Bulut hizmet sağlayıcısının sunucuları aşırı yoğunsa kullanıcı ne yaşayabilir?",
      "options": {
        "A": "Uygulamanın yavaşlaması",
        "B": "MAC adresinin değişmesi",
        "C": "Alt ağ maskesinin uzaması",
        "D": "Yerel kablonun kopması"
      },
      "answer": "A",
      "explanation": "Bulut Bilişim ve Sanallaştırma konusu kapsamında doğru yanıt 'A) Uygulamanın yavaşlaması' seçeneğidir."
    },
    {
      "id": "net-158",
      "num": 158,
      "course": "ag",
      "topic": "Bulut Bilişim ve Sanallaştırma",
      "question": "Bulut hizmetinde kullanım kadar ödeme modeli neyi ifade eder?",
      "options": {
        "A": "Yalnızca fiziksel kablo başına ücretlendirme",
        "B": "Tüketilen kaynak miktarına göre ücretlendirme",
        "C": "Hiçbir hizmetin ölçülmemesi",
        "D": "Her kullanıcıya sınırsız ücretsiz donanım"
      },
      "answer": "B",
      "explanation": "Bulut Bilişim ve Sanallaştırma konusu kapsamında doğru yanıt 'B) Tüketilen kaynak miktarına göre ücretlendirme' seçeneğidir."
    },
    {
      "id": "net-159",
      "num": 159,
      "course": "ag",
      "topic": "Bulut Bilişim ve Sanallaştırma",
      "question": "Bulut depolama hizmetinin sunduğu avantajlardan biri nedir?",
      "options": {
        "A": "Dosyalara farklı cihazlardan erişebilme",
        "B": "Yedeklemeye hiçbir koşulda ihtiyaç duyulmaması",
        "C": "Ağ güvenliği risklerinin tamamının yok olması",
        "D": "Her zaman çevrimdışı erişim garantisi"
      },
      "answer": "A",
      "explanation": "Bulut Bilişim ve Sanallaştırma konusu kapsamında doğru yanıt 'A) Dosyalara farklı cihazlardan erişebilme' seçeneğidir."
    },
    {
      "id": "net-160",
      "num": 160,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "IPv4 adresi toplam kaç bitten oluşur?",
      "options": {
        "A": "32",
        "B": "128",
        "C": "48",
        "D": "16"
      },
      "answer": "A",
      "explanation": "IPv4 adresleri 32 bittir (4 oktet × 8 bit). Her oktet 0–255 arası değer alır."
    },
    {
      "id": "net-161",
      "num": 161,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "IPv4 adresinin noktayla ayrılan her bir okteti hangi aralıkta değer alabilir?",
      "options": {
        "A": "0-65535",
        "B": "1-256",
        "C": "0-127",
        "D": "0-255"
      },
      "answer": "D",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'D) 0-255' seçeneğidir."
    },
    {
      "id": "net-162",
      "num": 162,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "IP adresinin prefix (ön ek) bölümü neyi tanımlar?",
      "options": {
        "A": "DNS alan adını",
        "B": "Cihazın MAC adresini",
        "C": "Taşıma portunu",
        "D": "Ağ bölümünü"
      },
      "answer": "D",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'D) Ağ bölümünü' seçeneğidir."
    },
    {
      "id": "net-163",
      "num": 163,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "IP adresinin suffix (son ek) bölümü hangi bilgiyi temsil eder?",
      "options": {
        "A": "Kablonun seri numarasını",
        "B": "İnternet servis sağlayıcısının adını",
        "C": "Ağ maskesinin tamamını",
        "D": "Ağ içindeki host bölümünü"
      },
      "answer": "D",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'D) Ağ içindeki host bölümünü' seçeneğidir."
    },
    {
      "id": "net-164",
      "num": 164,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "IPv4 başlığındaki TTL alanı hangi amaçla kullanılır?",
      "options": {
        "A": "Paketin şifreleme anahtarını saklamak",
        "B": "Paketin ağda sınırsız dolaşmasını engellemek",
        "C": "Hedef MAC adresini belirlemek",
        "D": "Uygulama portunu seçmek"
      },
      "answer": "B",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'B) Paketin ağda sınırsız dolaşmasını engellemek' seçeneğidir."
    },
    {
      "id": "net-165",
      "num": 165,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "IPv4 başlığındaki kimlik (Identification) alanı hangi işlemde kullanılır?",
      "options": {
        "A": "Bir web sitesinin adını çözümlemede",
        "B": "Ağ kartının fiziksel adresini atamada",
        "C": "Kullanıcının parolasını doğrulamada",
        "D": "Aynı IP datagramına ait parçaları ilişkilendirmede"
      },
      "answer": "D",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'D) Aynı IP datagramına ait parçaları ilişkilendirmede' seçeneğidir."
    },
    {
      "id": "net-166",
      "num": 166,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "IPv4 başlık kontrol toplamı hangi bölümün hata denetimini sağlar?",
      "options": {
        "A": "Ethernet kablosu",
        "B": "Tüm uygulama verisi",
        "C": "IPv4 başlığı",
        "D": "TCP bağlantısının tamamı"
      },
      "answer": "C",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'C) IPv4 başlığı' seçeneğidir."
    },
    {
      "id": "net-167",
      "num": 167,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "Geleneksel sınıflı IPv4 adreslemede 18.26.0.1 adresi hangi sınıftadır?",
      "options": {
        "A": "C",
        "B": "B",
        "C": "A",
        "D": "D"
      },
      "answer": "C",
      "explanation": "A sınıfı: 1–126 (maske 255.0.0.0), B sınıfı: 128–191 (255.255.0.0), C sınıfı: 192–223 (255.255.255.0), D sınıfı: 224–239 (Multicast)."
    },
    {
      "id": "net-168",
      "num": 168,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "Geleneksel sınıflı IPv4 adreslemede 181.26.0.1 adresinin varsayılan maskesi hangisidir?",
      "options": {
        "A": "255.255.0.0",
        "B": "255.0.0.0",
        "C": "255.255.255.252",
        "D": "255.255.255.0"
      },
      "answer": "A",
      "explanation": "181 ilk okteti 128–191 aralığında olduğu için B sınıfıdır; varsayılan alt ağ maskesi 255.255.0.0 (/16) olur."
    },
    {
      "id": "net-169",
      "num": 169,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "Geleneksel sınıflı IPv4 adreslemede 194.26.5.1 adresi hangi sınıftadır?",
      "options": {
        "A": "C",
        "B": "B",
        "C": "D",
        "D": "A"
      },
      "answer": "A",
      "explanation": "194 ilk okteti 192–223 aralığında olduğu için C sınıfıdır; varsayılan maskesi 255.255.255.0 (/24) olur."
    },
    {
      "id": "net-170",
      "num": 170,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "224.0.0.1 adresinin dahil olduğu geleneksel D sınıfı hangi amaçla ayrılmıştır?",
      "options": {
        "A": "Bireysel yerel çevrim",
        "B": "Klasik A sınıfı host adresleme",
        "C": "Özel DNS adlandırma",
        "D": "Çok noktaya yayın (multicast)"
      },
      "answer": "D",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'D) Çok noktaya yayın (multicast)' seçeneğidir."
    },
    {
      "id": "net-171",
      "num": 171,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "IPv4 yerel çevrim (loopback) adresi olarak hangisi kullanılabilir?",
      "options": {
        "A": "192.168.1.255",
        "B": "255.255.255.255",
        "C": "10.0.0.0",
        "D": "127.0.0.1"
      },
      "answer": "D",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'D) 127.0.0.1' seçeneğidir."
    },
    {
      "id": "net-172",
      "num": 172,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "Aşağıdakilerden hangisi özel (private) IPv4 adres aralığındadır?",
      "options": {
        "A": "8.8.8.8",
        "B": "203.0.113.5",
        "C": "1.1.1.1",
        "D": "192.168.10.20"
      },
      "answer": "D",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'D) 192.168.10.20' seçeneğidir."
    },
    {
      "id": "net-173",
      "num": 173,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "Aşağıdakilerden hangisi RFC 1918 özel IPv4 bloklarından birine dahildir?",
      "options": {
        "A": "172.20.15.4",
        "B": "192.169.15.4",
        "C": "172.32.15.4",
        "D": "11.20.15.4"
      },
      "answer": "A",
      "explanation": "RFC 1918 özel IPv4 blokları: 10.0.0.0/8, 172.16.0.0–172.31.255.255 (/12) ve 192.168.0.0/16. 172.20.15.4 bu aralıktadır."
    },
    {
      "id": "net-174",
      "num": 174,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "Alt ağ maskesinin temel işlevi nedir?",
      "options": {
        "A": "MAC adresini gizlemek",
        "B": "IP adresinin ağ ve host bitlerini ayırmak",
        "C": "Alan adını IP'ye dönüştürmek",
        "D": "UDP paketini şifrelemek"
      },
      "answer": "B",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'B) IP adresinin ağ ve host bitlerini ayırmak' seçeneğidir."
    },
    {
      "id": "net-175",
      "num": 175,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "255.255.255.0 alt ağ maskesinin CIDR gösterimi hangisidir?",
      "options": {
        "A": "/16",
        "B": "/24",
        "C": "/8",
        "D": "/32"
      },
      "answer": "B",
      "explanation": "255.255.255.0 maskesinde 3×8 = 24 adet 1 biti vardır, bu yüzden CIDR gösterimi /24'tür."
    },
    {
      "id": "net-176",
      "num": 176,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "255.255.248.0 alt ağ maskesinde kaç host biti bulunur?",
      "options": {
        "A": "8",
        "B": "13",
        "C": "11",
        "D": "21"
      },
      "answer": "C",
      "explanation": "255.255.248.0 = /21 (8+8+5 = 21 ağ biti). Toplam 32 bitten kalan host biti: 32 - 21 = 11 bittir."
    },
    {
      "id": "net-177",
      "num": 177,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "10.20.237.15 IP adresi ve 255.255.248.0 maskesi için ağ adresi hangisidir?",
      "options": {
        "A": "10.20.232.0",
        "B": "10.20.240.0",
        "C": "10.20.237.0",
        "D": "10.20.248.0"
      },
      "answer": "A",
      "explanation": "255.255.248.0 (/21) üçüncü oktette 8'lik bloklar oluşturur (256-248=8). 237'den küçük 8'in katı 232 olduğu için ağ adresi 10.20.232.0'dır."
    },
    {
      "id": "net-178",
      "num": 178,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "10.20.237.15/21 adresinin bulunduğu alt ağın broadcast adresi hangisidir?",
      "options": {
        "A": "10.20.248.255",
        "B": "10.20.239.255",
        "C": "10.20.232.255",
        "D": "10.20.237.255"
      },
      "answer": "B",
      "explanation": "10.20.232.0/21 ağının bir sonraki bloğu 10.20.240.0'dır. Bir önceki son adres olan 10.20.239.255 broadcast adresidir."
    },
    {
      "id": "net-179",
      "num": 179,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "192.168.1.43/24 adresinin ağ adresi hangisidir?",
      "options": {
        "A": "192.168.1.255",
        "B": "192.168.1.0",
        "C": "192.168.1.43",
        "D": "192.168.0.0"
      },
      "answer": "B",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'B) 192.168.1.0' seçeneğidir."
    },
    {
      "id": "net-180",
      "num": 180,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "192.168.1.43/24 adresinin broadcast adresi hangisidir?",
      "options": {
        "A": "192.168.1.255",
        "B": "192.168.0.255",
        "C": "192.168.1.254",
        "D": "192.168.1.0"
      },
      "answer": "A",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'A) 192.168.1.255' seçeneğidir."
    },
    {
      "id": "net-181",
      "num": 181,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "Standart bir /24 IPv4 alt ağında toplam kaç farklı adres bulunur?",
      "options": {
        "A": "512",
        "B": "254",
        "C": "128",
        "D": "256"
      },
      "answer": "D",
      "explanation": "/24 ağında 32-24 = 8 host biti vardır. Toplam adres sayısı 2^8 = 256'dır (kullanılabilir host: 256-2 = 254)."
    },
    {
      "id": "net-182",
      "num": 182,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "Ağ ve yayın adresleri çıkarıldığında standart bir /26 IPv4 alt ağında kaç kullanılabilir host adresi kalır?",
      "options": {
        "A": "64",
        "B": "30",
        "C": "62",
        "D": "126"
      },
      "answer": "C",
      "explanation": "/26 ağında 32-26 = 6 host biti vardır. Kullanılabilir host sayısı: 2^6 - 2 = 64 - 2 = 62."
    },
    {
      "id": "net-183",
      "num": 183,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "192.168.5.130/26 adresinin ağ adresi hangisidir?",
      "options": {
        "A": "192.168.5.64",
        "B": "192.168.5.0",
        "C": "192.168.5.192",
        "D": "192.168.5.128"
      },
      "answer": "D",
      "explanation": "/26 maskesi (255.255.255.192) son oktette 64'lük bloklar (0, 64, 128, 192) oluşturur. 130 değeri 128–191 bloğundadır; ağ adresi 192.168.5.128'dir."
    },
    {
      "id": "net-184",
      "num": 184,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "IPv6 protokolünde IP adresinin uzunluğu kaç bittir?",
      "options": {
        "A": "32",
        "B": "128",
        "C": "256",
        "D": "64"
      },
      "answer": "B",
      "explanation": "IPv6 adresleri 128 bittir ve iki nokta (:) ile ayrılan 8 adet 16-bitlik onaltılık (hexadecimal) gruptan oluşur."
    },
    {
      "id": "net-185",
      "num": 185,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "IPv6 adresi standart tam gösterimde kaç adet 16 bitlik gruptan oluşur?",
      "options": {
        "A": "8",
        "B": "16",
        "C": "6",
        "D": "4"
      },
      "answer": "A",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'A) 8' seçeneğidir."
    },
    {
      "id": "net-186",
      "num": 186,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "IPv6 adresleri tam gösterimde hangi sayı tabanında yazılır?",
      "options": {
        "A": "Onaltılık",
        "B": "Onluk",
        "C": "Sekizlik",
        "D": "Yalnız ikilik"
      },
      "answer": "A",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'A) Onaltılık' seçeneğidir."
    },
    {
      "id": "net-187",
      "num": 187,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "IPv6 adresinde ardışık sıfır gruplarının kısaltılması için kullanılan işaret hangisidir?",
      "options": {
        "A": "..",
        "B": "::",
        "C": "--",
        "D": "//"
      },
      "answer": "B",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'B) ::' seçeneğidir."
    },
    {
      "id": "net-188",
      "num": 188,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "Aşağıdaki IPv6 adreslerinden hangisi geçerli biçimde yazılmıştır?",
      "options": {
        "A": "2001:db8:12345::1",
        "B": "2001::db8::1",
        "C": "2001:gggg::1",
        "D": "2001:db8::1"
      },
      "answer": "D",
      "explanation": "IPv6'da '::' kısaltması bir adreste yalnızca BİR kez kullanılabilir ve her grup en fazla 4 hex karakter (0-9, a-f) içerir."
    },
    {
      "id": "net-189",
      "num": 189,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "IPv6 yerel çevrim adresi hangisidir?",
      "options": {
        "A": "127.0.0.1",
        "B": "2001:db8::1",
        "C": "::1",
        "D": "::"
      },
      "answer": "C",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'C) ::1' seçeneğidir."
    },
    {
      "id": "net-190",
      "num": 190,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "IPv6 başlığındaki Traffic Class alanı hangi amaçla kullanılır?",
      "options": {
        "A": "DNS sunucusunu tanımlama",
        "B": "MAC adresini kiralama",
        "C": "Trafiğin sınıflandırılması ve hizmet kalitesi işlemleri",
        "D": "Kablonun tipini belirleme"
      },
      "answer": "C",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'C) Trafiğin sınıflandırılması ve hizmet kalitesi işlemleri' seçeneğidir."
    },
    {
      "id": "net-191",
      "num": 191,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "DNS'nin temel görevi nedir?",
      "options": {
        "A": "Alan adlarını IP adreslerine çözümlemek",
        "B": "Otomatik olarak Ethernet kablosu test etmek",
        "C": "IP paketlerini fiziksel sinyale çevirmek",
        "D": "Trafiğin tamamını şifrelemek"
      },
      "answer": "A",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'A) Alan adlarını IP adreslerine çözümlemek' seçeneğidir."
    },
    {
      "id": "net-192",
      "num": 192,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "DNS yaygınlaşmadan önce bilgisayar adları ve IP eşleştirmeleri için kullanılan dosya hangisidir?",
      "options": {
        "A": "HOSTS",
        "B": "BOOT.INI",
        "C": "INDEX.HTML",
        "D": "CONFIG.SYS"
      },
      "answer": "A",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'A) HOSTS' seçeneğidir."
    },
    {
      "id": "net-193",
      "num": 193,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "Bir sunucunun IP adresinin elle belirlenmesi ve sabit tutulması hangi adresleme yöntemidir?",
      "options": {
        "A": "Dinamik adresleme",
        "B": "Multicast",
        "C": "Broadcast",
        "D": "Statik adresleme"
      },
      "answer": "D",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'D) Statik adresleme' seçeneğidir."
    },
    {
      "id": "net-194",
      "num": 194,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "DHCP protokolünün temel görevi nedir?",
      "options": {
        "A": "Web sayfalarını iletmek",
        "B": "E-posta göndermek",
        "C": "Sinyal girişimini azaltmak",
        "D": "İstemcilere IP yapılandırmasını otomatik sağlamak"
      },
      "answer": "D",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'D) İstemcilere IP yapılandırmasını otomatik sağlamak' seçeneğidir."
    },
    {
      "id": "net-195",
      "num": 195,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "DHCP, IP adresine ek olarak istemciye hangi bilgiyi sağlayabilir?",
      "options": {
        "A": "Ağ kartının fabrika MAC adresi",
        "B": "Varsayılan ağ geçidi ve DNS sunucusu",
        "C": "İşlemcinin saat frekansı",
        "D": "Kablonun fiziksel uzunluğu"
      },
      "answer": "B",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'B) Varsayılan ağ geçidi ve DNS sunucusu' seçeneğidir."
    },
    {
      "id": "net-196",
      "num": 196,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "DHCPv4 adres kiralama sürecinde istemcinin ilk mesajı hangisidir?",
      "options": {
        "A": "DHCP Request",
        "B": "DHCP ACK",
        "C": "DHCP Offer",
        "D": "DHCP Discover"
      },
      "answer": "D",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'D) DHCP Discover' seçeneğidir."
    },
    {
      "id": "net-197",
      "num": 197,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "DHCP sunucusunun bir istemciye kullanılabilir IP adresi teklif ettiği mesaj hangisidir?",
      "options": {
        "A": "DHCP Offer",
        "B": "DHCP Discover",
        "C": "DHCP Release",
        "D": "DHCP Request"
      },
      "answer": "A",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'A) DHCP Offer' seçeneğidir."
    },
    {
      "id": "net-198",
      "num": 198,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "DHCPv4 adres kiralama sürecinin normal mesaj sırası hangisidir?",
      "options": {
        "A": "Offer, Discover, ACK, Request",
        "B": "Request, ACK, Discover, Offer",
        "C": "Discover, Offer, Request, ACK",
        "D": "ACK, Offer, Discover, Request"
      },
      "answer": "C",
      "explanation": "DHCPv4 kiralama süreci DORA kısaltmasıyla hatırlanır: Discover → Offer → Request → ACK."
    },
    {
      "id": "net-199",
      "num": 199,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "Windows'ta ağ arabirimlerinin ayrıntılı IP yapılandırmasını görüntüleyen komut hangisidir?",
      "options": {
        "A": "ipconfig /flushdns",
        "B": "ipconfig /renew",
        "C": "ipconfig /release",
        "D": "ipconfig /all"
      },
      "answer": "D",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'D) ipconfig /all' seçeneğidir."
    },
    {
      "id": "net-200",
      "num": 200,
      "course": "ag",
      "topic": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP",
      "question": "Windows'ta DHCP'den IPv4 adres kiralamasını yenilemeyi sağlayan komut hangisidir?",
      "options": {
        "A": "ipconfig /release",
        "B": "ipconfig /renew",
        "C": "ipconfig /all",
        "D": "ipconfig /?"
      },
      "answer": "B",
      "explanation": "IPv4, Alt Ağ (Subnet), IPv6, DNS ve DHCP konusu kapsamında doğru yanıt 'B) ipconfig /renew' seçeneğidir."
    },
    {
      "id": "dev-1",
      "num": 1,
      "course": "devre",
      "topic": "Hafta 9 · Paralel Devreler",
      "question": "Paralel bağlı bir elektrik devresinde bulunan dirençlerin uçları arasındaki gerilim için aşağıdakilerden hangisi doğrudur?",
      "options": {
        "A": "Her dirençte farklıdır",
        "B": "Direnç değerleriyle doğru orantılıdır",
        "C": "Bütün dirençlerde aynıdır",
        "D": "Devrenin toplam akımına eşittir"
      },
      "answer": "C",
      "explanation": "Paralel bağlı tüm dirençlerin uçları aynı iki düğüm noktasına bağlı olduğu için uçları arasındaki gerilim birbirine ve kaynak gerilimine eşittir (V = V1 = V2 = ...)."
    },
    {
      "id": "dev-2",
      "num": 2,
      "course": "devre",
      "topic": "Hafta 9 · Paralel Devreler",
      "question": "Paralel bağlı dirençlerden oluşan bir devrede aşağıdaki ifadelerden hangisi doğrudur?",
      "options": {
        "A": "Devrenin her kolundan daima aynı akım geçer",
        "B": "Bütün dirençlerin uçlarındaki gerilim eşittir",
        "C": "Eşdeğer direnç, en büyük dirençten büyüktür",
        "D": "Direnç sayısı arttıkça eşdeğer direnç artar"
      },
      "answer": "B",
      "explanation": "Paralel devrede gerilim her kolda eşittir. Eşdeğer direnç en küçük dirençten bile küçüktür ve paralel kol eklendikçe eşdeğer direnç azalır."
    },
    {
      "id": "dev-3",
      "num": 3,
      "course": "devre",
      "topic": "Hafta 9 · Paralel Devreler",
      "question": "20 Ω ve 30 Ω değerindeki iki direnç paralel bağlanmıştır. Devrenin eşdeğer direnci kaç Ω olur?",
      "options": {
        "A": "10 Ω",
        "B": "12 Ω",
        "C": "15 Ω",
        "D": "25 Ω"
      },
      "answer": "B",
      "explanation": "İki paralel direnç için çarpımları / toplamları formülü: R_eş = (20 × 30) / (20 + 30) = 600 / 50 = 12 Ω."
    },
    {
      "id": "dev-4",
      "num": 4,
      "course": "devre",
      "topic": "Hafta 9 · Paralel Devreler",
      "question": "15 Ω ve 10 Ω değerindeki iki direnç paralel bağlanmıştır. Devrenin eşdeğer direnci kaç Ω olur?",
      "options": {
        "A": "4 Ω",
        "B": "5 Ω",
        "C": "6 Ω",
        "D": "10 Ω"
      },
      "answer": "C",
      "explanation": "R_eş = (15 × 10) / (15 + 10) = 150 / 25 = 6 Ω."
    },
    {
      "id": "dev-5",
      "num": 5,
      "course": "devre",
      "topic": "Hafta 9 · Paralel Devreler",
      "question": "12 V gerilim kaynağına paralel bağlanan 4 Ω değerindeki bir dirençten geçen kol akımı kaç amperdir?",
      "options": {
        "A": "1 A",
        "B": "2 A",
        "C": "3 A",
        "D": "4 A"
      },
      "answer": "C",
      "explanation": "Paralel koldaki gerilim kaynak gerilimine eşittir (12 V). Ohm Kanunu: I = V / R = 12 / 4 = 3 A."
    },
    {
      "id": "dev-6",
      "num": 6,
      "course": "devre",
      "topic": "Hafta 9 · Paralel Devreler",
      "question": "18 V gerilim kaynağına paralel bağlanan 6 Ω değerindeki bir dirençten geçen akım kaç amperdir?",
      "options": {
        "A": "2 A",
        "B": "3 A",
        "C": "4 A",
        "D": "6 A"
      },
      "answer": "B",
      "explanation": "Ohm Kanunu ile I = V / R = 18 V / 6 Ω = 3 A bulunur."
    },
    {
      "id": "dev-7",
      "num": 7,
      "course": "devre",
      "topic": "Hafta 9 · Paralel Devreler",
      "question": "Bir paralel devrede üç dirençten geçen akımlar sırasıyla 2 A, 3 A ve 5 A olduğuna göre devrenin toplam akımı kaç amperdir?",
      "options": {
        "A": "5 A",
        "B": "8 A",
        "C": "10 A",
        "D": "15 A"
      },
      "answer": "C",
      "explanation": "Paralel devrede ana kol (toplam) akımı kol akımlarının toplamına eşittir: I_T = 2 + 3 + 5 = 10 A."
    },
    {
      "id": "dev-8",
      "num": 8,
      "course": "devre",
      "topic": "Hafta 9 · Paralel Devreler",
      "question": "24 V gerilim kaynağına 6 Ω, 8 Ω ve 12 Ω değerinde üç direnç paralel bağlanmıştır. Devrenin toplam akımı kaç amperdir?",
      "options": {
        "A": "5 A",
        "B": "7 A",
        "C": "9 A",
        "D": "15 A"
      },
      "answer": "C",
      "explanation": "Kol akımları: I1 = 24/6 = 4 A, I2 = 24/8 = 3 A, I3 = 24/12 = 2 A. Toplam akım: I_T = 4 + 3 + 2 = 9 A."
    },
    {
      "id": "dev-9",
      "num": 9,
      "course": "devre",
      "topic": "Hafta 9 · Paralel Devreler",
      "question": "Paralel bağlı dört dirençten geçen akımlar sırasıyla 1,5 A, 2 A, 2,5 A ve 3 A olduğuna göre devrenin toplam akımı kaç amperdir?",
      "options": {
        "A": "7 A",
        "B": "8 A",
        "C": "9 A",
        "D": "10 A"
      },
      "answer": "C",
      "explanation": "Toplam akım: I_T = 1,5 + 2 + 2,5 + 3 = 9 A."
    },
    {
      "id": "dev-10",
      "num": 10,
      "course": "devre",
      "topic": "Hafta 9 · Paralel Devreler",
      "question": "Paralel bağlı üç ampulden biri bozulduğunda (açık devre olduğunda) diğer ampullerin çalışmaya devam etmesinin temel nedeni nedir?",
      "options": {
        "A": "Devrenin toplam geriliminin artması",
        "B": "Diğer ampullerin dirençlerinin sıfırlanması",
        "C": "Her ampulün bağımsız bir akım yoluna sahip olması",
        "D": "Devredeki toplam akımın sıfırlanması"
      },
      "answer": "C",
      "explanation": "Paralel devrede her eleman kaynağa bağımsız bir kol üzerinden bağlıdır; bir kol açıldığında yalnızca o kolun akımı kesilir, diğer kollar aynı gerilimle çalışmayı sürdürür."
    },
    {
      "id": "dev-11",
      "num": 11,
      "course": "devre",
      "topic": "Hafta 9 · Paralel Devreler",
      "question": "48 V gerilim kaynağına paralel bağlanan 8 Ω, 12 Ω ve 24 Ω'luk üç direncin eşdeğer direnci ve toplam akımı nedir?",
      "options": {
        "A": "3 Ω – 12 A",
        "B": "4 Ω – 12 A",
        "C": "6 Ω – 8 A",
        "D": "8 Ω – 6 A"
      },
      "answer": "B",
      "explanation": "1/R_eş = 1/8 + 1/12 + 1/24 = (3 + 2 + 1)/24 = 6/24 = 1/4 → R_eş = 4 Ω. Toplam akım I_T = 48 V / 4 Ω = 12 A."
    },
    {
      "id": "dev-12",
      "num": 12,
      "course": "devre",
      "topic": "Hafta 9 · Paralel Devreler",
      "question": "72 V gerilim kaynağına paralel bağlanan 12 Ω, 18 Ω ve 36 Ω dirençlerin eşdeğer direnci ve toplam akımı nedir?",
      "options": {
        "A": "4 Ω – 18 A",
        "B": "6 Ω – 12 A",
        "C": "8 Ω – 9 A",
        "D": "9 Ω – 8 A"
      },
      "answer": "B",
      "explanation": "1/R_eş = 1/12 + 1/18 + 1/36 = (3 + 2 + 1)/36 = 6/36 = 1/6 → R_eş = 6 Ω. I_T = 72 V / 6 Ω = 12 A."
    },
    {
      "id": "dev-13",
      "num": 13,
      "course": "devre",
      "topic": "Hafta 9 · Paralel Devreler",
      "question": "Birbirine paralel bağlı iki adet 12 Ω direnç bulunan bir devreye, üçüncü bir 12 Ω direnç yine paralel eklenirse eşdeğer direnç nasıl değişir?",
      "options": {
        "A": "4 Ω'dan 6 Ω'a yükselir",
        "B": "6 Ω'dan 4 Ω'a düşer",
        "C": "12 Ω'dan 24 Ω'a yükselir",
        "D": "Değişmeden 12 Ω kalır"
      },
      "answer": "B",
      "explanation": "Özdeş dirençlerde R_eş = R / n. İki adet 12 Ω paralelken 12/2 = 6 Ω; üç adet 12 Ω paralelken 12/3 = 4 Ω olur (6 Ω'dan 4 Ω'a düşer)."
    },
    {
      "id": "dev-14",
      "num": 14,
      "course": "devre",
      "topic": "Hafta 9 · Paralel Devreler",
      "question": "6 Ω ve 3 Ω değerindeki iki direnç paralel bağlandığında eşdeğer direnç kaç Ω olur?",
      "options": {
        "A": "1 Ω",
        "B": "2 Ω",
        "C": "3 Ω",
        "D": "9 Ω"
      },
      "answer": "B",
      "explanation": "R_eş = (6 × 3) / (6 + 3) = 18 / 9 = 2 Ω."
    },
    {
      "id": "dev-15",
      "num": 15,
      "course": "devre",
      "topic": "Hafta 9 · Paralel Devreler",
      "question": "Bir paralel devrede toplam akım 8 A, birinci kol akımı 3 A ve ikinci kol akımı 2 A ise üçüncü koldan geçen akım kaç amperdir?",
      "options": {
        "A": "1 A",
        "B": "2 A",
        "C": "3 A",
        "D": "5 A"
      },
      "answer": "C",
      "explanation": "I_T = I1 + I2 + I3 → 8 = 3 + 2 + I3 → I3 = 3 A."
    },
    {
      "id": "dev-16",
      "num": 16,
      "course": "devre",
      "topic": "Hafta 10 · Seri-Paralel Devreler",
      "question": "Üç adet 3 kΩ direnç birbirine paralel bağlandığında eşdeğer direnç kaç kΩ olur? (Hafta 10 - Uygulama 1)",
      "options": {
        "A": "0.5 kΩ",
        "B": "1 kΩ",
        "C": "3 kΩ",
        "D": "9 kΩ"
      },
      "answer": "B",
      "explanation": "Özdeş n direnç paralel bağlandığında R_eş = R / n = 3 kΩ / 3 = 1 kΩ."
    },
    {
      "id": "dev-17",
      "num": 17,
      "course": "devre",
      "topic": "Hafta 10 · Seri-Paralel Devreler",
      "question": "4 kΩ ve 1 kΩ dirençler paralel bağlandığında eşdeğer direnç kaç Ω olur? (Hafta 10 - Uygulama 1b)",
      "options": {
        "A": "800 Ω (0.8 kΩ)",
        "B": "1250 Ω (1.25 kΩ)",
        "C": "2500 Ω (2.5 kΩ)",
        "D": "5000 Ω (5 kΩ)"
      },
      "answer": "A",
      "explanation": "R_eş = (4 × 1) / (4 + 1) = 4 / 5 = 0.8 kΩ = 800 Ω."
    },
    {
      "id": "dev-18",
      "num": 18,
      "course": "devre",
      "topic": "Hafta 10 · Seri-Paralel Devreler",
      "question": "9 V kaynağa paralel bağlı 2 kΩ, 3 kΩ ve 6 kΩ dirençlerden oluşan devrenin eşdeğer direnci ve toplam akımı nedir? (Hafta 10 - Uygulama 2)",
      "options": {
        "A": "1 kΩ ve 9 mA",
        "B": "2 kΩ ve 4.5 mA",
        "C": "11 kΩ ve 0.81 mA",
        "D": "1.5 kΩ ve 6 mA"
      },
      "answer": "A",
      "explanation": "1/R_eş = 1/2 + 1/3 + 1/6 = (3+2+1)/6 = 1 → R_eş = 1 kΩ. Toplam akım I = 9 V / 1 kΩ = 9 mA."
    },
    {
      "id": "dev-19",
      "num": 19,
      "course": "devre",
      "topic": "Hafta 10 · Seri-Paralel Devreler",
      "question": "14 V gerilim kaynağına seri bağlı R1 ve R2=4 Ω dirençlerinden R2'nin uçlarındaki voltmetre 8 V gösteriyor. Buna göre R1 direnci kaç Ω'dur? (Hafta 10 - Uygulama 5)",
      "options": {
        "A": "1 Ω",
        "B": "2 Ω",
        "C": "3 Ω",
        "D": "4 Ω"
      },
      "answer": "C",
      "explanation": "Seri devrede akım her yerde aynıdır: I = V2 / R2 = 8 V / 4 Ω = 2 A. R1 üzerindeki gerilim V1 = 14 - 8 = 6 V. Buradan R1 = V1 / I = 6 V / 2 A = 3 Ω bulunur."
    },
    {
      "id": "dev-20",
      "num": 20,
      "course": "devre",
      "topic": "Hafta 10 · Seri-Paralel Devreler",
      "question": "18 V kaynağa paralel bağlı R1=3 Ω ve R2=6 Ω devresi için: (I) R_eş = 2 Ω'dur, (II) Ana kol akımı 9 A'dir, (III) R1'den geçen akım 6 A'dir. Hangileri doğrudur? (Hafta 10 - Uygulama 6)",
      "options": {
        "A": "Yalnız I",
        "B": "I ve II",
        "C": "II ve III",
        "D": "I, II ve III"
      },
      "answer": "D",
      "explanation": "R_eş = (3×6)/(3+6) = 2 Ω (I doğru). Ana kol akımı I = 18/2 = 9 A (II doğru). R1 kol akımı I1 = 18/3 = 6 A (III doğru). Üçü de doğrudur."
    },
    {
      "id": "dev-21",
      "num": 21,
      "course": "devre",
      "topic": "Hafta 10 · Seri-Paralel Devreler",
      "question": "K-L noktaları arasında üç paralel kol vardır: Üst kolda seri 5 Ω ve 3 Ω, orta kolda 8 Ω, alt kolda seri 8 Ω ve 4 Ω bulunmaktadır. K-L eşdeğer direnci kaç Ω'dur? (Hafta 10 - Uygulama 7)",
      "options": {
        "A": "3 Ω",
        "B": "4 Ω",
        "C": "5 Ω",
        "D": "6 Ω"
      },
      "answer": "A",
      "explanation": "Üst kol: 5+3 = 8 Ω. Orta kol: 8 Ω. Alt kol: 8+4 = 12 Ω. Önce 8 Ω || 8 Ω = 4 Ω. Sonra 4 Ω || 12 Ω = (4×12)/(4+12) = 48/16 = 3 Ω."
    },
    {
      "id": "dev-22",
      "num": 22,
      "course": "devre",
      "topic": "Hafta 10 · Seri-Paralel Devreler",
      "question": "5 V kaynağın üst kolunda seri 1 kΩ, sağda birbirine paralel 2 kΩ ve 3 kΩ, alt dönüş kolunda seri 4 kΩ direnç bulunan karma devrenin eşdeğer direnci kaç kΩ'dur? (Hafta 10 - Uygulama 9)",
      "options": {
        "A": "5.2 kΩ",
        "B": "6.2 kΩ",
        "C": "7.5 kΩ",
        "D": "10 kΩ"
      },
      "answer": "B",
      "explanation": "Paralel kısım: 2 kΩ || 3 kΩ = (2×3)/(2+3) = 1.2 kΩ. Bu eşdeğer direnç 1 kΩ ve 4 kΩ ile seri bağlıdır: R_eş = 1 + 1.2 + 4 = 6.2 kΩ."
    },
    {
      "id": "dev-23",
      "num": 23,
      "course": "devre",
      "topic": "Hafta 10 · Seri-Paralel Devreler",
      "question": "K-L arasında iki ana paralel kol vardır: Üst kolda (6 Ω || 12 Ω) grubuna seri bağlı 4 Ω; alt kolda ise birbirine seri 2 Ω ve 6 Ω bulunmaktadır. K-L eşdeğer direnci kaç Ω'dur? (Hafta 10 - Uygulama 13)",
      "options": {
        "A": "2 Ω",
        "B": "3 Ω",
        "C": "4 Ω",
        "D": "6 Ω"
      },
      "answer": "C",
      "explanation": "Üst kol: (6 || 12) + 4 = (72/18) + 4 = 4 + 4 = 8 Ω. Alt kol: 2 + 6 = 8 Ω. İki kol paralel olduğundan R_KL = 8 || 8 = 4 Ω."
    },
    {
      "id": "dev-24",
      "num": 24,
      "course": "devre",
      "topic": "Hafta 11 · Lojik Kapılar (AND / OR)",
      "question": "AND (VE) kapısında çıkışın 1 olabilmesi için girişlerin tamamının ne olması gerekir?",
      "options": {
        "A": "0",
        "B": "1",
        "C": "Birbirinden farklı",
        "D": "Belirsiz"
      },
      "answer": "B",
      "explanation": "AND (Y = A · B) kapısında yalnızca tüm girişler 1 olduğunda çıkış 1 üretir; girişlerden biri bile 0 ise çıkış 0 olur."
    },
    {
      "id": "dev-25",
      "num": 25,
      "course": "devre",
      "topic": "Hafta 11 · Lojik Kapılar (AND / OR)",
      "question": "İki girişli AND ve OR kapılarının Boolean matematiksel gösterimleri sırasıyla hangisidir?",
      "options": {
        "A": "AND: Y = A + B  |  OR: Y = A · B",
        "B": "AND: Y = A · B  |  OR: Y = A + B",
        "C": "AND: Y = A - B  |  OR: Y = A / B",
        "D": "AND: Y = A'     |  OR: Y = B'"
      },
      "answer": "B",
      "explanation": "Boolean cebirinde nokta (·) lojik VE (AND) işlemini, artı (+) ise lojik VEYA (OR) işlemini temsil eder."
    },
    {
      "id": "dev-26",
      "num": 26,
      "course": "devre",
      "topic": "Hafta 11 · Lojik Kapılar (AND / OR)",
      "question": "3 girişli bir lojik kapının (A, B, C) doğruluk tablosunda toplam kaç farklı giriş kombinasyonu (satır) bulunur?",
      "options": {
        "A": "4",
        "B": "6",
        "C": "8",
        "D": "16"
      },
      "answer": "C",
      "explanation": "n girişli bir lojik devrede 2^n kombinasyon vardır. 3 giriş için 2^3 = 8 satır oluşur."
    },
    {
      "id": "dev-27",
      "num": 27,
      "course": "devre",
      "topic": "Hafta 11 · Lojik Kapılar (AND / OR)",
      "question": "Bir programda dosyanın silinebilmesi için 'A: Silme yetkisi bulunması' VE 'B: Dosyanın mevcut olması' koşullarının AYNI ANDA sağlanması gerekiyor. Hangi lojik kapı kullanılmalıdır? (Hafta 11 - Uygulama 4)",
      "options": {
        "A": "AND (VE) Kapısı",
        "B": "OR (VEYA) Kapısı",
        "C": "NOT (DEĞİL) Kapısı",
        "D": "NOR Kapısı"
      },
      "answer": "A",
      "explanation": "Her iki koşulun aynı anda 1 olması gerektiğinden AND (VE) kapısı kullanılır."
    },
    {
      "id": "dev-28",
      "num": 28,
      "course": "devre",
      "topic": "Hafta 11 · Lojik Kapılar (AND / OR)",
      "question": "OR (VEYA) kapısı için: (I) A=0,B=0 → Y=0, (II) A=0,B=1 → Y=1, (III) A=1,B=0 → Y=0, (IV) A=1,B=1 → Y=1 ifadelerinden hangileri doğrudur? (Hafta 11 - Uygulama 5)",
      "options": {
        "A": "I ve II",
        "B": "II ve III",
        "C": "I, II ve IV",
        "D": "I, II, III ve IV"
      },
      "answer": "C",
      "explanation": "OR kapısında en az bir giriş 1 ise çıkış 1'dir. Dolayısıyla A=1, B=0 iken Y=1 olmalıdır (III yanlıştır; I, II ve IV doğrudur)."
    },
    {
      "id": "dev-29",
      "num": 29,
      "course": "devre",
      "topic": "Hafta 11 · Lojik Kapılar (AND / OR)",
      "question": "Parola sıfırlama bağlantısı göndermek için 'A: Parolamı Unuttum tıklandı' VEYA 'B: Destek ekibinden talep geldi' koşullarından EN AZ BİRİNİN sağlanması yeterlidir. Hangi kapı kullanılır? (Hafta 11 - Uygulama 8)",
      "options": {
        "A": "AND (VE)",
        "B": "OR (VEYA)",
        "C": "NOT (DEĞİL)",
        "D": "NAND"
      },
      "answer": "B",
      "explanation": "Koşullardan en az birinin sağlanması yeterli olduğunda OR (VEYA) kapısı kullanılır."
    },
    {
      "id": "dev-30",
      "num": 30,
      "course": "devre",
      "topic": "Hafta 12 · NOT Kapısı ve Modelleme",
      "question": "NOT (DEĞİL / İnvertör) kapısı ile ilgili aşağıdakilerden hangisi doğrudur?",
      "options": {
        "A": "En az iki girişi bulunur",
        "B": "Giriş 0 ise çıkış 1, giriş 1 ise çıkış 0 üretir",
        "C": "Sembolü ucunda daire olmayan dikdörtgendir",
        "D": "Giriş sinyali ile çıkış sinyali daima aynıdır"
      },
      "answer": "B",
      "explanation": "NOT (invertör) kapısının tek girişi ve tek çıkışı vardır; sembolü sağ ucunda tersleme dairesi bulunan üçgendir ve girişin tersini (Y = A') verir."
    },
    {
      "id": "dev-31",
      "num": 31,
      "course": "devre",
      "topic": "Hafta 12 · NOT Kapısı ve Modelleme",
      "question": "Güvenlik kontrollü kapı: Yetkili kart okutulduğunda (A=1) VEYA görevli butona bastığında (B=1) açılacak, ANCAK güvenlik kilidi aktifse (C=1) kesinlikle açılmayacaktır. Mantıksal ifadesi nedir? (Hafta 12 - Uygulama 3)",
      "options": {
        "A": "Y = (A · B) + C'",
        "B": "Y = (A + B) · C'",
        "C": "Y = A + B + C",
        "D": "Y = (A + B)' · C"
      },
      "answer": "B",
      "explanation": "Kart VEYA buton: (A + B). Güvenlik kilidi aktif olmamalı (C=0 iken 1 olmalı → C'). İkisi aynı anda sağlanmalı: Y = (A + B) · C'."
    },
    {
      "id": "dev-32",
      "num": 32,
      "course": "devre",
      "topic": "Hafta 12 · NOT Kapısı ve Modelleme",
      "question": "Hastane Acil Uyarı Sistemi: Yangın (A=1) VEYA gaz (B=1) algılandığında alarm çalacak, ancak bakım modu aktifken (C=1) alarm devre dışı kalacaktır. A=1, B=0, C=1 durumunda alarm çıkışı Y kaçtır? (Hafta 12 - Uygulama 5)",
      "options": {
        "A": "0 (Çalmaz)",
        "B": "1 (Çalar)",
        "C": "Belirsiz",
        "D": "Önce 1 sonra 0"
      },
      "answer": "A",
      "explanation": "İfade Y = (A + B) · C'. A=1, B=0 → (A+B)=1. Ancak bakım modu aktif (C=1 → C'=0) olduğu için Y = 1 · 0 = 0 (alarm çalmaz)."
    },
    {
      "id": "dev-33",
      "num": 33,
      "course": "devre",
      "topic": "Hafta 12 · NOT Kapısı ve Modelleme",
      "question": "Pist Güvenlik Sistemi: İniş izni (Y=1) için pistte yabancı cisim olmamalı (A=0), hava uygun olmalı (B=1) ve pist bakımda olmamalıdır (C=0). Doğru Boolean ifadesi hangisidir? (Hafta 12 - Uygulama 6)",
      "options": {
        "A": "Y = A · B · C",
        "B": "Y = A' + B + C'",
        "C": "Y = A' · B · C'",
        "D": "Y = (A + C) · B"
      },
      "answer": "C",
      "explanation": "A=0 olmalı (A'), B=1 olmalı (B), C=0 olmalı (C') ve üç koşul birlikte sağlanmalı: Y = A' · B · C'."
    },
    {
      "id": "dev-34",
      "num": 34,
      "course": "devre",
      "topic": "Hafta 12 · NOT Kapısı ve Modelleme",
      "question": "Yardım Kampı Sistemi: Gıda stoğu yeterli (A=1), su stoğu yeterli (B=1), gıda (C) VEYA su (D) talebinden en az biri var ve güvenlik engeli yok (E=0) ise çalışacaktır. İfadesi nedir? (Hafta 12 - Uygulama 7)",
      "options": {
        "A": "Y = A · B · (C + D) · E'",
        "B": "Y = (A + B) · (C · D) · E",
        "C": "Y = A + B + C + D + E'",
        "D": "Y = A · B · C · D · E"
      },
      "answer": "A",
      "explanation": "Her iki stok yeterli (A · B), en az bir talep var (C + D) ve güvenlik engeli yok (E'): Y = A · B · (C + D) · E'."
    },
    {
      "id": "dev-35",
      "num": 35,
      "course": "devre",
      "topic": "Hafta 13 · Birleşik Lojik Devreler",
      "question": "Y = (A · B) + C lojik devresinde A=1, B=0, C=1 olduğuna göre çıkış (Y) kaçtır? (Hafta 13 - Uygulama 1)",
      "options": {
        "A": "0",
        "B": "1",
        "C": "A'ya bağlı",
        "D": "Tanımsız"
      },
      "answer": "B",
      "explanation": "A · B = 1 · 0 = 0. Ardından 0 + C = 0 + 1 = 1 olur."
    },
    {
      "id": "dev-36",
      "num": 36,
      "course": "devre",
      "topic": "Hafta 13 · Birleşik Lojik Devreler",
      "question": "Y = (A + B) · C lojik devresinde A=1, B=0, C=0 olduğuna göre çıkış (Y) kaçtır? (Hafta 13 - Uygulama 2)",
      "options": {
        "A": "0",
        "B": "1",
        "C": "2",
        "D": "Tanımsız"
      },
      "answer": "A",
      "explanation": "A + B = 1 + 0 = 1. Ardından 1 · C = 1 · 0 = 0 bulunur."
    },
    {
      "id": "dev-37",
      "num": 37,
      "course": "devre",
      "topic": "Hafta 13 · Birleşik Lojik Devreler",
      "question": "Y = (A · B)' (NAND yapısı) ifadesinde A=1, B=1 için ve Y = (A + B)' (NOR yapısı) ifadesinde A=0, B=0 için çıkışlar sırasıyla nedir? (Hafta 13 - Uygulama 3 & 4)",
      "options": {
        "A": "0 ve 0",
        "B": "0 ve 1",
        "C": "1 ve 0",
        "D": "1 ve 1"
      },
      "answer": "B",
      "explanation": "Uygulama 3: (1 · 1)' = 1' = 0. Uygulama 4: (0 + 0)' = 0' = 1. Sırasıyla 0 ve 1'dir."
    },
    {
      "id": "dev-38",
      "num": 38,
      "course": "devre",
      "topic": "Hafta 13 · Birleşik Lojik Devreler",
      "question": "Y = ((A · B) + C)' devresinde A=1, B=1, C=0 olduğuna göre Y çıkışı kaçtır? (Hafta 13 - Uygulama 5)",
      "options": {
        "A": "0",
        "B": "1",
        "C": "C'ye eşit ama 1",
        "D": "Tanımsız"
      },
      "answer": "A",
      "explanation": "Parantez içi: (1 · 1) + 0 = 1 + 0 = 1. Üzerindeki tümleyen (NOT) alındığında 1' = 0 olur."
    },
    {
      "id": "dev-39",
      "num": 39,
      "course": "devre",
      "topic": "Hafta 13 · Birleşik Lojik Devreler",
      "question": "Y = (A' · B) + C devresinde A=1, B=1, C=1 ve Y = (A + B') · C devresinde A=0, B=0, C=1 için çıkışlar sırasıyla kaçtır? (Hafta 13 - Uygulama 7 & 9)",
      "options": {
        "A": "0 ve 0",
        "B": "0 ve 1",
        "C": "1 ve 0",
        "D": "1 ve 1"
      },
      "answer": "D",
      "explanation": "Uygulama 7: (1' · 1) + 1 = (0 · 1) + 1 = 1. Uygulama 9: (0 + 0') · 1 = (0 + 1) · 1 = 1. İkisi de 1'dir."
    },
    {
      "id": "dev-40",
      "num": 40,
      "course": "devre",
      "topic": "Hafta 13 · Birleşik Lojik Devreler",
      "question": "Y = (A + B)' · (C + D') ifadesinde A=0, B=0, C=1, D=1 olduğuna göre Y çıkışı kaçtır? (Hafta 13 - Uygulama 14)",
      "options": {
        "A": "0",
        "B": "1",
        "C": "D'ye eşit",
        "D": "Tanımsız"
      },
      "answer": "B",
      "explanation": "(A + B)' = (0 + 0)' = 0' = 1. Sağ parantez: (C + D') = (1 + 1') = (1 + 0) = 1. Sonuç: 1 · 1 = 1."
    },
    {
      "id": "dev-41",
      "num": 41,
      "course": "devre",
      "topic": "Hafta 13 · Birleşik Lojik Devreler",
      "question": "Y = [(A · B) + C'] · (D + E) ifadesinde A=1, B=1, C=0, D=0, E=1 için çıkış Y kaçtır? (Hafta 13 - Uygulama 15)",
      "options": {
        "A": "0",
        "B": "1",
        "C": "E'nin tersi",
        "D": "Tanımsız"
      },
      "answer": "B",
      "explanation": "Sol köşeli parantez: (1 · 1) + 0' = 1 + 1 = 1. Sağ parantez: (0 + 1) = 1. Çarpımları: 1 · 1 = 1."
    },
    {
      "id": "dev-42",
      "num": 42,
      "course": "devre",
      "topic": "Hafta 13 · Birleşik Lojik Devreler",
      "question": "Y = [(A + B) · C'] + [(D · E) + F'] ifadesinde A=0, B=1, C=0, D=1, E=0, F=1 için çıkış Y kaçtır? (Hafta 13 - Uygulama 16)",
      "options": {
        "A": "0",
        "B": "1",
        "C": "F'nin tersi",
        "D": "Tanımsız"
      },
      "answer": "B",
      "explanation": "Sol blok: (0 + 1) · 0' = 1 · 1 = 1. Sağ blok: (1 · 0) + 1' = 0 + 0 = 0. Toplam (OR): 1 + 0 = 1."
    },
    {
      "id": "dev-43",
      "num": 43,
      "course": "devre",
      "topic": "Hafta 13 · Birleşik Lojik Devreler",
      "question": "Bölüm Sonu Canavarı (Hafta 13 - Uygulama 17): Y = [(A · B) + (C + D)']' · [(E + F') · (G + H')] devresinde A=1, B=1, C=0, D=0, E=0, F=1, G=1, H=0 ise Y kaçtır?",
      "options": {
        "A": "0",
        "B": "1",
        "C": "G ile aynı",
        "D": "H'nin tersi"
      },
      "answer": "A",
      "explanation": "Sol blok içi: (1·1) + (0+0)' = 1 + 1 = 1; üstündeki tümleyen ile 1' = 0 olur. Sağ blok: (0 + 1') · (1 + 0') = (0+0)·(1+1) = 0·1 = 0. Sonuç: 0 · 0 = 0."
    }
  ]
};
