from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers.pdf_router import (router as pdf_router)
# from fastapi import APIRouter
from routers.rag import router
from routers.workspace_route import ws_router
from fastapi.staticfiles import StaticFiles
app = FastAPI()

app.mount(
    "/uploads",
    StaticFiles(directory="uploads"),
    name="uploads"
)
app.add_middleware( CORSMiddleware, allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
@app.get('/')
def home():
    return {"status": "Welcome to RAG Chat system"}

app.include_router(router)
app.include_router(pdf_router)
app.include_router(ws_router)