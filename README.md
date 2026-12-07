# 🐣 PikoLingo — Minik İngilizce Dünyası

0–6 yaş grubu çocuklar için geliştirilmiş; **güvenli, reklamsız, çevrimdışı çalışabilen (PWA)** ve oyunlaştırılmış İngilizce öğrenme uygulaması.

## ✨ Özellikler

- **🍎 Objects (Nesneler & Hayvanlar):** Hayvanlar, meyveler ve günlük nesneler kategorilerinde görsel ve sesli kelime kartları.
- **🔢 Numbers (Sayılar 1–10):** Etkileşimli sayma sahnesi ile sayıları görerek ve duyarak öğrenme.
- **👋 Greetings (Kısa Selamlaşmalar):** *Hello!, Bye-bye!, Good morning!, Good night!, Thank you!* gibi temel ifadeler.
- **🌈 Colors & Shapes (Renkler & Şekiller):** Dans eden ve sesli okunan temel renkler ve geometrik şekiller.
- **🎬 Mini Stories (Kısa Animasyonlar):** Saf CSS/SVG animasyonlu ve İngilizce anlatımlı 4 mini hikaye (*Good Morning, Happy Cat, Fast Car, Good Night*).
- **🎨 Coloring Studio (Boyama Atölyesi):** SVG tabanlı boyama şablonları (*Butterfly, Apple, Sun, Car, Rocket, Flower*) ile hem renk adlarını öğrenme hem boyama yapma.
- **🎯 Play & Find (Dinle ve Bul Oyunu):** *Objects*, *Numbers* ve *Colors* modlarında pozitif pekiştirmeli mini oyun ve yıldız ödülleri.
- **⭐ Sticker Book (Çıkartma Koleksiyonu):** Kazanılan yıldızlarla açılan çıkartma albümü.

## 🛡️ Çocuk Güvenliği & Gizlilik

- **%100 Çevrimdışı & Sıfır Dış Bağlantı:** `Content-Security-Policy` ile harici ağ istekleri engellenmiştir; reklam, takip kodu veya harici link içermez.
- **Veri Toplamaz:** Hiçbir kişisel veri toplanmaz; yalnızca ilerleme (yıldız sayısı) ve ayarlar tarayıcının yerel hafızasında (`localStorage`) saklanır.
- **Ebeveyn Kilidi (Parental Gate):** Ses, Türkçe yardımcı etiketler, konuşma hızı, uygulama kurulumu ve ilerleme sıfırlama ayarları basit bir matematik doğrulaması ile korunur.

## 📁 Proje Yapısı

```text
├── index.html      # Uygulama arayüzü ve güvenlik başlıkları
├── styles.css      # Çocuk dostu renkli tema ve CSS animasyonları
├── data.js         # Kelimeler, sayılar, hikayeler ve SVG boyama şablonları
├── app.js          # Web Speech API seslendirme, Web Audio efektleri ve oyun mantığı
├── manifest.json   # PWA uygulama tanımı
├── sw.js           # Çevrimdışı önbellek (Service Worker)
└── icon.svg        # Özel vektör uygulama ikonu
```

## 📱 Kurulum (PWA)

1. Projeyi GitHub Pages (veya herhangi bir `https://` statik sunucu) üzerinden yayınlayın.
2. **iOS (Safari):** Paylaş (`⬆️`) → **"Ana Ekrana Ekle"**
3. **Android / Masaüstü (Chrome / Edge):** Menü → **"Uygulamayı Yükle"**
