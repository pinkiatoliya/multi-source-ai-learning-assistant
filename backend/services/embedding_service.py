from langchain_ollama import OllamaEmbeddings

embedding = OllamaEmbeddings(model="nomic-embed-text", base_url="http://localhost:11434")

def get_embedding_model():
    return embedding