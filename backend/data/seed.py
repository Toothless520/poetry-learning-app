import json
import asyncio
from pathlib import Path

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.database import async_session, init_db, engine
from app.models.poem import Poem

DATA_FILE = Path(__file__).parent / "poems.json"


async def seed():
    print("Initializing database...")
    await init_db()
    print("Database tables created.")

    with open(DATA_FILE, "r", encoding="utf-8") as f:
        poems = json.load(f)

    async with async_session() as session:
        for p in poems:
            existing = await session.execute(
                select(Poem).where(Poem.id == p["id"])
            )
            if existing.scalar_one_or_none():
                continue
            poem = Poem(
                id=p["id"],
                title=p["title"],
                author=p["author"],
                dynasty=p["dynasty"],
                content=p["content"],
                annotation=p.get("annotation", ""),
                difficulty=p.get("difficulty", 1),
                category=p.get("category", ""),
                source_book=p.get("source_book", ""),
            )
            session.add(poem)
        await session.commit()

    result = await session.execute(select(Poem))
    count = len(result.scalars().all())
    print(f"Seeded {count} poems into database.")


if __name__ == "__main__":
    asyncio.run(seed())
