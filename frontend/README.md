# COGNITRIX — AI Knowledge Discovery Engine

<p align="center">

  **Transform Documents into Discoverable Knowledge**

  An AI-powered knowledge discovery platform that analyzes documents, extracts meaningful concepts, enables semantic search, and builds knowledge graphs.

</p>

---

## Overview

**COGNITRIX** is an intelligent document analysis and knowledge discovery platform designed to help users extract useful information from large collections of documents.

Instead of simply storing documents, COGNITRIX uses Natural Language Processing (NLP), machine learning, and semantic search to discover relationships between concepts and organize information into meaningful knowledge.

## Key Features

- **Document Upload** — Upload PDF, DOCX, and TXT documents.
- **AI Document Analysis** — Extract important entities and concepts from documents.
- **Semantic Search** — Search documents based on meaning and context rather than exact keyword matches.
- **Knowledge Graph Generation** — Discover connections and relationships between extracted concepts.
- **Enterprise Analytics Dashboard** — Visualize document statistics, knowledge distribution, and important concepts.
- **REST API** — Access core functionality through FastAPI endpoints.
- **Responsive Interface** — Modern React-based dashboard.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Development Server | Vite |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| NLP | Sentence Transformers |
| Embedding Model | all-MiniLM-L6-v2 |
| Machine Learning | Scikit-learn |
| Knowledge Graph | NetworkX |
| Document Processing | PyMuPDF, python-docx |
| Data Visualization | Recharts |
| HTTP Client | Axios |

## Project Architecture

```text
COGNITRIX/
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── api/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── ...
│   │
│   ├── uploads/
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── Analytics.jsx
│   │   ├── Analytics.css
│   │   └── ...
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

Install the following:

- Python 3.10 or later
- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/sinchupavisinchana-rgb/COGNITRIX.git
cd COGNITRIX
```

### 2. Backend Setup

Open a terminal:

```powershell
cd backend

python -m venv .venv

.\.venv\Scripts\Activate.ps1

pip install -r requirements.txt
```

### 3. Database Configuration

Create a PostgreSQL database named:

```sql
CREATE DATABASE cognitrix_db;
```

Create a `.env` file inside the `backend` folder and configure your database connection:

```env
DATABASE_URL=postgresql+psycopg://YOUR_USERNAME:YOUR_PASSWORD@localhost:5432/cognitrix_db
```

Replace the username and password with your local PostgreSQL credentials.

**Never upload your `.env` file or database credentials to GitHub.**

### 4. Start the Backend

From the `backend` directory:

```powershell
python -m uvicorn app.main:app --reload
```

Backend:

`http://127.0.0.1:8000`

API Documentation:

`http://127.0.0.1:8000/docs`

### 5. Frontend Setup

Open another terminal:

```powershell
cd frontend

npm install

npm run dev
```

Frontend:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check application and database health |
| POST | `/api/v1/documents/upload` | Upload a document |
| POST | `/api/v1/documents/{document_id}/analyze` | Analyze a document |
| GET | `/api/v1/documents/{document_id}/graph` | Generate or retrieve its knowledge graph |
| GET | `/api/v1/documents/search` | Perform semantic document search |

## How It Works

1. **Upload:** Users upload documents through the dashboard.
2. **Processing:** The backend extracts text from supported document formats.
3. **Analysis:** NLP techniques identify important concepts and entities.
4. **Semantic Understanding:** Sentence Transformer embeddings represent document meaning.
5. **Knowledge Discovery:** The platform identifies relationships between concepts.
6. **Visualization:** Analytics charts present extracted knowledge and document insights.
7. **Search:** Users retrieve relevant information through semantic search.

## Current Project Scope

COGNITRIX currently provides document uploading, NLP-based analysis, semantic search, knowledge graph generation, and session-based analytics.

Historical analytics, persistent activity tracking, and advanced interactive graph exploration can be developed as future enhancements.

## Future Enhancements

- Multi-document knowledge discovery
- Advanced interactive knowledge graph visualization
- AI-powered question answering
- Document summarization
- User authentication and role management
- Historical analytics and activity tracking
- Exportable knowledge reports
- Advanced relationship detection

## Contribution

Contributions, suggestions, and improvements are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Implement your changes.
4. Submit a pull request.

## Author

**COGNITRIX Development Project**

GitHub: [sinchupavisinchana-rgb](https://github.com/sinchupavisinchana-rgb)

---

<p align="center">

  **COGNITRIX — Discover Knowledge. Connect Ideas. Think Beyond Documents.**

</p>