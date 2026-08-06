# 🧠 Knowledge Graph Builder

An AI-powered web application that automatically extracts entities and relationships from natural language text and visualizes them as an interactive knowledge graph. The application leverages Google's Gemini API to transform unstructured text into meaningful graph representations.

## ✨ Features

- 🤖 AI-powered entity and relationship extraction using Gemini API
- 🌍 Supports both Turkish and English text
- 📊 Interactive knowledge graph visualization
- ➕ Add and manage multiple text inputs
- 🎨 Modern and responsive user interface
- ⚡ Real-time graph generation

## 📸 Preview

> Screenshots will be added soon.

## 🛠️ Tech Stack

- React 18
- JavaScript (ES6+)
- React Flow
- Google Gemini API
- HTML5
- CSS3

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/AtiyeBenguYanpar/knowledge_graph_complete.git
```

Navigate to the project directory:

```bash
cd knowledge_graph_complete
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root:

```env
REACT_APP_GEMINI_API_KEY=YOUR_API_KEY
```

Start the development server:

```bash
npm start
```

The application will be available at:

```
http://localhost:3000
```

---

## 💡 How It Works

1. Enter a sentence in Turkish or English.
2. Submit the text.
3. Gemini AI extracts entities and relationships.
4. The extracted data is converted into a knowledge graph.
5. The graph is displayed interactively using React Flow.

## 📝 Example Inputs

- Ali is a doctor living in Ankara.
- Einstein developed the theory of relativity.
- Maria works at Google and lives in California.
- İstanbul is the largest city in Türkiye.

## 📂 Project Structure

```
knowledge_graph_complete/
│
├── public/
├── src/
│   ├── components/
│   ├── services/
│   ├── styles/
│   └── App.js
│
├── package.json
└── README.md
```

## 🔒 Environment Variables

This project uses the Google Gemini API.

Create a `.env` file and add your API key:

```env
REACT_APP_GEMINI_API_KEY=YOUR_API_KEY
```

Do **not** commit your API key to GitHub.

## 🔮 Future Improvements

- PDF and document import
- Knowledge graph export (PNG, SVG, JSON)
- Graph editing tools
- User authentication
- Graph persistence with database support
- Advanced relationship filtering

## 👩‍💻 Author

**Atiye Bengü Yanpar**

Computer Engineer | Junior .NET Developer

GitHub: https://github.com/AtiyeBenguYanpar


