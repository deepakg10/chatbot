"""
File Name    : gemini_service.py
Project      : Simple Chat Bot Using Gemini API
Description  : Gemini service file for chat.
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

from google import genai
from backend.config import GEMINI_API_KEY

client = genai.Client(api_key=GEMINI_API_KEY)


def ask_gemini(message: str) -> str:

    response = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents=message,
    )

    return response.text
