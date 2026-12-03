from pypdf import PdfReader
from langchain_core.documents import Document
from services.vector_store_service import load_vector_store
from services.citation_service import build_pdf_citations
from langchain_core.prompts import ChatPromptTemplate
from langchain_ollama import ChatOllama


def load_pdf(file_path: str, pdf_id:str):
    
    reader = PdfReader(
        file_path
    )

    documents = []

    for page_number, page in enumerate(
        reader.pages
    ):

        text = page.extract_text()

        if not text:
            continue

        documents.append(
            Document(
                page_content=text,
                metadata={
                    "source_type": "pdf",
                    "source_id": pdf_id,
                    "page": page_number + 1
                }
            )
        )

    return documents
