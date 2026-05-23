import random
from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func

from app.database import get_db
from app.models.poem import Poem
from app.schemas import PoemDetail, PoemSummary, PoemListResponse

router = APIRouter()


@router.get("/poems", response_model=PoemListResponse)
async def list_poems(
    search: str = Query(default="", description="搜索关键词"),
    author: str = Query(default="", description="按作者筛选"),
    dynasty: str = Query(default="", description="按朝代筛选"),
    category: str = Query(default="", description="按分类筛选"),
    difficulty: int = Query(default=0, description="按难度筛选"),
    page: int = Query(default=1, ge=1),
    limit: int = Query(default=20, ge=1, le=100),
    db: AsyncSession = Depends(get_db),
):
    query = select(Poem)
    count_query = select(func.count(Poem.id))

    if search:
        like = f"%{search}%"
        cond = Poem.title.ilike(like) | Poem.author.ilike(like) | Poem.content.ilike(like)
        query = query.where(cond)
        count_query = count_query.where(cond)
    if author:
        count_query = count_query.where(Poem.author == author)
        query = query.where(Poem.author == author)
    if dynasty:
        count_query = count_query.where(Poem.dynasty == dynasty)
        query = query.where(Poem.dynasty == dynasty)
    if category:
        count_query = count_query.where(Poem.category == category)
        query = query.where(Poem.category == category)
    if difficulty > 0:
        count_query = count_query.where(Poem.difficulty == difficulty)
        query = query.where(Poem.difficulty == difficulty)

    total_result = await db.execute(count_query)
    total = total_result.scalar() or 0
    pages = max(1, (total + limit - 1) // limit)

    query = query.offset((page - 1) * limit).limit(limit).order_by(Poem.id)
    result = await db.execute(query)
    poems = result.scalars().all()

    items = []
    for p in poems:
        preview = p.content.replace("\n", " ")[:50]
        items.append(PoemSummary(
            id=p.id,
            title=p.title,
            author=p.author,
            dynasty=p.dynasty,
            difficulty=p.difficulty,
            category=p.category,
            content_preview=preview,
        ))

    return PoemListResponse(items=items, total=total, page=page, pages=pages)


@router.get("/poems/{poem_id}", response_model=PoemDetail)
async def get_poem(poem_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Poem).where(Poem.id == poem_id))
    poem = result.scalar_one_or_none()
    if not poem:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="Poem not found")
    return poem


@router.get("/poem-of-day")
async def poem_of_day(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Poem))
    poems = result.scalars().all()
    if not poems:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="No poems available")
    poem = random.choice(poems)
    return poem
