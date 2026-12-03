from pydantic import BaseModel

class GetWorkspaceModel(BaseModel):
    workspace_id: str
    workspace_name: str
    resources: list