import os
import logging
import asyncio
from typing import List, Dict, Any
from fastapi import FastAPI, HTTPException
from fastapi.responses import StreamingResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import openai
from dotenv import load_dotenv

# Load environment variables
load_dotenv()
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
if not OPENAI_API_KEY:
    raise ValueError("OPENAI_API_KEY environment variable is required")
OPENAI_MODEL = os.getenv("OPENAI_MODEL", "gpt-3.5-turbo")
USE_MOCK = os.getenv("USE_MOCK", "false").lower() == "true"

# Configure OpenAI client
client = openai.AsyncOpenAI(api_key=OPENAI_API_KEY)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# FastAPI app
app = FastAPI(title="AI Chatbot Backend", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify allowed origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class ChatRequest(BaseModel):
    message: str
    chat_history: List[Dict[str, Any]] = []

# Constants
MAX_HISTORY_LENGTH = 10  # Limit chat history to avoid token explosion
SYSTEM_PROMPT = "You are a helpful assistant. Keep responses concise and safe. If unsure, say 'I don't know'."

async def generate_response(messages: List[Dict[str, Any]]):
    """Async generator for streaming OpenAI response."""
    if USE_MOCK:
        # Mock response for testing
        mock_response = "Hello! This is a mock response from the AI chatbot. How can I help you today?"
        for word in mock_response.split():
            yield word + " "
            await asyncio.sleep(0.1)  # Simulate streaming delay
        return
    
    try:
        # Prepend system prompt
        full_messages = [{"role": "system", "content": SYSTEM_PROMPT}] + messages
        response = await client.chat.completions.create(
            model=OPENAI_MODEL,
            messages=full_messages,
            stream=True,
            max_tokens=1000,  # Adjust as needed
            temperature=0.7,
        )
        async for chunk in response:
            if chunk.choices[0].delta.content:
                yield chunk.choices[0].delta.content
    except Exception as e:
        logger.error(f"Error generating response: {e}")
        yield "Sorry, an error occurred while processing your request."

@app.post("/chat")
async def chat(request: ChatRequest):
    """Handle chat requests with streaming response."""
    try:
        # Prepare messages
        messages = request.chat_history.copy()
        messages.append({"role": "user", "content": request.message})

        # Limit history length
        if len(messages) > MAX_HISTORY_LENGTH:
            messages = messages[-MAX_HISTORY_LENGTH:]

        logger.info(f"Processing chat request with {len(messages)} messages")

        # Return streaming response
        return StreamingResponse(
            generate_response(messages),
            media_type="text/plain"
        )
    except Exception as e:
        logger.error(f"Error in chat endpoint: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)