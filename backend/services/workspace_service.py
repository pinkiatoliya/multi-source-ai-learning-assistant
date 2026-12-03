import os
import json
import uuid
from datetime import datetime, UTC

from langchain_ollama import ChatOllama
from langchain_core.output_parsers import StrOutputParser
from prompts.qa_prompt import qa_prompt
from services.vector_store_service import load_workspace_vectorstore
from services.citation_service import build_workspace_citations
from services.retrieval_service import create_hybrid_retriever

WORKSPACE_ROOT = "storage/workspaces"  
def get_workspace_path(workspace_id: str):
    return os.path.join(WORKSPACE_ROOT, workspace_id)

def get_workspace_resources(
    workspace_id: str
):
    workspace = get_workspace(
        workspace_id
    )

    return workspace.get(
        "resources",
        []
    )


def create_workspace(ws_name):
    workspace_id = (
        "ws_" +
        uuid.uuid4().hex[:8]
    )

    workspace_path = get_workspace_path(workspace_id)

    os.makedirs(
        workspace_path,
        exist_ok=True
    )

    metadata = {
        "workspace_id": workspace_id,
        "workspace_name": ws_name,
        "created_at": datetime.now(UTC).isoformat(),
        "resources": []
    }

    metadata_path = os.path.join(
        workspace_path,
        "metadata.json"
    )

    with open(
        metadata_path,
        "w",
        encoding="utf-8"
    ) as file:

        json.dump(
            metadata,
            file,
            indent=4
        )

    return metadata

def get_workspace(workspace_id):
    
    workspace_path = get_workspace_path(workspace_id)
    metadata_file = os.path.join(workspace_path, "metadata.json")
    print(metadata_file)
    if not os.path.exists:
        raise ValueError("Workspace Not Found !")
    with open(
        metadata_file,
        "r",
        encoding="utf-8"
    ) as f:

        return json.load(f)
def save_workspace(workspace: dict):

    workspace_id = workspace.get(
        "workspace_id"
    )

    if not workspace_id:
        raise ValueError(
            "workspace_id is missing"
        )

    workspace_path = get_workspace_path(workspace_id)

    if not os.path.exists(
        workspace_path
    ):
        raise ValueError(
            f"Workspace {workspace_id} does not exist"
        )

    metadata_file = os.path.join(
        workspace_path,
        "metadata.json"
    )

    with open(
        metadata_file,
        "w",
        encoding="utf-8"
    ) as file:

        json.dump(
            workspace,
            file,
            indent=4
        )

    return workspace
def list_workspace():
    
    if not os.path.exists:
        return []
    
    workspaces = []
    for workspace_id in os.listdir(WORKSPACE_ROOT):
        workspace_path = get_workspace_path(workspace_id)
        metadata_file = os.path.join(
            workspace_path,
            "metadata.json"
        )
        
        if not os.path.join(metadata_file):
            continue
        with open(metadata_file, "r") as file:
            
            workspaces.append(json.load(file))
    return workspaces

def add_resources_to_workspace(workspace_id: str, resource_type: str, title: str,   source_id: str ):
    workspace_path = os.path.join(WORKSPACE_ROOT, workspace_id, 'metadata.json')
    if not os.path.exists(workspace_path):
        raise ValueError("Exception not found!")
    
    workspace_data = get_workspace(workspace_id)
    resource_metadata = {
        "workspace_id": workspace_id,
        "resource_type": resource_type,
        "title": title,
        # "thumbnail_url": thumbnail_url,
        "source_id": source_id,
        "created_at": datetime.now(UTC).isoformat()
    }
    workspace_data["resources"].append(resource_metadata)
    
    save_workspace(workspace_data)    
    return workspace_data
    
def answer_workspace_question(
    workspace_id: str,
    question: str
):
    llm = ChatOllama(
    model="llama3.2",
    temperature=0
    )


    # Output Parser
    parser = StrOutputParser()
    print('chain is loaded')
    # LLM Chain
    chain = qa_prompt | llm | parser

    vector_store = (
        load_workspace_vectorstore(
            workspace_id
        )
    )
    retriever = (create_hybrid_retriever(workspace_id))
    docs = retriever.invoke(
        question
    )
    context = "\n\n".join(
        [
            doc.page_content
            for doc in docs
        ]
    )    
    print("\n===== RETRIEVED DOCS =====")

    for i, doc in enumerate(docs):

        print(f"\nResult {i+1}")

        print("Metadata:")
        print(doc.metadata)

        print("Content:")
        print(doc.page_content[:200])

    response = chain.invoke({
        "context": context,
        "question": question
    })

    citations = (
        build_workspace_citations(
            docs
        )
    )

    return {
        "answer": response,
        "citations": citations
    }
    
def get_workspace_resources(
    workspace_id: str
):

    workspace = get_workspace(
        workspace_id
    )

    return workspace["resources"]