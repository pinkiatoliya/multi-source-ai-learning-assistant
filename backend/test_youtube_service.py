from services.youtube_service import extract_video_id
from services.transcript_service import get_transcript
from services.chunking_service import create_chunks
from services.embedding_service import get_embedding_model
from services.vector_store_service import create_vector_store, save_vector_store
from services.rag_service import answer_question

url = "https://www.youtube.com/watch?v=v0ynfDPpe4E"

# video_id = extract_video_id(url)
# transcript = get_transcript(video_id)
# print(transcript)

# chunks = create_chunks(transcript)
# print(len(chunks))

# # embeddings = get_embedding_model()
# # vector = embeddings.embed_query(chunks[0].page_content
# # )

# # print(len(vector))
# # print(vector[:5])

# vector_store = create_vector_store(chunks)
# print(vector_store)
# save_vector_store(vector_store)

# print(vector_store.index.ntotal)
query = "Describe important points discussed in this video so that I could remember it for longer time?"
response = answer_question(query)
print(response)




