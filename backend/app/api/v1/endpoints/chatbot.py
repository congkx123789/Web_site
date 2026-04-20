from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.services.ai_service import get_ai_service
from pydantic import BaseModel

router = APIRouter()

class ChatQuery(BaseModel):
    query: str

@router.post("/query")
def ask_chatbot(data: ChatQuery, db: Session = Depends(get_db)):
    ai = get_ai_service(db)
    response = ai.process_query(data.query)
    return {"response": response}
