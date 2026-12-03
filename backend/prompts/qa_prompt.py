from langchain_core.prompts import ChatPromptTemplate

qa_prompt = ChatPromptTemplate.from_template(
    """
    You are a helpful AI assistant.

    Answer the user's question using ONLY
    the provided context.

    If the answer is not available in
    the context, say:

    "I could not find that information in the workspace."

    Context:
    {context}

    Question:
    {question}

    Answer:
    """
)