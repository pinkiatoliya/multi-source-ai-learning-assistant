from pydantic import BaseModel


class ProcessVideoRequest(BaseModel):
    workspace_id: str
    youtube_url : str
    

    