import { useState } from 'react';
import KnowledgeGraph from './components/KnowledgeGraph';
import { triplesToGraph } from './utils/sentenceParser';
import { extractWithLLM } from './services/geminiService';
import './App.css';

function App() {
  const [sentence, setSentence] = useState('');
  const [sentences, setSentences] = useState([]);
  const [triples, setTriples] = useState([]);
  const [graphData, setGraphData] = useState({ nodes: [], edges: [] });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAddSentence = async () => {
    if (!sentence.trim()) {
      setError('Lütfen bir metin girin');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Metni cümlelere ayır (. ! ? ile biten cümleler)
      const sentenceList = sentence
        .split(/[.!?]+/)
        .map(s => s.trim())
        .filter(s => s.length > 0);

      // Eğer tek cümle varsa, eski şekilde işle
      if (sentenceList.length === 1) {
        const extractedTriples = await extractWithLLM(sentence);
        
        if (!extractedTriples || extractedTriples.length === 0) {
          setError('Cümleden ilişki çıkarılamadı');
          setLoading(false);
          return;
        }

        const triplesWithIndex = extractedTriples.map(triple => ({
          ...triple,
          sentenceIndex: sentences.length
        }));

        const newSentences = [...sentences, sentence];
        const newTriples = [...triples, ...triplesWithIndex];
        
        setSentences(newSentences);
        setTriples(newTriples);
        
        const graph = triplesToGraph(newTriples);
        setGraphData(graph);
        
        setSentence('');
      } else {
        // Birden fazla cümle varsa, hepsini işle
        let allNewSentences = [...sentences];
        let allNewTriples = [...triples];
        
        for (let i = 0; i < sentenceList.length; i++) {
          const currentSentence = sentenceList[i];
          
          try {
            const extractedTriples = await extractWithLLM(currentSentence);
            
            if (extractedTriples && extractedTriples.length > 0) {
              const triplesWithIndex = extractedTriples.map(triple => ({
                ...triple,
                sentenceIndex: allNewSentences.length
              }));
              
              allNewSentences.push(currentSentence);
              allNewTriples.push(...triplesWithIndex);
            }
          } catch (err) {
            console.error(`Cümle ${i + 1} işlenirken hata:`, err);
          }
        }
        
        setSentences(allNewSentences);
        setTriples(allNewTriples);
        
        if (allNewTriples.length > 0) {
          const graph = triplesToGraph(allNewTriples);
          setGraphData(graph);
        }
        
        setSentence('');
      }
    } catch (err) {
      setError(`Hata: ${err.message}`);
    }
    
    setLoading(false);
  };

  const handleRemoveSentence = (index) => {
    // Bu cümleyi sil
    const newSentences = sentences.filter((_, i) => i !== index);
    
    // Bu cümleye ait triple'ları sil ve index'leri güncelle
    const newTriples = triples
      .filter(triple => triple.sentenceIndex !== index)
      .map(triple => ({
        ...triple,
        // Silinen cümleden sonraki index'leri 1 azalt
        sentenceIndex: triple.sentenceIndex > index 
          ? triple.sentenceIndex - 1 
          : triple.sentenceIndex
      }));
    
    setSentences(newSentences);
    setTriples(newTriples);
    
    if (newTriples.length > 0) {
      const graph = triplesToGraph(newTriples);
      setGraphData(graph);
    } else {
      setGraphData({ nodes: [], edges: [] });
    }
  };

  const handleClearAll = () => {
    setSentences([]);
    setTriples([]);
    setGraphData({ nodes: [], edges: [] });
    setSentence('');
    setError('');
  };

  const examples = [
    'Ali, Ankara\'da yaşayan bir doktor',
    'Einstein was a genius physicist who developed relativity',
    'The red car belongs to my neighbor John',
    'Maria works at Google and lives in California',
    'Smoking causes cancer and heart disease',
    'Ahmet İstanbul\'da bir şirkette mühendis olarak çalışıyor'
  ];

  return (
    <div className="app">
      <header className="header">
        <h1>Knowledge Graph Builder</h1>
        <p>AI ile İlişki Çıkarma</p>
      </header>

      <main className="main">
        <section className="input-section">
          <h2>Cümle veya Paragraf Ekle</h2>
          <div className="input-group">
            <textarea
              value={sentence}
              onChange={(e) => setSentence(e.target.value)}
              placeholder="Bir cümle veya paragraf yazın (Türkçe/İngilizce)..."
              className="sentence-input"
              rows="3"
              disabled={loading}
              style={{ resize: 'vertical', minHeight: '60px' }}
            />
            <button 
              onClick={handleAddSentence} 
              className="add-button"
              disabled={loading}
            >
              {loading ? '🔄 Analiz...' : '➕ Ekle'}
            </button>
            {sentences.length > 0 && (
              <button onClick={handleClearAll} className="clear-button" disabled={loading}>
                🗑️ Temizle
              </button>
            )}
          </div>
          
          {error && <p className="error">{error}</p>}

          <div className="examples">
            <p>Örnek cümleler:</p>
            <div className="example-buttons">
              {examples.map((ex, i) => (
                <button
                  key={i}
                  onClick={() => setSentence(ex)}
                  className="example-button"
                  disabled={loading}
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>
        </section>

        {sentences.length > 0 && (
          <section className="sentences-section">
            <h2>Eklenen Cümleler ({sentences.length})</h2>
            <div className="sentences-list">
              {sentences.map((sent, i) => (
                <div key={i} className="sentence-item">
                  <span className="sentence-number">{i + 1}.</span>
                  <span className="sentence-text">{sent}</span>
                  <span className="triple-count">
                    ({triples.filter(t => t.sentenceIndex === i).length} ilişki)
                  </span>
                  <button 
                    onClick={() => handleRemoveSentence(i)}
                    className="remove-button"
                    disabled={loading}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {triples.length > 0 && (
          <section className="triples-section">
            <h2>Çıkarılan İlişkiler ({triples.length})</h2>
            <div className="triples-list">
              {triples.map((triple, i) => (
                <div key={i} className="triple-item">
                  <span className="sentence-ref">#{triple.sentenceIndex + 1}</span>
                  <span className="subject">{triple.subject}</span>
                  <span className="arrow">→</span>
                  <span className="predicate">{triple.predicate}</span>
                  <span className="arrow">→</span>
                  <span className="object">{triple.object}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {graphData.nodes.length > 0 && (
          <section className="graph-section">
            <h2>Knowledge Graph</h2>
            <p className="graph-info">
              {graphData.nodes.length} entity, {graphData.edges.length} ilişki
            </p>
            <KnowledgeGraph nodes={graphData.nodes} edges={graphData.edges} />
          </section>
        )}
      </main>
    </div>
  );
}

export default App;