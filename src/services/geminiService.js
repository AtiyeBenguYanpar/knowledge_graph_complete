const API_KEY = 'AIzaSyBqnH7JyQC3kM7xbDGaGJxfXDeED6SpMtM';
const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

/**
 * Gemini API'ye cümle gönderip DETAYLI ilişkileri çıkarır
 */
export async function extractWithLLM(sentence) {
  const prompt = `
Aşağıdaki metinden TÜM entity'leri (varlıkları) ve aralarındaki DETAYLI ilişkileri çıkar.

Metin: "${sentence}"

KURALLAR:
1. Her ilişkiyi ayrı bir obje olarak döndür
2. Birden fazla ilişki varsa hepsini bul
3. Özellikleri (properties) de çıkar (yaş, renk, meslek, vb.)
4. Zaman bilgisi varsa ekle
5. Konum bilgisi varsa ekle
6. Sadece JSON array döndür, başka bir şey yazma
7. Türkçe veya İngilizce metin olabilir

ÇIKARILACAK BİLGİLER:
- subject: Ana varlık
- predicate: İlişki tipi
- object: Hedef varlık
- properties: Ekstra özellikler (opsiyonel)
  * type: Entity tipi (person, place, organization, concept, vb.)
  * time: Zaman bilgisi (varsa)
  * location: Konum bilgisi (varsa)
  * attribute: Nitelik (yaş, renk, meslek, vb.)
  * confidence: Güven skoru (high/medium/low)

Örnek çıktı formatı:
[
  {
    "subject": "Ali",
    "predicate": "is_a",
    "object": "doctor",
    "properties": {
      "type": "person",
      "attribute": "profession"
    }
  },
  {
    "subject": "Ali",
    "predicate": "lives_in",
    "object": "Ankara",
    "properties": {
      "type": "location",
      "location": "Turkey"
    }
  },
  {
    "subject": "Ali",
    "predicate": "age",
    "object": "35",
    "properties": {
      "type": "attribute",
      "attribute": "numeric"
    }
  }
]

Yaygın predicate tipleri:
- is_a (sınıflandırma)
- has (sahiplik)
- has_property (özellik)
- lives_in (yaşadığı yer)
- works_at (çalıştığı yer)
- works_as (meslek)
- born_in (doğum yeri)
- born_on (doğum tarihi)
- knows (bilgi/tanıma)
- loves/likes/hates (duygular)
- created/owns (sahiplik/yaratım)
- married_to (evlilik)
- part_of (parça-bütün)
- causes (neden-sonuç)
- located_in (konum)
- happened_on (tarih)
- age (yaş)
- color (renk)
- size (boyut)
- quantity (miktar)
- studies (eğitim)
- teaches (öğretim)
- related_to (ilişkili)

ÖRNEK 1:
Girdi: "Ali 35 yaşında Ankara'da yaşayan bir doktor"
Çıktı:
[
  {"subject": "Ali", "predicate": "age", "object": "35", "properties": {"type": "person", "attribute": "numeric"}},
  {"subject": "Ali", "predicate": "lives_in", "object": "Ankara", "properties": {"type": "location"}},
  {"subject": "Ali", "predicate": "is_a", "object": "doktor", "properties": {"type": "person", "attribute": "profession"}}
]

ÖRNEK 2:
Girdi: "Google 1998'de California'da kuruldu"
Çıktı:
[
  {"subject": "Google", "predicate": "founded_on", "object": "1998", "properties": {"type": "organization", "time": "1998"}},
  {"subject": "Google", "predicate": "located_in", "object": "California", "properties": {"type": "location"}}
]

ÖRNEK 3:
Girdi: "Einstein 1879'da Almanya'da doğdu ve fizik alanında çalıştı"
Çıktı:
[
  {"subject": "Einstein", "predicate": "born_on", "object": "1879", "properties": {"type": "person", "time": "1879"}},
  {"subject": "Einstein", "predicate": "born_in", "object": "Almanya", "properties": {"type": "location"}},
  {"subject": "Einstein", "predicate": "works_in", "object": "fizik", "properties": {"type": "person", "attribute": "field"}}
]

Şimdi yukarıdaki metni analiz et ve SADECE JSON array döndür (başka açıklama yazma):
`;

  try {
    const response = await fetch(`${API_URL}?key=${API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.2,  // Daha tutarlı sonuçlar için düşük temperature
          topP: 0.8,
          topK: 40,
          maxOutputTokens: 2048,
        }
      })
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    
    // Gemini'nin cevabını al
    const textResponse = data.candidates[0].content.parts[0].text;
    
    // JSON'ı parse et (bazen markdown içinde gelir)
    const jsonMatch = textResponse.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      throw new Error('JSON bulunamadı');
    }
    
    const triples = JSON.parse(jsonMatch[0]);
    
    // Her triple'a patternType ekle ve validate et
    return triples.map(triple => ({
      subject: triple.subject || 'Unknown',
      predicate: triple.predicate || 'related_to',
      object: triple.object || 'Unknown',
      patternType: triple.predicate || 'related_to',
      properties: triple.properties || {},
      // Ekstra metadata
      metadata: {
        extractedAt: new Date().toISOString(),
        confidence: triple.properties?.confidence || 'medium'
      }
    }));
    
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw error;
  }
}

/**
 * Toplu metinler için optimize edilmiş versiyon
 */
export async function extractBulkWithLLM(sentences) {
  const prompt = `
Aşağıdaki cümlelerin HER BİRİNDEN ayrı ayrı ilişkileri çıkar:

${sentences.map((s, i) => `${i + 1}. "${s}"`).join('\n')}

AYNI KURALLARI UYGULA ve her cümle için ayrı bir array oluştur.
Sonuç formatı:
{
  "results": [
    {
      "sentenceIndex": 0,
      "sentence": "...",
      "triples": [...]
    },
    ...
  ]
}
`;

  // İmplementasyon benzer şekilde...
}

/**
 * İlişki tiplerini kategorilere ayırma
 */
export function categorizeRelation(predicate) {
  const categories = {
    identity: ['is_a', 'is', 'works_as'],
    location: ['lives_in', 'located_in', 'born_in', 'works_at'],
    temporal: ['born_on', 'founded_on', 'happened_on', 'died_on'],
    relationship: ['married_to', 'knows', 'related_to', 'friend_of'],
    attribute: ['age', 'color', 'size', 'quantity', 'has_property'],
    action: ['created', 'owns', 'teaches', 'studies', 'uses'],
    emotion: ['loves', 'likes', 'hates', 'prefers'],
    causation: ['causes', 'results_in', 'leads_to']
  };

  for (const [category, predicates] of Object.entries(categories)) {
    if (predicates.includes(predicate)) {
      return category;
    }
  }
  
  return 'other';
}