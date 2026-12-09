# Keçi Kaçtı!

Tarayıcıda oynanan 3D koridor platform oyunu. Bölüm haritasında şimdilik Köy, Pazar ve Teyzenin evi oynanıyor. Simit ve yıldız topla, amcanın saklı eşyalarını bul, peynirden, teyzeden ve süpürgeden kaç.

Oyna: https://ulucmertdogan.github.io/Keci-Kacti/

## iPhone ana ekranına ekleme

Adresi Safari'de aç, Paylaş düğmesine dokun, "Ana Ekrana Ekle"yi seç.

## Dosyalar

- `index.html`: arayüz ve stiller
- `src/main.js`: harita, ilerleme kaydı, bölüm geçişleri
- `src/harita.js`: haritanın çizimi
- `src/motor.js`: oyun motoru, karakterler, sesler
- `src/bolum1.js`, `src/bolum2.js`, `src/bolum3.js`: bölümlerin yerleşimi
- `game.js`: derlenmiş kod, elle düzenlenmez. Derledikten sonra `index.html` içindeki `?v=` değerini değiştir ki telefonlar yeni sürümü alsın.
- `test/bolum_testi.py`: bölümlerin bitirilebildiğini ve bütün simitlerin alınabildiğini kontrol eder
- `test/tam_test.py`: harita, kayıt, engeller, kayıt noktaları ve ekran boyutları dahil komple test

## Geliştirme

```
npm install
npm run build
```
