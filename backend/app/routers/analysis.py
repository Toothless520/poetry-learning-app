from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.database import get_db
from app.models.poem import Poem
from app.schemas import AnalysisRequest, AnalysisResponse
from app.services.ai_service import analyze_poem

router = APIRouter()


@router.post("/analyze")
async def analyze(req: AnalysisRequest, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Poem).where(Poem.id == req.poem_id))
    poem = result.scalar_one_or_none()
    if not poem:
        raise HTTPException(status_code=404, detail="Poem not found")

    poem_dict = {
        "id": poem.id,
        "title": poem.title,
        "author": poem.author,
        "dynasty": poem.dynasty,
        "content": poem.content,
        "annotation": poem.annotation or "",
    }

    analysis = analyze_poem(poem_dict, refresh=req.refresh)
    return analysis
