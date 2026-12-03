# 🎓 Multi-Source AI Learning Assistant

An AI-powered learning platform that enables users to learn from multiple knowledge sources including YouTube videos and PDF documents through conversational question-answering.

The application uses Retrieval-Augmented Generation (RAG) to retrieve relevant information from source materials and generate grounded responses with citations.

---

# 🚀 Features

## Knowledge Sources

✅ YouTube Videos

✅ PDF Documents

✅ Multi-Source Learning Workspaces

---

## AI Capabilities

✅ Retrieval-Augmented Generation (RAG)

✅ Semantic Search

✅ Hybrid Retrieval (FAISS + BM25)

✅ Source Citations

✅ Timestamp Navigation

✅ Metadata-Based Filtering

✅ Conversational Learning Experience

---

## Source Citations

The system provides source attribution for every response:

### YouTube

- Video Timestamp
- Direct Navigation to Source Timestamp

### PDF

- Source Document
- Page Number Reference

---

# 🏗 Architecture

```text
                    User Question
                           │
                           ▼
                  Hybrid Retriever
                           │
            ┌──────────────┴──────────────┐
            │                             │
            ▼                             ▼
        BM25 Search                 FAISS Search
      (Keyword Match)          (Semantic Similarity)
            │                             │
            └──────────────┬──────────────┘
                           ▼
                  Retrieved Chunks
                           │
                           ▼
                    Metadata Filter
                           │
                           ▼
                      Llama 3.2
                           │
                           ▼
                     Final Answer
                           │
                           ▼
                      Citations
```

---

# 🧠 RAG Pipeline

```text
PDF / YouTube
        │
        ▼
Document Processing
        │
        ▼
Chunking
        │
        ▼
Embedding Generation
        │
        ▼
Vector Store (FAISS)
        │
        ▼
Retriever
        │
        ▼
Relevant Context
        │
        ▼
LLM (Llama 3.2)
        │
        ▼
Grounded Response
```

---

# ⚙️ Technology Stack

## Frontend

- React
- Bootstrap
- Axios

## Backend

- FastAPI
- Python
- Pydantic

## AI Stack

- LangChain
- Ollama
- Llama 3.2
- Nomic Embed Text
- FAISS
- BM25 Retriever

---

# 📚 Supported Learning Sources

| Source Type | Supported |
|-------------|-----------|
| YouTube Videos | ✅ |
| PDF Documents | ✅ |
| Word Documents | ❌ |
| Images | ❌ |

---

# 🔍 Hybrid Retrieval

The application combines:

### BM25

Best for:

- Exact keywords
- Technical terms
- Explicit concepts

Examples:

```text
FAISS
Chunking
Embeddings
RAG Patterns
```

### FAISS

Best for:

- Semantic similarity
- Related concepts
- Natural language questions

Examples:

```text
How do we find relevant document sections?

How are documents prepared before retrieval?
```

### Hybrid Search

Combines both approaches to improve retrieval quality and answer relevance.

---

# 📸 Screenshots

## Workspace Dashboard

screenshots/home.jpeg

---

## Chat Interface

(Add Screenshot)

---

## PDF Source Citation

screenshots/pdf-citation.png

---

## YouTube Timestamp Citation

screenshots/video-citation.png

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/pinkiatoliya/multi-source-ai-learning-assistant.git
```

---

## Backend Setup

```bash
cd backend

python -m venv venv
```

Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run API:

```bash
uvicorn main:app --reload
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

## Ollama Setup

Install Ollama

```bash
ollama pull llama3.2
```

Embedding Model

```bash
ollama pull nomic-embed-text
```

---

# 📂 Project Structure

```text
backend/
│
├── routers/
├── services/
├── models/
│
├── main.py
├── config.py
└── requirements.txt

frontend/
│
├── src/
├── services/
└── components/
```

---

# 🎯 Key Learning Outcomes

This project demonstrates:

- Retrieval-Augmented Generation (RAG)
- Chunking Strategies
- Embeddings
- Vector Databases
- Semantic Search
- Hybrid Retrieval
- Citation-Based AI Systems
- Multi-Source Knowledge Retrieval
- React + FastAPI Architecture

---

# 🔮 Future Enhancements

- LangGraph Integration
- Agentic Workflows
- MCP Support
- Multi-Document Reasoning
- Web Search Integration
- Personalized Learning Paths

---

# 👨‍💻 Author

Built as part of a hands-on AI Engineering journey focused on:

- Generative AI
- RAG Systems
- AI Application Development
- Production-Ready Knowledge Retrieval