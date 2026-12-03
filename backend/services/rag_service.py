# from langchain_ollama import ChatOllama
# from langchain_core.output_parsers import StrOutputParser
# from langchain_core.runnables import RunnablePassthrough
# from langchain.chains.combine_documents import create_stuff_documents_chain
# from langchain.chains import create_retrieval_chain
# from services.retriever_service import get_retriever


# retriever = get_retriever()

# llm = ChatOllama(
#     model="llama3.2",
#     temperature=0
# )

# output_parser = StrOutputParser()

# document_chain = create_stuff_documents_chain(
# llm,
# qa_prompt
# )


# retrieval_chain = create_retrieval_chain(
#     retriever,
#     document_chain
# )


# def answer_question(question: str):

#     response = retrieval_chain.invoke(
#         {
#             "input": question
#         }
#     )

#     return response["answer"]

from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_ollama import ChatOllama
from prompts.qa_prompt import qa_prompt


# Load LLM
llm = ChatOllama(
    model="llama3.2",
    temperature=0
)


# Output Parser
parser = StrOutputParser()
print('chain is loaded')
# LLM Chain
chain = qa_prompt | llm | parser
