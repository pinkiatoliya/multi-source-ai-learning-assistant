from pydantic import BaseModel


class PdfQuestionRequest(BaseModel):
    pdf_id: str
    question: str