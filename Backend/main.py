from fastapi import FastAPI
from groq import Groq
from dotenv import load_dotenv
import os
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

app = FastAPI()

origins = [
"http://127.0.0.1:5500",
"https://study-buddy-backend-u5fz-eta.vercel.app"
]


app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

class ChatRequest(BaseModel):
    message: str

class QuizRequest(BaseModel):
    topic: str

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

@app.post("/quiz")
def qu(request: QuizRequest):
    chat_completion = client.chat.completions.create(
        messages=[
            {
                "role":"system",
                "content":"""
                You are a quiz generator.
                Generate 5 to 10 questions.
                each question exactly have 4 options.
                Return the result in this valid Json format:
    {
                "questions": [
            {
                "question": "Question"
                "options": ["A", "B", "C", "D"],
                "answer":"A"
            }
        ]
    }
        """
            },

            {
                "role": "user",
                "content": f"Generate a quiz about {request.topic}"
            },
          
        ],
        response_format={"type": "json_object"},
        model="openai/gpt-oss-20b"
    )
    return {"quiz": chat_completion.choices[0].message.content}
