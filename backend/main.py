from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import httpx
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = FastAPI(title="Gemini Chat API")

# ✅ CORS (for your frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Gemini API config (NEW API - IMPORTANT)
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent"


# ✅ Request model (matches your frontend)
class ChatRequest(BaseModel):
    messages: list
    model: str = "gemini"
    stream: bool = False


@app.get("/")
def read_root():
    return {"message": "Gemini Chat API is running"}


@app.post("/chat")
async def chat(request: ChatRequest):
    # 🔐 Check API key
    if not GEMINI_API_KEY:
        raise HTTPException(status_code=500, detail="GEMINI_API_KEY not configured")

    # 🧠 Extract last user message
    try:
        user_message = request.messages[-1]["content"]
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid message format")

    # 🔁 Convert to Gemini format
    payload = {
        "contents": [
            {
                "parts": [
                    {"text": user_message}
                ]
            }
        ]
    }

    url = f"{GEMINI_API_URL}?key={GEMINI_API_KEY}"

    async with httpx.AsyncClient(timeout=60.0) as client:
        try:
            response = await client.post(url, json=payload)

            # ✅ Handle HTTP errors properly
            if response.status_code != 200:
                print("ERROR RESPONSE:", response.text)
                raise HTTPException(
                    status_code=response.status_code,
                    detail=response.text
                )

            data = response.json()
            print("FULL RESPONSE:", data)

            # ✅ Safe extraction
            if "candidates" not in data:
                raise HTTPException(status_code=500, detail=data)

            reply = data["candidates"][0]["content"]["parts"][0]["text"]

            # 🔁 Return in your frontend format (Grok-compatible)
            return {
                "choices": [
                    {
                        "message": {
                            "content": reply
                        }
                    }
                ]
            }

        except httpx.RequestError as e:
            print("REQUEST ERROR:", str(e))
            raise HTTPException(status_code=500, detail="Request failed")

        except Exception as e:
            print("GENERAL ERROR:", str(e))
            raise HTTPException(status_code=500, detail=str(e))


# Run server
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)