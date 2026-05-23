import hashlib
import uuid
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.database import get_db
from app.models.poem import User
from app.schemas import AuthRegisterRequest, AuthLoginRequest, AuthResponse

router = APIRouter()

# Simple in-memory token store (reset on restart, fine for dev)
tokens: dict[str, int] = {}


def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()


@router.post("/auth/register", response_model=AuthResponse)
async def register(req: AuthRegisterRequest, db: AsyncSession = Depends(get_db)):
    existing = await db.execute(select(User).where(User.username == req.username))
    if existing.scalar_one_or_none():
        raise HTTPException(status_code=400, detail="用户名已存在")

    user = User(
        username=req.username,
        password_hash=hash_password(req.password),
        role=req.role,
        grade=req.grade,
    )
    db.add(user)
    await db.commit()
    await db.refresh(user)

    token = str(uuid.uuid4())
    tokens[token] = user.id

    return AuthResponse(user_id=user.id, username=user.username, token=token)


@router.post("/auth/login", response_model=AuthResponse)
async def login(req: AuthLoginRequest, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User).where(User.username == req.username))
    user = result.scalar_one_or_none()
    if not user or user.password_hash != hash_password(req.password):
        raise HTTPException(status_code=401, detail="用户名或密码错误")

    token = str(uuid.uuid4())
    tokens[token] = user.id

    return AuthResponse(user_id=user.id, username=user.username, token=token)
