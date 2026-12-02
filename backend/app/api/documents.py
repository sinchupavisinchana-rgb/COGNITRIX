
from pathlib import Path
from uuid import uuid4, UUID

from fastapi import APIRouter, UploadFile, File, HTTPException

from app.services.document_processor import extract_text
from app.services.knowledge_extractor import analyze_document
from app.services.knowledge_graph import build_knowledge_graph
from app.services.semantic_search import semantic_search


router = APIRouter(
    prefix="/api/v1/documents",
    tags=["Documents"]
)

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

ALLOWED_EXTENSIONS = {".pdf", ".docx", ".txt"}
MAX_FILE_SIZE = 20 * 1024 * 1024


def get_document_path(document_id: str) -> Path:
    try:
        valid_id = str(UUID(document_id))
    except ValueError:
        raise HTTPException(
            status_code=400,
            detail="Invalid document ID."
        )

    matching_files = list(UPLOAD_DIR.glob(f"{valid_id}.*"))

    if not matching_files:
        raise HTTPException(
            status_code=404,
            detail="Document not found."
        )

    return matching_files[0]


# 1. UPLOAD DOCUMENT
@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    extension = Path(file.filename or "").suffix.lower()

    if extension not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail="Only PDF, DOCX, and TXT files are supported."
        )

    document_id = str(uuid4())
    safe_filename = f"{document_id}{extension}"
    file_path = UPLOAD_DIR / safe_filename

    try:
        content = await file.read(MAX_FILE_SIZE + 1)

        if not content:
            raise HTTPException(
                status_code=400,
                detail="The uploaded file is empty."
            )

        if len(content) > MAX_FILE_SIZE:
            raise HTTPException(
                status_code=413,
                detail="Maximum file size is 20 MB."
            )

        file_path.write_bytes(content)
        extracted_text = extract_text(str(file_path))

        return {
            "document_id": document_id,
            "filename": file.filename,
            "stored_as": safe_filename,
            "file_type": extension,
            "size_bytes": len(content),
            "characters_extracted": len(extracted_text),
            "text_preview": extracted_text[:500],
            "status": "processed"
        }

    except HTTPException:
        file_path.unlink(missing_ok=True)
        raise

    except Exception as error:
        file_path.unlink(missing_ok=True)
        raise HTTPException(
            status_code=422,
            detail=f"Document processing failed: {str(error)}"
        )

    finally:
        await file.close()


# 2. ANALYZE DOCUMENT
@router.post("/{document_id}/analyze")
def analyze_uploaded_document(document_id: str):
    file_path = get_document_path(document_id)

    try:
        extracted_text = extract_text(str(file_path))
        results = analyze_document(extracted_text)

        return {
            "document_id": document_id,
            "filename": file_path.name,
            "analysis": results
        }

    except Exception as error:
        raise HTTPException(
            status_code=422,
            detail=f"Analysis failed: {str(error)}"
        )


# 3. GENERATE KNOWLEDGE GRAPH
@router.get("/{document_id}/graph")
def get_knowledge_graph(document_id: str):
    file_path = get_document_path(document_id)

    try:
        extracted_text = extract_text(str(file_path))
        analysis = analyze_document(extracted_text)

        graph = build_knowledge_graph(
            extracted_text,
            analysis
        )

        return {
            "document_id": document_id,
            "filename": file_path.name,
            "knowledge_graph": graph
        }

    except Exception as error:
        raise HTTPException(
            status_code=422,
            detail=f"Knowledge graph generation failed: {str(error)}"
        )


# 4. AI SEMANTIC SEARCH
@router.get("/search")
def search_documents(q: str, top_k: int = 5):
    try:
        if not q.strip():
            raise HTTPException(
                status_code=400,
                detail="Search query cannot be empty."
            )

        if top_k < 1 or top_k > 20:
            raise HTTPException(
                status_code=400,
                detail="top_k must be between 1 and 20."
            )

        return semantic_search(q, top_k)

    except HTTPException:
        raise

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Semantic search failed: {str(error)}"
        )
