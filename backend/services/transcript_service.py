from youtube_transcript_api import YouTubeTranscriptApi
from langchain_core.documents import Document

def get_transcript(video_id: str):
    """
    Fetch transcript from YouTube.
    Returns a FetchedTranscript object.
    """

    api = YouTubeTranscriptApi()

    transcript = api.fetch(video_id)

    return transcript



def transcript_to_documents(
    transcript,
    video_id,
    window_size=30
):
    documents = []

    current_text = []
    window_start = None
    window_end = None

    for snippet in transcript.snippets:

        if window_start is None:
            window_start = snippet.start

        current_text.append(snippet.text)

        snippet_end = (
            snippet.start +
            snippet.duration
        )

        window_end = snippet_end

        if (
            window_end - window_start
        ) >= window_size:

            documents.append(
                Document(
                    page_content=" ".join(
                        current_text
                    ),
                    metadata={
                        "source_type": "youtube",
                        "source_id": video_id,
                        "start": window_start,
                        "end": window_end       
    
                    }
                )
            )

            current_text = []
            window_start = None
            window_end = None

    # Remaining transcript
    if current_text:

        documents.append(
            Document(
                page_content=" ".join(
                    current_text
                ),
                metadata={
                    "source_type": "youtube",
                    "source_id": video_id,
                    "start": window_start,
                    "end": window_end
                }
            )
        )

    return documents