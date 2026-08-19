from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import analyze, auth
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(
    title="MediaWatch API",
    description="AI-powered media manipulation detection",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "https://your-frontend.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(analyze.router)
app.include_router(auth.router)


@app.get("/")
async def root():
    return {"status": "ok", "message": "MediaWatch API running"}


# Run: uvicorn main:app --reload