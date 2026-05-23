from datetime import date, timedelta
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func, distinct

from app.models.poem import CheckIn, Poem


def _today() -> date:
    return date.today()


async def compute_streak(user_id: int, db: AsyncSession) -> int:
    """Count consecutive check-in days ending at today or yesterday."""
    result = await db.execute(
        select(distinct(CheckIn.checkin_date))
        .where(CheckIn.user_id == user_id)
        .order_by(CheckIn.checkin_date.desc())
        .limit(400)
    )
    dates = [row[0] for row in result.all()]
    if not dates:
        return 0

    streak = 0
    expected = _today()
    for d in dates:
        if d == expected:
            streak += 1
            expected -= timedelta(days=1)
        elif d < expected:
            break
    return streak


async def compute_longest_streak(user_id: int, db: AsyncSession) -> int:
    result = await db.execute(
        select(distinct(CheckIn.checkin_date))
        .where(CheckIn.user_id == user_id)
        .order_by(CheckIn.checkin_date)
    )
    dates = sorted(set(row[0] for row in result.all()))
    if not dates:
        return 0

    longest = 1
    current = 1
    for i in range(1, len(dates)):
        if (dates[i] - dates[i - 1]).days == 1:
            current += 1
            longest = max(longest, current)
        else:
            current = 1
    return max(longest, current)


def compute_badges(total_checkins: int, streak: int, total_writings: int, avg_score: float) -> list[str]:
    badges = []
    if total_checkins >= 1:
        badges.append("初来乍到")
    if total_checkins >= 7:
        badges.append("坚持一周")
    if total_checkins >= 30:
        badges.append("月度之星")
    if total_checkins >= 100:
        badges.append("百日达人")
    if total_checkins >= 200:
        badges.append("诗仙在世")
    if streak >= 3:
        badges.append("连签三天")
    if streak >= 7:
        badges.append("连签一周")
    if streak >= 30:
        badges.append("连签一月")
    if total_writings >= 1:
        badges.append("小诗人")
    if total_writings >= 5:
        badges.append("创作达人")
    if avg_score >= 80:
        badges.append("高分选手")
    if avg_score >= 90:
        badges.append("文采飞扬")
    return badges
