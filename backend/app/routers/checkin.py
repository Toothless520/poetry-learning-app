from datetime import date
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func, distinct

from app.database import get_db
from app.models.poem import CheckIn, Poem, User, Writing
from app.schemas import CheckInRequest, CheckInResponse, UserStatsResponse
from app.services.checkin_service import compute_streak, compute_longest_streak, compute_badges

router = APIRouter()


@router.post("/checkin", response_model=CheckInResponse)
async def checkin(req: CheckInRequest, db: AsyncSession = Depends(get_db)):
    today = date.today()
    existing = await db.execute(
        select(CheckIn).where(
            CheckIn.user_id == req.user_id,
            CheckIn.poem_id == req.poem_id,
            CheckIn.checkin_date == today,
        )
    )
    if existing.scalar_one_or_none():
        streak = await compute_streak(req.user_id, db)
        count_result = await db.execute(
            select(func.count()).select_from(CheckIn).where(CheckIn.user_id == req.user_id)
        )
        total = count_result.scalar() or 0
        return CheckInResponse(streak=streak, total=total, today_checked=True)

    checkin_record = CheckIn(
        user_id=req.user_id,
        poem_id=req.poem_id,
        checkin_date=today,
        status="completed",
    )
    db.add(checkin_record)
    await db.commit()

    streak = await compute_streak(req.user_id, db)
    count_result = await db.execute(
        select(func.count()).select_from(CheckIn).where(CheckIn.user_id == req.user_id)
    )
    total = count_result.scalar() or 0

    return CheckInResponse(streak=streak, total=total, today_checked=True)


@router.get("/user/stats", response_model=UserStatsResponse)
async def user_stats(user_id: int = Query(...), db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(func.count()).select_from(CheckIn).where(CheckIn.user_id == user_id)
    )
    total_checkins = result.scalar() or 0

    streak = await compute_streak(user_id, db)
    longest = await compute_longest_streak(user_id, db)

    w_result = await db.execute(
        select(func.count(), func.avg(Writing.ai_score))
        .where(Writing.user_id == user_id)
    )
    row = w_result.one_or_none()
    total_writings = row[0] if row else 0
    avg_score = round(float(row[1] or 0), 1)

    badges = compute_badges(total_checkins, streak, total_writings, avg_score)

    day_result = await db.execute(
        select(CheckIn.checkin_date, func.count())
        .where(CheckIn.user_id == user_id)
        .group_by(CheckIn.checkin_date)
        .order_by(CheckIn.checkin_date.desc())
        .limit(90)
    )
    monthly_data = [{"date": str(d), "count": c} for d, c in day_result.all()]

    return UserStatsResponse(
        total_checkins=total_checkins,
        current_streak=streak,
        longest_streak=longest,
        total_writings=total_writings,
        avg_score=avg_score,
        badges=badges,
        monthly_data=monthly_data,
    )


@router.get("/user/checkins")
async def user_checkins(
    user_id: int = Query(...),
    year: int = Query(...),
    month: int = Query(...),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(CheckIn.checkin_date, Poem.title, CheckIn.status)
        .join(Poem, CheckIn.poem_id == Poem.id)
        .where(CheckIn.user_id == user_id)
        .order_by(CheckIn.checkin_date.desc())
    )
    items = [
        {"date": str(d), "poem_title": title, "status": status}
        for d, title, status in result.all()
    ]
    return {"items": items}


@router.get("/user/writings")
async def user_writings(
    user_id: int = Query(...),
    limit: int = Query(default=10),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Writing.id, Poem.title, Writing.ai_score, Writing.created_at)
        .join(Poem, Writing.poem_id == Poem.id)
        .where(Writing.user_id == user_id)
        .order_by(Writing.created_at.desc())
        .limit(limit)
    )
    items = [
        {"id": wid, "poem_title": title, "score": score, "created_at": str(ct)}
        for wid, title, score, ct in result.all()
    ]
    return {"items": items}
