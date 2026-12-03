from langchain_community.vectorstores import FAISS
import os
from services.embedding_service import ( get_embedding_model)
WORKSPACE_ROOT = "storage/workspaces"
import json
from langchain_core.documents import Document

def save_chunks(
    workspace_id: str,
    chunks: list
):
    path = os.path.join(
        WORKSPACE_ROOT,
        workspace_id,
        "chunks.json"
    )

    serialized_chunks = []

    for chunk in chunks:
        serialized_chunks.append({
            "page_content": chunk.page_content,
            "metadata": chunk.metadata
        })

    with open(
        path,
        "w",
        encoding="utf-8"
    ) as file:
        json.dump(
            serialized_chunks,
            file,
            ensure_ascii=False,
            indent=2
        )
def load_chunks(
    workspace_id: str
):
    path = os.path.join(
        WORKSPACE_ROOT,
        workspace_id,
        "chunks.json"
    )

    with open(
        path,
        "r",
        encoding="utf-8"
    ) as file:
        data = json.load(file)

    return [
        Document(
            page_content=item["page_content"],
            metadata=item["metadata"]
        )
        for item in data
    ]
def get_workspace_vectorstore_path(
    workspace_id: str
):
    return os.path.join(
        WORKSPACE_ROOT,
        workspace_id,
        "vectorstore"
    )

def create_vector_store(documents):

    embeddings = get_embedding_model()

    vector_store = FAISS.from_documents(
        documents=documents,
        embedding=embeddings
    )

    return vector_store

def save_vector_store(
    vector_store,
    source_id    
):
    path= f"vectorstore/{source_id}"
    vector_store.save_local(path)
    

def load_vector_store(
    source_id
):
    print(source_id,'source_id==========')
    path= f"vectorstore/{source_id}"
    embeddings = get_embedding_model()

    return FAISS.load_local(
        path,
        embeddings,
        allow_dangerous_deserialization=True
    )

def create_or_update_workspace_vectorstore(
    workspace_id: str,
    chunks: list
):
    print(len(chunks), 'Chunks lenght')
    
    embeddings = get_embedding_model()
    print(embeddings, 'embedding model')
    vectorstore_path = (
        get_workspace_vectorstore_path(
            workspace_id
        )
    )
    print(vectorstore_path, 'vectorstore path')
    index_file = os.path.join(
        vectorstore_path,
        "index.faiss"
    )
    if os.path.exists(index_file):
        print('inside if path exist')
        vector_store = FAISS.load_local(
            vectorstore_path,
            embeddings,
            allow_dangerous_deserialization=True
        )
        print('after loading store')
        
        BATCH_SIZE = 50

        for i in range(0, len(chunks), BATCH_SIZE):

            batch = chunks[i:i + BATCH_SIZE]

            print(
                f"Processing batch "
                f"{i // BATCH_SIZE + 1}"
                f" ({len(batch)} chunks)"
            )

            vector_store.add_documents(batch)

    else:
        os.makedirs(
            vectorstore_path,
            exist_ok=True
        )

        vector_store = FAISS.from_documents(
            chunks,
            embeddings
        )
        print(f"Received {len(chunks)} chunks")
        print("Sample metadata:")
        print(chunks[0].metadata)

        print("Sample content:")
        print(chunks[0].page_content[:200])

    vector_store.save_local(
        vectorstore_path
    )
    save_chunks(workspace_id, chunks)

    return vector_store

def load_workspace_vectorstore(
    workspace_id: str
):
    
    embeddings = get_embedding_model()

    vectorstore_path = os.path.join(
        "storage",
        "workspaces",
        workspace_id,
        "vectorstore"
    )

    return FAISS.load_local(
        vectorstore_path,
        embeddings,
        allow_dangerous_deserialization=True
    )