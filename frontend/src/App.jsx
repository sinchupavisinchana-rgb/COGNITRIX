
import { useState } from "react";
import axios from "axios";

import {
  BrainCircuit, LayoutDashboard, FileText, Search,
  Network, UploadCloud, Sparkles, Activity,
  Bell, ArrowUpRight, CheckCircle2,
  AlertCircle, Loader2, X
} from "lucide-react";

import Analytics from "./Analytics";
import "./App.css";

const API = "http://127.0.0.1:8000";

export default function App() {
  const [active, setActive] = useState("Overview");
  const [file, setFile] = useState(null);
  const [documentId, setDocumentId] = useState("");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [analysis, setAnalysis] = useState(null);
  const [graph, setGraph] = useState(null);
  const [searchCount, setSearchCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const navItems = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "Documents", icon: FileText },
    { name: "AI Search", icon: Search },
    { name: "Knowledge Graph", icon: Network },
    { name: "Analytics", icon: Activity }
  ];

  const notifyError = (err) => {
    setError(
      err.response?.data?.detail ||
      "Something went wrong. Check that the backend is running."
    );
    setMessage("");
  };

  async function uploadDocument() {
    if (!file) {
      setError("Please select a PDF, DOCX, or TXT file.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const form = new FormData();
      form.append("file", file);

      const response = await axios.post(
        `${API}/api/v1/documents/upload`,
        form
      );

      setDocumentId(response.data.document_id);
      setMessage(`Successfully uploaded ${response.data.filename}`);
      setFile(null);
    } catch (err) {
      notifyError(err);
    } finally {
      setLoading(false);
    }
  }

  async function searchDocuments(e) {
    e.preventDefault();

    if (!query.trim()) return;

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await axios.get(
        `${API}/api/v1/documents/search`,
        { params: { q: query, top_k: 5 } }
      );

      setResults(response.data.results || []);
      setSearchCount(count => count + 1);
      setMessage(`Found ${response.data.total_results} relevant results.`);
    } catch (err) {
      notifyError(err);
    } finally {
      setLoading(false);
    }
  }

  async function analyzeDocument() {
    if (!documentId) {
      setError("Upload a document first.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        `${API}/api/v1/documents/${documentId}/analyze`
      );

      setAnalysis(response.data.analysis);
      setActive("Documents");
      setMessage("Document analysis completed successfully.");
    } catch (err) {
      notifyError(err);
    } finally {
      setLoading(false);
    }
  }

  async function generateGraph() {
    if (!documentId) {
      setError("Upload a document first.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await axios.get(
        `${API}/api/v1/documents/${documentId}/graph`
      );

      setGraph(response.data.knowledge_graph);
      setActive("Knowledge Graph");
      setMessage("Knowledge graph generated successfully.");
    } catch (err) {
      notifyError(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-shell">

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <BrainCircuit size={25} />
          </div>

          <div>
            <h2>COGNITRIX</h2>
            <span>KNOWLEDGE INTELLIGENCE</span>
          </div>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav>
          {navItems.map(({ name, icon: Icon }) => (
            <button
              key={name}
              className={`nav-item ${active === name ? "active" : ""}`}
              onClick={() => setActive(name)}
            >
              <Icon size={19} />
              <span>{name}</span>

              {active === name && (
                <span className="nav-indicator" />
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="ai-status">
            <span className="status-dot" />
            <div>
              <strong>AI Engine Online</strong>
              <small>All systems operational</small>
            </div>
          </div>

          <div className="profile">
            <div className="avatar">C</div>
            <div>
              <strong>COGNITRIX USER</strong>
              <small>Knowledge Explorer</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-area">

        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> {active}
          </div>

          <div className="top-actions">
            <span className="online-pill">
              <span className="status-dot" />
              System Online
            </span>

            <button className="icon-button" aria-label="Notifications">
              <Bell size={19} />
            </button>

            <div className="top-avatar">C</div>
          </div>
        </header>

        <section className="page-content">

          <div className="welcome-row">
            <div>
              <div className="eyebrow">
                <Sparkles size={14} />
                INTELLIGENT KNOWLEDGE DISCOVERY
              </div>

              <h1>
                {active === "Overview"
                  ? "Discover the power of your knowledge."
                  : active}
              </h1>

              <p className="subtitle">
                {active === "Overview"
                  ? "Transform documents into connected, searchable intelligence."
                  : "Explore your information with the COGNITRIX AI engine."}
              </p>
            </div>

            <div className="date-chip">
              <Activity size={16} />
              LIVE WORKSPACE
            </div>
          </div>

          {message && (
            <div className="notice success">
              <CheckCircle2 size={17} />
              {message}
              <button onClick={() => setMessage("")}>
                <X size={16} />
              </button>
            </div>
          )}

          {error && (
            <div className="notice error">
              <AlertCircle size={17} />
              {error}
              <button onClick={() => setError("")}>
                <X size={16} />
              </button>
            </div>
          )}

          {active === "Overview" && (
            <>
              <div className="stats-grid">
                <Stat
                  icon={FileText}
                  label="Document Workspace"
                  value={documentId ? "1" : "0"}
                  detail="Uploaded in this session"
                />

                <Stat
                  icon={Network}
                  label="Knowledge Nodes"
                  value={graph?.statistics?.total_nodes ?? "—"}
                  detail="From generated graph"
                />

                <Stat
                  icon={Search}
                  label="Search Results"
                  value={results.length}
                  detail="Latest AI search"
                />

                <Stat
                  icon={Activity}
                  label="AI Engine"
                  value="ACTIVE"
                  detail="Semantic intelligence"
                />
              </div>

              <div className="content-grid">

                <section className="panel upload-panel">
                  <div className="panel-heading">
                    <div>
                      <span className="panel-kicker">
                        DOCUMENT INTELLIGENCE
                      </span>
                      <h3>Upload your knowledge</h3>
                    </div>

                    <div className="heading-icon">
                      <UploadCloud size={21} />
                    </div>
                  </div>

                  <label className="drop-zone">
                    <input
                      type="file"
                      accept=".pdf,.docx,.txt"
                      onChange={(e) =>
                        setFile(e.target.files[0] || null)
                      }
                    />

                    <div className="upload-symbol">
                      <UploadCloud size={27} />
                    </div>

                    <strong>
                      {file
                        ? file.name
                        : "Choose a document to upload"}
                    </strong>

                    <span>PDF, DOCX or TXT · Maximum 20 MB</span>
                    <span className="browse-text">Browse files</span>
                  </label>

                  <button
                    className="primary-button full-button"
                    onClick={uploadDocument}
                    disabled={loading}
                  >
                    {loading
                      ? <Loader2 className="spin" size={18} />
                      : <UploadCloud size={18} />}

                    Upload Document
                  </button>

                  {documentId && (
                    <div className="document-id">
                      Document ID: {documentId.slice(0, 18)}...
                    </div>
                  )}
                </section>

                <section className="panel actions-panel">
                  <span className="panel-kicker">
                    AI CAPABILITIES
                  </span>

                  <h3>Explore your intelligence</h3>

                  <p>
                    Choose an operation to extract insights and
                    discover relationships in your documents.
                  </p>

                  <button
                    className="action-card"
                    onClick={analyzeDocument}
                  >
                    <div className="action-icon purple">
                      <Sparkles size={20} />
                    </div>

                    <div>
                      <strong>Analyze Document</strong>
                      <small>Extract entities and key concepts</small>
                    </div>

                    <ArrowUpRight size={18} />
                  </button>

                  <button
                    className="action-card"
                    onClick={generateGraph}
                  >
                    <div className="action-icon blue">
                      <Network size={20} />
                    </div>

                    <div>
                      <strong>Generate Knowledge Graph</strong>
                      <small>Explore connected concepts</small>
                    </div>

                    <ArrowUpRight size={18} />
                  </button>
                </section>
              </div>

              <section className="panel search-panel">
                <div className="panel-heading">
                  <div>
                    <span className="panel-kicker">
                      SEMANTIC INTELLIGENCE
                    </span>
                    <h3>Ask your knowledge base</h3>
                  </div>

                  <div className="heading-icon">
                    <Search size={21} />
                  </div>
                </div>

                <form
                  className="search-form"
                  onSubmit={searchDocuments}
                >
                  <Search size={20} />

                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Ask a question about your uploaded documents..."
                  />

                  <button
                    className="primary-button"
                    disabled={loading}
                  >
                    {loading ? "Searching..." : "Search with AI"}
                  </button>
                </form>

                <SearchResults results={results} />
              </section>
            </>
          )}

          {active === "Documents" && (
            <section className="panel detail-panel">
              <span className="panel-kicker">
                DOCUMENT ANALYSIS
              </span>

              <h3>Extracted knowledge</h3>

              {!analysis ? (
                <p className="empty-state">
                  Upload a document from Overview and select Analyze
                  Document to see extracted entities and concepts here.
                </p>
              ) : (
                <>
                  <div className="stats-grid compact">
                    <Stat
                      label="Entities"
                      value={analysis.entity_count}
                      icon={BrainCircuit}
                    />

                    <Stat
                      label="Concepts"
                      value={analysis.concept_count}
                      icon={Sparkles}
                    />
                  </div>

                  <h4>Recognized entities</h4>

                  <div className="tag-list">
                    {analysis.entities?.map((item, i) => (
                      <span className="tag" key={i}>
                        {item}
                      </span>
                    ))}
                  </div>

                  <h4>Key concepts</h4>

                  <div className="concept-list">
                    {analysis.concepts?.map((item, i) => (
                      <div className="concept-row" key={i}>
                        <strong>{item.concept}</strong>
                        <span>
                          {(item.importance * 100).toFixed(1)}%
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </section>
          )}

          {active === "AI Search" && (
            <section className="panel detail-panel">
              <span className="panel-kicker">
                MEANING-BASED RETRIEVAL
              </span>

              <h3>Search across your knowledge</h3>

              <form
                className="search-form"
                onSubmit={searchDocuments}
              >
                <Search size={20} />

                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Enter your question..."
                />

                <button
                  className="primary-button"
                  disabled={loading}
                >
                  {loading ? "Searching..." : "Search"}
                </button>
              </form>

              <SearchResults results={results} />
            </section>
          )}

          {active === "Knowledge Graph" && (
            <section className="panel detail-panel">
              <span className="panel-kicker">
                CONNECTED INTELLIGENCE
              </span>

              <h3>Knowledge graph explorer</h3>

              {!graph ? (
                <p className="empty-state">
                  Upload a document and generate a knowledge graph
                  to explore concept relationships here.
                </p>
              ) : (
                <>
                  <div className="stats-grid compact">
                    <Stat
                      label="Nodes"
                      value={graph.statistics.total_nodes}
                      icon={BrainCircuit}
                    />

                    <Stat
                      label="Relationships"
                      value={graph.statistics.total_relationships}
                      icon={Network}
                    />
                  </div>

                  <div className="graph-list">
                    {graph.nodes?.map((node) => (
                      <div className="graph-node" key={node.id}>
                        <span className="node-dot" />
                        {node.label}

                        <small>
                          {(node.importance * 100).toFixed(1)}%
                        </small>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </section>
          )}

          {active === "Analytics" && (
            <Analytics
              documentCount={documentId ? 1 : 0}
              analysis={analysis}
              graph={graph}
              searchCount={searchCount}
            />
          )}

          <footer>
            © 2026 COGNITRIX
            <span>AI-POWERED KNOWLEDGE DISCOVERY ENGINE</span>
          </footer>

        </section>
      </main>
    </div>
  );
}

function Stat({ icon: Icon, label, value, detail }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{label}</span>

        <div className="stat-icon">
          <Icon size={19} />
        </div>
      </div>

      <strong className="stat-value">{value}</strong>
      <small>{detail || "Live workspace metric"}</small>
    </div>
  );
}

function SearchResults({ results }) {
  if (!results.length) {
    return (
      <div className="empty-search">
        Your semantic search results will appear here.
      </div>
    );
  }

  return (
    <div className="results-list">
      {results.map((item, i) => (
        <article
          className="result-item"
          key={`${item.filename}-${item.chunk_index}-${i}`}
        >
          <div className="result-meta">
            <strong>
              <FileText size={15} />
              {item.filename}
            </strong>

            <span>
              Relevance {(item.relevance_score * 100).toFixed(1)}%
            </span>
          </div>

          <p>{item.content}</p>
        </article>
      ))}
    </div>
  );
}
