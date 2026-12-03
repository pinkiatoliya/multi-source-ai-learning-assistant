from pydantic import BaseModel

class CreateWorkspaceRequest(BaseModel):
    name: str

class GetWorkspaceRequest(BaseModel):
    workspace_id: str

class AskWorkspaceRequest(BaseModel):
    question: str