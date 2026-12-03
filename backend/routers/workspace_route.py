from services.workspace_service import answer_workspace_question, create_workspace, get_workspace, get_workspace_resources, list_workspace
from models.ws_request import AskWorkspaceRequest, CreateWorkspaceRequest, GetWorkspaceRequest
from fastapi import APIRouter

ws_router = APIRouter()

@ws_router.post("/workspace")
def create_ws(request: CreateWorkspaceRequest):
    ws_name = request.name
    return create_workspace(ws_name)
    
@ws_router.get("/workspace")
def get_ws(workspace_id: str):
    # workspace_id = request.workspace_id
    return get_workspace(workspace_id)  
      
@ws_router.get("/workspaces_list")
def get_ws_list():
    return list_workspace()

@ws_router.post("/workspace/{workspace_id}/ask")
def ask_workspace(
    workspace_id: str,
    request:
    AskWorkspaceRequest
):

    return answer_workspace_question(
        workspace_id,
        request.question
    )
    
@ws_router.get(
    "/workspace/{workspace_id}/resources"
)
def get_resources(
    workspace_id: str
):

    return get_workspace_resources(
        workspace_id
    )
