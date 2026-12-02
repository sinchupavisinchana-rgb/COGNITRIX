

from pathlib import Path

from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity

from app.services.document_processor import extract_text


UPLOAD_DIR = Path("uploads")
MODEL_NAME = "all-MiniLM-L6-v2"

_model = None


def get_model():
    global _model

    if _model is None:
        print("Loading COGNITRIX semantic AI model...")
        _model = SentenceTransformer(MODEL_NAME)
        print("Semantic AI model loaded successfully.")

    return _model


def split_into_chunks(text: str, chunk_size: int = 500) -> list:
    words = text.split()

    return [
        " ".join(words[i:i + chunk_size])
        for i in range(0, len(words), chunk_size)
        if words[i:i + chunk_size]
    ]


def semantic_search(query: str, top_k: int = 5) -> dict:
    if not query or not query.strip():
        raise ValueError("Search query cannot be empty.")

    documents = []

    for file_path in UPLOAD_DIR.iterdir():
        if file_path.suffix.lower() not in {".pdf", ".docx", ".txt"}:
            continue

        try:
            text = extract_text(str(file_path))

            for index, chunk in enumerate(split_into_chunks(text)):
                documents.append({
                    "filename": file_path.name,
                    "chunk_index": index,
                    "content": chunk
                })

        except Exception as error:
            print(f"Skipping {file_path.name}: {error}")

    if not documents:
        return {
            "query": query,
            "results": [],
            "total_results": 0,
            "status": "no_documents_found"
        }

    model = get_model()

    query_vector = model.encode([query])
    document_vectors = model.encode(
        [item["content"] for item in documents]
    )

    scores = cosine_similarity(
        query_vector,
        document_vectors
    )[0]

    top_k = max(1, min(top_k, len(documents)))
    ranked_indices = scores.argsort()[::-1][:top_k]

    results = []

    for index in ranked_indices:
        item = documents[index]

        results.append({
            "filename": item["filename"],
            "chunk_index": item["chunk_index"],
            "relevance_score": round(float(scores[index]), 4),
            "content": item["content"]
        })

    return {
        "query": query,
        "results": results,
        "total_results": len(results),
        "status": "search_completed"
    }

