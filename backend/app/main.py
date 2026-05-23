from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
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

app.include_router(auth.router, prefix="/api", tags=["auth"])
app.include_router(poems.router, prefix="/api", tags=["poems"])
app.include_router(analysis.router, prefix="/api", tags=["analysis"])
app.include_router(checkin.router, prefix="/api", tags=["checkin"])
app.include_router(writing.router, prefix="/api", tags=["writing"])


@app.get("/")
def root():
    return {"message": "古诗小达人 API is running"}
