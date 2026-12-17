# Köşe Kahve — Kahve Dükkânında Bir Gün

**MISY2213 Web Tasarımı ve Programlama · Dönem Projesi · Işık Üniversitesi, Güz 2026**

🔗 **Canlı oyun:** https://aralgulmen.github.io/project/
📁 **Repo:** https://github.com/aralgulmen/project

---

## Fikir

Şile'de, deniz kenarındaki küçük bir kahve dükkânında barista olarak bir gün geçiriyorsun. Saat 08:00'de kepenkleri açıyorsun, akşam 20:00'de kapatıyorsun. Gün boyunca 18 karakterlik bir kadrodan seçilen sekiz müşteri kapıdan giriyor. Her birinin kendine göre bir derdi, bir hikâyesi ve bir siparişi var.

**Oyunun dili İngilizce:** arayüz, diyaloglar, menü ve tarifler İngilizce. Hikâye Şile'de geçtiği için birkaç Türkçe kelime ("Hoş geldin", "sade", "orta", "şekerli") bilerek bırakıldı.

Oyunun amacı sadece doğru kahveyi yapmak değil, **müşteriyle ilişki kurmak**. Nasıl cevap verdiğin müşterinin sabrını ve bahşişini değiştiriyor. Kahveler gerçek bir kafe menüsündeki içeceklerden alındı ve hepsi **gerçek tarif sırasıyla** hazırlanıyor. Bu yüzden oyunu oynayan kişi Cortado ile Flat White arasındaki farkı ya da Türk kahvesinin neden iki kez köpürtüldüğünü de öğreniyor.

### Nasıl oynanır?
1. **Müşteriyi dinle:** Konuşma balonundaki seçeneklerden birini seç. Kibar ya da esprili bir cevap müşterinin sabrını artırır.
2. **Siparişi anla:** Bazı müşteriler siparişlerini doğrudan söylemez. Şair Deniz bilmeceyle sipariş verir, turist Mike ise İngilizce konuşur.
3. **Bardağı seç:** Espresso fincanı, kupa, soğuk bardak, Türk kahvesi fincanı…
4. **Araçlarla hazırla:** Espresso, Süt, Demleme, Soğuk ve Sos & şurup sekmelerinden adımları doğru sırayla ekle. Fişteki "Tarifi göster" düğmesi yardımcı olur.
5. **Mini oyunlarda zamanlamayı yakala:** Espresso için 25–30 saniye, süt için 55–65 °C. Türk kahvesinde köpük taşmadan alınmalı.
6. **Servis et:** Oyun 0–3 yıldız verir. Ödeme ve bahşiş bu puana ve müşterinin ruh haline göre değişir.

### Müşteriler ve etkileşimler
Her müşteri menüdeki 28 kahveden **rastgele** birini sipariş eder, yani her gün farklı geçer. Müşterileri birbirinden ayıran şey kişilikleri ve sohbetleri.

| Müşteri | Özel etkileşim |
|---|---|
| **Uncle Hasan** (emekli balıkçı) | Sorarsan 1987'de fenerin açığında tuttuğu levreğin hikâyesini anlatır |
| **Auntie Zeynep** (falcı) | Türk kahvesi isterse, içtikten sonra fincanı kapatır ve **sen de falına bakarsın**. Telvede olmayan bir şekil söylersen seni yakalar |
| **Deniz** (şair) | Siparişini **bilmeceyle** verir ("The black of night, the white of clouds…" → Zebra Mocha) |
| **Kerem** (kararsız tasarımcı) | Hazırlık yarıya gelince **fikrini değiştirip** başka bir kahve ister |
| **Selin** (kahve tadımcısı) | Kahve çekirdeklerini sorgular, "bloom" hakkında **soru sorar** |
| **Aylin** (içerik üreticisi) | Latte, cappuccino ya da flat white isterse üstüne **istediği deseni** yaptırır (kalp, lale, rozet) |
| **Mike** (turist) | Kahvenin adını bilmez, **tarifini anlatır**; sen hangi kahve olduğunu tahmin edersin |
| **Ece** (final haftasındaki öğrenci) | **İndirim** ister: vermek ya da vermemek senin kararın |
| **Mr. Mert** (aceleci yönetici) | Sabrı çok çabuk biter |
| **Baran** (sokak müzisyeni) | Kahvesini beğenirse kafede şarkı çalar, sıradaki müşteri neşeli gelir |
| **Ozan** (sessiz misafir) | Defterine not alır; servisten sonra bir **yemek eleştirmeni** olduğu ortaya çıkar. 3 yıldız verirsen iyi yorum yazar ve kasaya +₺200 girer |
| **Prof. Tuncer** (fizik profesörü) | Kahvenin termodinamiğini anlatır, suyun neden kaynar olmaması gerektiğini sorar |
| **Master Yusuf** (Şile bezi dokumacısı) | Şile bezinin el tezgâhında nasıl dokunduğunu anlatır |
| **Defne** (sörf hocası) ve **Sophie** (Fransız değişim öğrencisi) | Sahilden ve Paris'ten hikâyeleriyle gelen müşteriler |
| **Can, Mrs. Nur, Emre** | Kendi kişilikleri ve hikâyeleri olan diğer müşteriler |
| **Bulut** (dükkânın kedisi) | Gün içinde bir kez uğrar. Onu sev ya da mama ver; sıradaki müşteri daha neşeli gelir |

### Tatlı vitrini ve damak zevkleri
Her müşterinin kendi tatlı zevki var. Kimi brownie sever, kimi fıstıklı maritozzo; Mr. Mert, Emre ve Master Yusuf ise hiç tatlı yemez. Kahve beğenilirse barista vitrindeki iki tatlıdan birini önerebilir. Müşteri sevdiği tatlıyı hemen alır, başka bir tatlıyı belki alır, tatlı yemeyen müşteri ise kibarca reddeder. Gün sonu ekranında satılan tatlılar ve kazanılan para da gösterilir.

### İlk müşteride rehber
Oyunu ilk kez açan biri ne yapacağını hemen anlasın diye ilk müşteride sarı bir rehber çıkıyor ve sıradaki doğru adımı yanıp sönen bir çerçeveyle gösteriyor: "Bardağı seç", "Süt sekmesini aç", "Servis et" gibi. İlk servisten sonra rehber kayboluyor.

### Menü ve tarifler
Kahve listesi İstanbul'daki bir kafenin QR menüsündeki kahve bölümünden alındı (sıcak, nitelikli ve soğuk kahveler, toplam 28 içecek). Tarifler oyunda adım adım uygulanıyor:

- **Espresso ailesi:** Ristretto (kısa çekim), Espresso, Double, Macchiato (espresso + köpük), Americano (önce su, sonra espresso: krema üstte kalsın diye)
- **Sütlüler:** Cortado (espresso + eşit miktarda süt), Flat White (çift shot + az, ipeksi süt), Cappuccino (⅓ espresso, ⅓ süt, ⅓ köpük), Latte (bol süt + ince köpük), Mocha / White Mocha / Zebra Mocha (çikolata sosları)
- **Demleme:** Filtre kahve, Black Eye (filtre + shot), V60 ve Chemex (kâğıdı ıslatma → bloom → spiral döküş), Türk kahvesi (cezvede şeker seçimi + iki kez köpürtme)
- **Soğuklar:** Ice Latte, Ice Americano, Ice Mocha, Ice White Mocha, Ice Salted Karamel, Ice Toffenut, Espresso Chai Latte, Ice Chai, Ice Filter, Cold Brew, Affogato (dondurma + sıcak espresso)

---

## Görsel dil

**Stil:** Sıcak, detaylı, çizgi film tarzı bir kafe illüstrasyonu. Düz renkler yerine gradyanlar, yumuşak gölgeler ve ışık parlamaları kullanıldı, böylece sahne derinlik kazandı. Mekân, deniz kenarındaki bir Şile kafesi gibi tasarlandı: ceviz ahşap, mermer tezgâh, deniz yeşili çini karolar, kara tahta menü ve pirinç tabelalar. Dükkânın penceresinden Şile kıyısı ve kırmızı-beyaz çizgili bir deniz feneri görünüyor. Gün ilerledikçe gökyüzü sabah mavisinden gün batımı turuncusuna ve gece laciverdine dönüyor.

**Mini oyun sahneleri:** Her mini oyun kendi küçük sahnesinde açılıyor. Hepsinin arkasında çinili bir duvar ve raflar var:
- **Espresso:** Kahve değirmeni, portafiltre, tamper, telve kutusu ve bir paket kahve.
- **Espresso makinesi:** Basınç saati ve akan espresso.
- **Süt:** Süt şişesi, krom pot ve termometre.
- **Türk kahvesi:** Ocakta bakır cezve, şekerlik ve bakır tepside fincanla lokum.
- **V60 ve Chemex:** Dijital terazi, kuğu boyunlu ibrik ve çekirdek paketi. Chemex, ahşap yakalı ve deri bağcıklı kum saati biçiminde çizildi.

**Sahnedeki detaylar:**
- Tavanda yanıp sönen ampuller var.
- Duvardaki saat oyunun saatini gösteriyor, her müşteriden sonra akrep ve yelkovan ilerliyor.
- Pencerede dalgalar, sallanan bir tekne, uçan martılar, kayan bulutlar ve ışığı yanıp sönen bir fener var.
- Perdeler, saksı bitkiler, rafta etiketli kahve kavanozları ve sarkan bir sarmaşık var.
- Tezgâhta menüdeki tatlıların durduğu bir vitrin (maritozzo, brownie, biscotto, red velvet), bahşiş kavanozu ve servis zili var.

**Renkler:**
| Renk | Kod | Kullanım |
|---|---|---|
| Espresso | `#2a1a12` | Üst bar, yazılar |
| Krema | `#fff4e3` | Paneller, konuşma balonları |
| Sütlü kahve | `#f3e3c8` | Dükkân duvarı |
| Karo yeşili | `#2f7f7a` | Duvar karoları, başlık ekranı |
| Domates kırmızısı | `#e2513b` | Ana düğmeler, lambalar, vurgu |
| Hardal | `#f2c14e` | Kasa, para animasyonu |
| Ahşap | `#8a5a36` | Tezgâh, raflar, tabela |
| Kara tahta | `#26302b` | Araç sekmeleri, menü tahtası |
| Pirinç | `#d9a93a` | Saat, kasa ve müşteri etiketleri |

**Fontlar:** [Pacifico](https://fonts.google.com/specimen/Pacifico) (dükkân tabelası ve logo), [Fredoka](https://fonts.google.com/specimen/Fredoka) (başlıklar) ve [Nunito](https://fonts.google.com/specimen/Nunito) (metin). Üçü de Google Fonts üzerinden SIL Open Font License ile kullanılıyor.

**Arayüz:**
- Üst bar asılı bir ahşap tabela gibi, saat, müşteri ve kasa bilgileri de pirinç plakalarda duruyor.
- Araç sekmeleri kara tahta görünümünde, araç düğmeleri ise basınca içeri gömülen seramik karolara benziyor.
- Bardaklar ahşap bir rafta, hazırlanan içecek de espresso makinesinin damlama tepsisinin üstünde duruyor.
- Sipariş fişi tırtıklı kenarlı bir kâğıt, mini oyunlar ise çizgili tarif kartlarında açılıyor.
- Bütün yazılar arka planlarıyla yüksek kontrastlı, ana düğmeler domates kırmızısı üstüne beyaz yazı.

**Görseller nasıl yapıldı?** Oyundaki bütün görseller (dükkân arka planı, 12 müşteri portresi, kedi, bardaklar, espresso makinesi, cezve, V60, araç ikonları, latte desenleri ve fal fincanı) yapay zekâ yardımıyla **kodla çizilmiş SVG** olarak üretildi (`art.js`). Gölge ve ışık için SVG gradyanları kullanıldı. İnternetten indirilmiş tek bir görsel, stok fotoğraf, gerçek kişi yüzü, marka ya da logo yok. Müşteri portreleri parçalardan oluşuyor (ten rengi, saç tipi, kıyafet, aksesuar) ve yüz ifadeleri müşterinin sabrına göre değişiyor: mutlu, normal ya da üzgün.

**Sesler:** Kapı zili, kahve değirmeni, espresso akışı, süt buharı, buz şıkırtısı, cezve fokurtusu, para sesi, kedi miyavlaması ve arka plandaki lo-fi müzik döngüsü Python (NumPy) ile **sentezlenerek üretildi**. Yani ses dosyalarının hepsi bu proje için sıfırdan yapıldı (`.wav` dosyaları).

---

## Teknolojiler

- **HTML, CSS, JavaScript:** Oyunun tamamı tarayıcıda çalışıyor. Sunucu kodu ya da build adımı yok.
- **[GSAP](https://gsap.com) 3.12:** Müşterilerin içeri girip çıkması, bardağa dökülen kahve akışı ve katmanların dolması, düşen buz küpleri, cezvede kabaran köpük, uçan paralar ve gökyüzünün renk değiştirmesi gibi oyundaki bütün hareketler GSAP ile yapılıyor.
- **[Howler.js](https://howlerjs.com) 2.2:** Ses efektlerini ve arka plandaki müzik döngüsünü çalıyor. Ses açıp kapatma ve mini oyun bitince sesi durdurma da Howler ile yapılıyor.

Seçilen kütüphane sayısı: **2** (sınır en fazla 3).

### Dosya yapısı
Bütün dosyalar reponun ana klasöründe duruyor (GitHub'a tarayıcıdan yüklerken klasör gerekmesin diye):
```
index.html      → sayfa iskeleti, HUD, sahne, bar tezgâhı
style.css       → görsel dil, düzen ve telefon uyumu
data.js         → menü, tarifler, tatlılar, 18 müşteri ve diyaloglar
art.js          → bütün SVG çizimleri
game.js         → oyun motoru: sohbet, sabır, mini oyunlar, puanlama, rehber
*.wav           → sentezlenmiş sesler (zil, değirmen, espresso, buhar, …)
favicon.svg     → sekme ikonu (kahve fincanı)
og.png          → link paylaşılınca görünen önizleme görseli
```

### Puanlama nasıl çalışıyor? (`degerlendir()` fonksiyonu)
- Her içecek 100 puanla başlar.
- Yanlış bardak kullanılırsa −15 puan.
- Her eksik ya da fazla adım için −18 puan.
- Adımlar doğru ama sırası farklıysa −8 puan.
- Mini oyunlardaki kalite ortalaması en fazla 35 puanı etkiler.
- Sonuç: 85+ puan ★★★, 60+ ★★, 35+ ★. Bahşiş, yıldız sayısına ve müşterinin ruh haline göre hesaplanır.

### Telefon uyumu
Oyunun düzeni 640 px altındaki ekranlarda yeniden diziliyor. Bütün düğmeler en az 44 px yüksekliğinde, böylece dokunarak rahatça oynanabiliyor. Oyun hem canlı linkte hem telefon genişliğinde test edildi.

---

## Yapay zekâ kullanımı
Proje fikri, kodu, SVG çizimleri ve ses sentezi Claude (Anthropic) ile birlikte, adım adım geliştirildi. Her aşamadan sonra oyun tarayıcıda test edildi. Fikir seçimi, müşteri kişilikleri ve tarif doğruluğu üzerine kararlar bana ait.

## Kaynaklar
- Fontlar: Pacifico, Fredoka, Nunito (Google Fonts, SIL OFL 1.1)
- Kütüphaneler: GSAP (GreenSock, ücretsiz standart lisans), Howler.js (MIT), jsDelivr CDN üzerinden
- Menüdeki kahve listesi: bir İstanbul kafesinin çevrimiçi QR menüsünden esinlenildi. Menüden sadece içecek adları ve fiyatlar alındı; logo ve görselleri kullanılmadı.
- Görseller ve sesler: bu proje için üretildi (yukarıya bakın)
