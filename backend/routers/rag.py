from services.workspace_service import add_resources_to_workspace
from fastapi import APIRouter
from models.request import ProcessVideoRequest
from services.youtube_service import extract_video_id
from services.transcript_service import  get_transcript, transcript_to_documents
from services.chunking_service import create_chunks
from services.vector_store_service import  create_or_update_workspace_vectorstore

import requests
router = APIRouter()

def get_video_metadata(video_url):
    return requests.get(
    "https://www.youtube.com/oembed",
    params={
        "url": video_url,
        "format": "json"
    }
).json()
    
@router.post("/process-video")
def process_video(request: ProcessVideoRequest):

    video_id = extract_video_id(request.youtube_url)
    # video metadata = video title, thumbnail, auther_name
    video_metadata = get_video_metadata(request.youtube_url)
    workspace_id = request.workspace_id
    print("STEP 1")

    transcript = get_transcript(video_id)

    print("STEP 2")

    documents = transcript_to_documents(
        transcript,
        video_id
    )

    print("STEP 3")

    chunks = create_chunks(documents)

    print("STEP 4")

    create_or_update_workspace_vectorstore(
        workspace_id,
        chunks
    )
    
    add_resources_to_workspace(
        workspace_id, 
        "youtube_video", 
        f"video-{video_id}",
        # video_metadata["thumbnail_url"],
        video_id
        
    )

    print("STEP 6")
    return {
        "success": True,
        "video_id": video_id,
        "workspace_id": workspace_id,
        "message": "Video processed successfully"
    }

