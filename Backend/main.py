from fastapi import FastAPI
from groq import Groq
from dotenv import load_dotenv
import os
from pydantic import BaseModel

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

load_dotenv()

app = FastAPI()

class ChatRequest(BaseModel):
    message: str


@app.get("/")
def chat_bot():
    return {"server": "Working"}

@app.post("/chat")
def response(request: ChatRequest):
    chat_completion = client.chat.completions.create(
        messages=[
            {
                "role": "user",
                "content": request.message, 
            }
        ],
        model="openai/gpt-oss-20b"
    )
    return {"response": chat_completion.choices[0].message.content}