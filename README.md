# Hafıza Sarayı

<p align="center">
  <img src="docs/kapak.jpg" alt="Hafıza Sarayı kapağı: mermer bir sarayda şaha kalkmış siyah at, çevresinde çan, lale, borazan, fes, lir, nal, nar, mum, çapa ve taç" width="360">
</p>

<p align="center"><b>Sayıları resimlere, resimleri bir saraya yerleştirerek ezberleme oyunu.</b><br>
Sayısal Hafıza Sistemi v2.1 · 111 kart · Türkçe</p>

<p align="center"><a href="https://kmlbil.github.io/hafiza-sarayi/"><b>▶ Oyunu aç: kmlbil.github.io/hafiza-sarayi</b></a></p>

---

## Nedir?

Sayılar soyuttur, akılda tutunmaz. Resimler ve mekânlar ise kolayca hatırlanır. Hafıza Sarayı, bu farkı kullanan eski bir ezber tekniğinin Türkçe için baştan kurulmuş hâlidir:

1. **Her rakamın bir harfi var.** 0 = S/Z, 1 = T/D, 2 = N, 3 = M, 4 = R, 5 = L, 6 = Ş/C/Ç/J, 7 = K/G/Ğ, 8 = F/V, 9 = P/B. Harfler rakamın biçiminden akılda kalır: 3'ü yatırınca m olur, 9'u aynada çevirince P.
2. **Her sayının bir kartı var.** Harfler bir kelimeye dönüşür, kelime bir resme: 47 = R·K = **Rakı**, 0 = **Su**, 1 = **At**. Toplam 111 kart (0–9, 00–99 ve 100), her biri kendi görseli ve sahnesiyle.
3. **Kartlar bir sarayda durur.** Sarayın 10 odası ve 100 noktası var. Uzun bir sayıyı ezberlemek, kartlarını saray boyunca yürüyerek yerleştirmek demektir. Hatırlamak için sarayı yeniden gezersin.

Böylece `4729` gibi bir sayı "çift rakı kadehi (47), tahttaki Naip'in (29) asasına devriliyor" gibi tek bir sahneye dönüşür. Sahne akılda kalır, sayı da sahneden geri okunur.

## Oyunda neler var?

<p align="center"><img src="docs/ana-ekran.jpg" alt="Oyunun ana ekranı: 0'dan 100'e numaralı çini duvar, altında Öğrenme yolu, Bugünün tekrarı ve Kartlar düğmeleri" width="300"></p>


- **Öğrenme yolu:** Alfabeden uzun sayılara 8 aşama. Nerede olduğunu ve sıradaki hedefini gösterir.
- **Kartlar ve günlük tekrar:** Her kart 0–4 kutuda ilerler. Bildiğin kart daha seyrek, zorlandığın kart daha sık gelir (1, 3, 7, 14 gün).
- **Testler:** Sayı → görsel, görsel → sayı, alfabe testi.
- **Saray yürüyüşü:** 10 durağa kart yerleştir, sonra sarayı gezip geri çağır. İstersen kendi evinin 10 noktasıyla da oynarsın.
- **100 noktalı saray ve Büyük tur:** Her odada 10 nesne, 00'dan 99'a 100 adres. 2, 5 ya da 10 odayı art arda dolaş.
- **Sayı ↔ sahne:** Uzun sayıyı kartlara böl ve sahne kur, ya da sahne cümlesinden sayıyı bul.
- **Bölme motoru:** 6–20 haneli sayıyı süre tutarak kartlara çevir, sonra hafızadan geri yaz.
- **Sesli okuma:** Kartlar, duraklar ve noktalar Türkçe okunur. Kurulu uygulamada hazır kayıtlarla, internetsiz de çalışır.
- **Titreşimli geri bildirim, karanlık tema, yedek ve taşıma:** İlerlemeni dosya ya da kodla başka cihaza taşıyabilirsin.

## Telefona kurmak

Oyun bir web uygulamasıdır. Mağazadan indirilmez, tarayıcıdan ana ekrana eklenir ve sonra internetsiz çalışır.

- **Android (Chrome):** Oyunu aç → menüdeki **Uygulama · ses · titreşim · yedek** → **Uygulamayı yükle**. Düğme görünmezse Chrome menüsü (⋮) → **Ana ekrana ekle**.
- **iPhone / iPad (Safari):** Oyunu Safari'de aç → **Paylaş** (□↑) → **Ana Ekrana Ekle**.

Güncellemeler kendiliğinden gelir. Beklemek istemezsen menüdeki **🔄 Güncellemeleri denetle** düğmesine bas.

## Gizlilik

İlerlemen yalnızca kendi cihazında (tarayıcının yerel deposunda) tutulur. Hesap, giriş ya da takip yoktur. Tek istisna, kendi isteğinle **Tasarımcıya yaz** bölümünden gönderdiğin mesajlardır.

## Depodaki dosyalar

| Yol | İçerik |
|---|---|
| `index.html` | Oyunun tamamı (HTML, CSS, JavaScript, tek dosya) |
| `veri.json` | 111 kartın kelimesi, tanımı ve sahnesi |
| `img/` | Kart görselleri |
| `saray/` | Sarayın 10 durağının görselleri |
| `ses/` | Hazır Türkçe ses kayıtları |
| `sw.js`, `manifest.webmanifest` | Çevrimdışı çalışma ve ana ekrana kurulum |

Görseller yapay zekâyla üretilip elle düzenlendi. Görsellerde bilerek hiç yazı yok: harfler ve sayılar uygulamada yazılır.

## Lisans

Telif Hakkı © 2026 Hafıza Sarayı. **Tüm hakları saklıdır.**

Oyunu kişisel öğrenme amacıyla oynayabilir, bağlantısını paylaşabilirsin. Kod, görseller, metinler, sesler ve kitap izinsiz kopyalanamaz, değiştirilemez, dağıtılamaz, ticari amaçla ya da yapay zekâ eğitiminde kullanılamaz. Ayrıntılar: [LICENSE](LICENSE).
