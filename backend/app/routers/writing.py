from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.database import get_db
from app.models.poem import Poem, Writing
from app.schemas import ScoreWritingRequest, ScoreWritingResponse
from app.services.ai_service import score_writing

router = APIRouter()


@router.post("/score-writing", response_model=ScoreWritingResponse)
async def score(req: ScoreWritingRequest, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Poem).where(Poem.id == req.poem_id))
    poem = result.scalar_one_or_none()
    if not poem:
        raise HTTPException(status_code=404, detail="Poem not found")

    poem_dict = {
        "title": poem.title,
        "author": poem.author,
        "content": poem.content,
    }

    scoring = score_writing(poem_dict, req.user_content)

    writing = Writing(
        user_id=1,
        poem_id=req.poem_id,
        user_content=req.user_content,
        ai_score=scoring.get("score", 0),
        ai_feedback=scoring.get("feedback", ""),
    )
    db.add(writing)
    await db.commit()

    return scoring
