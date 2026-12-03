from langchain_community.retrievers import (
    BM25Retriever
)

from services.vector_store_service import (
    load_chunks
)


def create_bm25_retriever(
    workspace_id: str,
    k: int = 10
):

    chunks = load_chunks(
        workspace_id
    )

    bm25_retriever = (
        BM25Retriever.from_documents(
            chunks
        )
    )

    bm25_retriever.k = k

    return bm25_retriever