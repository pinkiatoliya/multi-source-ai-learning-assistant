from services.workspace_service import add_resources_to_workspace
from fastapi import (APIRouter, UploadFile, File, Form)
from services.pdf_rag_service import ( load_pdf)
from services.chunking_service import (create_chunks)
from services.vector_store_service import (create_or_update_workspace_vectorstore)

router = APIRouter()

@router.post("/process-pdf")
def process_pdf(
    workspace_id = Form(...),
    file: UploadFile = File(...)
):
    pdf_id = (
        file.filename
        .replace(".pdf", "")
    )

    file_path = (
        f"uploads/{file.filename}"
    )

    with open( file_path, "wb") as buffer:
        buffer.write(
            file.file.read()
        )
    documents = load_pdf(file_path, pdf_id)
    chunks = create_chunks(documents)
    create_or_update_workspace_vectorstore(
        workspace_id,
        chunks
    )
    
    add_resources_to_workspace(
    workspace_id, 
    "pdf",     
    file.filename,
    pdf_id    
    )
    return {
        "success": True,
        "workspace_id": workspace_id,
        "pdf_id": pdf_id
    }
    
