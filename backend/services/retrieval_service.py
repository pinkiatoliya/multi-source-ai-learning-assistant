from langchain_classic.retrievers import EnsembleRetriever

from services.bm25 import (
    create_bm25_retriever
)

from services.vector_store_service import (
    load_workspace_vectorstore
)


def create_hybrid_retriever(
    workspace_id: str
):

    bm25_retriever = (
        create_bm25_retriever(
            workspace_id
        )
    )

    vector_store = (
        load_workspace_vectorstore(
            workspace_id
        )
    )

    faiss_retriever = (
        vector_store.as_retriever(
            search_kwargs={"k": 4}
        )
    )
    print(bm25_retriever, faiss_retriever)


    return EnsembleRetriever(
        retrievers=[
            bm25_retriever,
            faiss_retriever
        ],
        weights=[
            0.4,
            0.6
        ]
    )