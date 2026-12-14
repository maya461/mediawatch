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
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "https://your-frontend.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(analyze.router)
app.include_router(auth.router)


@app.get("/")   #called as decorator
async def root():    #wn someone sends a req to / => we will execute root fn
    return {"status": "ok", "message": "MediaWatch API running"}


# Run: uvicorn main:app --reload
