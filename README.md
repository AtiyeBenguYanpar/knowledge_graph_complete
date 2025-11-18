# Knowledge Graph Builder

AI destekli bilgi grafiği oluşturma uygulaması. Gemini API kullanarak cümlelerden otomatik olarak ilişkileri çıkarır.

## Özellikler

- 🤖 Gemini AI ile otomatik ilişki çıkarma
- 🌐 Türkçe ve İngilizce destek
- 📊 İnteraktif knowledge graph görselleştirme
- ➕ Çoklu cümle ekleme ve yönetimi
- 🎨 Renkli ve kullanıcı dostu arayüz

## Kurulum

1. Proje dizinine gidin:
```bash
cd knowledge_graph
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

## Çalıştırma

```bash
npm start
```

Uygulama otomatik olarak tarayıcıda açılacaktır: http://localhost:3000

## Kullanım

1. Metin kutusuna bir cümle yazın (Türkçe veya İngilizce)
2. "Ekle" butonuna tıklayın
3. AI cümleden otomatik olarak ilişkileri çıkarır
4. Knowledge graph görselleştirilir
5. İstediğiniz kadar cümle ekleyebilirsiniz

## Örnek Cümleler

- Ali, Ankara'da yaşayan bir doktor
- Einstein was a genius physicist who developed relativity
- The red car belongs to my neighbor John
- Maria works at Google and lives in California

## Teknolojiler

- React 18
- ReactFlow (graph görselleştirme)
- Gemini AI API
- CSS3

## API Anahtarı

Proje şu anda kod içinde gömülü bir Gemini API anahtarı kullanmaktadır. Üretim ortamında bu anahtarı `.env` dosyasına taşımanız önerilir:

1. `.env` dosyası oluşturun:
```
REACT_APP_GEMINI_API_KEY=your_api_key_here
```

2. `geminiService.js` dosyasında anahtarı güncelleyin:
```javascript
const API_KEY = process.env.REACT_APP_GEMINI_API_KEY;
```

## Lisans

MIT
