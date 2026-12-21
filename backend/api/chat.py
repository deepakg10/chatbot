"""
File Name    : chat.py
Project      : Simple Chat Bot Using Gemini API
Description  : Chat API file for chat.
Purpose      :
    - ABC.
    - XYZ.
    - 123.

Author       : Deepak Gautam
Created Date : 01-Dec-2026
Version      : 1.0.0

Dependencies :
    - fastapi
    - uvicorn
    - python-dotenv

Run Command  :
    python -m uvicorn backend.main:app --reload

API Docs     :
    http://127.0.0.1:8000/docs
"""

import uuid

from fastapi import APIRouter

from backend.models.chat import ChatRequest, ChatResponse
from backend.services.gemini_service import ask_gemini

router = APIRouter()


@router.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest):

    conversation_id = (
        request.conversation_id
        or str(uuid.uuid4())
    )

    answer = ask_gemini(request.message)

    return ChatResponse(
        answer=answer,
        conversation_id=conversation_id
    )