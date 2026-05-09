from fastapi import APIRouter
from pydantic import BaseModel
from app.services.ai_service import ask_ai

router = APIRouter()

class Question(BaseModel):
    question: str

@router.post("/ask")
def ask_question(data: Question):
    answer = ask_ai(data.question)
    return {"response": answer}