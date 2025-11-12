from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import traceback
from services.hf_service import get_explanation, get_summary, get_search_result  # Gemini-backed functions

# -----------------------
# Router Initialization
# -----------------------
router = APIRouter()


# -----------------------
# Request Models
# -----------------------
class TextRequest(BaseModel):
    text: str


class SearchRequest(BaseModel):
    query: str


# -----------------------
# Explain Endpoint
# -----------------------
@router.post("/explain")
def explain(request: TextRequest):
    """
    Takes a code or documentation text and returns a clear, developer-focused explanation.
    Uses Google GROK API in hf_service.py.
    """
    text = request.text.strip()
    if not text:
        raise HTTPException(status_code=400, detail="Text cannot be empty.")

    try:
        result = get_explanation(text)
        return {"status": "success", "task": "explanation", "result": result}
    except HTTPException:
        raise
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Internal Server Error (Explain): {str(e)}")


# -----------------------
# Summarize Endpoint
# -----------------------
@router.post("/summarize")
def summarize(request: TextRequest):
    """
    Takes a long technical text or code snippet and summarizes it.
    Uses GROQ API in hf_service.py.
    """
    text = request.text.strip()
    if not text:
        raise HTTPException(status_code=400, detail="Text cannot be empty.")

    try:
        result = get_summary(text)
        return {"status": "success", "task": "summary", "result": result}
    except HTTPException:
        raise
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Internal Server Error (Summarize): {str(e)}")


# -----------------------
# Search Endpoint
# -----------------------
@router.post("/search")
def search(request: SearchRequest):
    """
    Handles search queries from the Chrome extension popup.
    Example queries:
        - "open file in python"
        - "how to handle json in javascript"
        - "difference between list and tuple"
    Uses GROQ API for intelligent doc search and examples.
    """
    query = request.query.strip()
    if not query:
        raise HTTPException(status_code=400, detail="Query cannot be empty.")

    try:
        result = get_search_result(query)
        return {"status": "success", "task": "search", "result": result}
    except HTTPException:
        raise
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Internal Server Error (Search): {str(e)}")
