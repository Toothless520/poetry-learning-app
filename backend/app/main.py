import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from contextlib import asynccontextmanager

from app.database import init_db
from app.routers import poems, analysis, checkin, writing, auth


@asynccontextmanager
async def lifespan(app: FastAPI):
    await init_db()
    yield


app = FastAPI(
    title="古诗小达人 API",
    description="小学生古诗词解析与背诵打卡后端服务",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# API routes
app.include_router(auth.router, prefix="/api", tags=["auth"])
app.include_router(poems.router, prefix="/api", tags=["poems"])
app.include_router(analysis.router, prefix="/api", tags=["analysis"])
app.include_router(checkin.router, prefix="/api", tags=["checkin"])
app.include_router(writing.router, prefix="/api", tags=["writing"])


@app.get("/api/health")
def health():
    return {"status": "ok"}


# Serve static frontend files in production
static_dir = os.path.join(os.path.dirname(os.path.dirname(__file__)), "static")
if os.path.exists(static_dir):
    app.mount("/", StaticFiles(directory=static_dir, html=True), name="static")
