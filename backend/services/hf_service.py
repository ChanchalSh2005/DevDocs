# hf_service.py
from config import GROQ_API_KEY  # ✅ Make sure your .env has GROQ_API_KEY
from groq import Groq

# -----------------------
# Groq Client Setup
# -----------------------
client = Groq(api_key=GROQ_API_KEY)

# -----------------------
# Common Request Function
# -----------------------
def call_groq_api(model_name: str, prompt: str, max_tokens: int = 500) -> str:
    """
    Unified function to call Groq API and return text output.
    """
    try:
        response = client.chat.completions.create(
            model=model_name,
            messages=[{"role": "user", "content": prompt}],
            max_tokens=max_tokens  # ✅ Updated parameter
        )

        if not response or not getattr(response, "choices", None):
            raise Exception("Empty response from Groq API.")

        # Extract the message content
        result_text = response.choices[0].message.content
        return result_text.strip()

    except Exception as e:
        # Fallback if model deprecated or not found
        if "model not found" in str(e).lower() or "deprecated" in str(e).lower():
            fallback = "llama-3.1-8b-instant"
            print(f"⚠️ Model {model_name} appears deprecated. Falling back to {fallback}")
            return call_groq_api(fallback, prompt, max_tokens)
        print(f"❌ Groq API call failed: {e}")
        raise

# -----------------------
# Explain Code Function
# -----------------------
def get_explanation(code: str) -> str:
    """
    Explains code, APIs, or documentation in a developer-friendly way.
    """
    prompt = f"""
You are an expert software engineer.
Explain this code or concept in a clear, concise way like a developer guide.
Give space between lines for readability.
Use:
- Bullet points for steps.
- Code blocks for code.
- Line breaks between each explanation point.

Code/Concept:
{code}
"""
    return call_groq_api("llama-3.1-8b-instant", prompt)

# -----------------------
# Summarize Text Function
# -----------------------
def get_summary(text: str) -> str:
    """
    Summarizes long code or documentation to few lines for quick developer understanding.
    """
    prompt = f"""
Summarize the following technical text for a developer and provide key points only in bullet points:
{text}

Keep it concise and structured as bullet points.
"""
    return call_groq_api("llama-3.1-8b-instant", prompt)

# -----------------------
# Search Functionality (🔍)
# -----------------------
def get_search_result(query: str) -> str:
    """
    Intelligent search for developer functionality.
    Returns:
      - AI explanation and example.
      - Official documentation link.
    """
    prompt = f"""
You are a developer documentation assistant.

When asked a query like "{query}", do this:
1️⃣ Give a short explanation.
2️⃣ Provide a relevant code example.
3️⃣ Add a documentation link if possible.
"""
    try:
        ai_result = call_groq_api("llama-3.1-8b-instant", prompt)
    except Exception as e:
        ai_result = f"Could not fetch AI explanation: {e}"

    # Generate likely doc link
    q = query.lower()
    if "python" in q:
        doc_url = f"https://www.google.com/search?q=site:docs.python.org+{query}"
    elif "javascript" in q or "js" in q:
        doc_url = f"https://www.google.com/search?q=site:developer.mozilla.org+{query}"
    elif "java" in q:
        doc_url = f"https://www.google.com/search?q=site:docs.oracle.com+{query}"
    elif "cpp" in q or "c++" in q:
        doc_url = f"https://www.google.com/search?q=site:cplusplus.com+{query}"
    else:
        doc_url = f"https://www.google.com/search?q={query}+documentation"

    return (
        f"{ai_result}<br><br>"
        f"🔗 <strong>Official Docs:</strong> "
        f"<a href='{doc_url}' target='_blank'>{doc_url}</a>"
    )
