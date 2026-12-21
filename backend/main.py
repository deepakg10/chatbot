"""
File Name    : chat.py
Project      : Simple Chat Bot Using Gemini API
Description  : Main application file for chat.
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

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.api.chat import router as chat_router

app = FastAPI(
    title="AI Chatbot 01",
    version="1.0.0"
)

# --------------------------------------------------
# CORS configuration
# --------------------------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5500",
        "http://127.0.0.1:5500",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health():
    return {
        "status": "healthy"
    }


app.include_router(
    chat_router,
    prefix="/api"
)
