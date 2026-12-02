
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.api.documents import router as documents_router


app = FastAPI(
    title=settings.APP_NAME,
    description="AI Knowledge Discovery Engine",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Register API routers
app.include_router(documents_router)


@app.get("/")
def root():
    return {
        "message": "Welcome to COGNITRIX AI Knowledge Discovery Engine",
        "status": "online"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "database": "connected",
        "application": "COGNITRIX"
    }
