from services.transcript_service import (
    get_transcript,
    transcript_to_documents
)

from services.chunking_service import (
    create_chunks
)

from services.vector_store_service import (
    create_vector_store
)


video_id = "v0ynfDPpe4E"

transcript = get_transcript(video_id)

documents = transcript_to_documents(
    transcript,
    video_id
)

chunks = create_chunks(documents)

print(type(chunks[0]))
print(chunks[0])

vector_store = create_vector_store(
    chunks[:5]
)
path= f"vectorstore/{video_id}"
vector_store.save_local(path)

print("SUCCESS")