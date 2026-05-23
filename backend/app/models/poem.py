from datetime import datetime, date
from sqlalchemy import Column, Integer, String, Text, DateTime, Date, ForeignKey, UniqueConstraint, func
from sqlalchemy.orm import relationship

from app.database import Base


class Poem(Base):
    __tablename__ = "poems"

    id = Column(Integer, primary_key=True, autoincrement=True)
    title = Column(String(100), nullable=False, index=True)
    author = Column(String(50), nullable=False, index=True)
    dynasty = Column(String(20), nullable=False)
    content = Column(Text, nullable=False)
    annotation = Column(Text, default="")
    difficulty = Column(Integer, default=1)
    category = Column(String(30), default="")
    source_book = Column(String(20), default="")
    created_at = Column(DateTime, default=func.now())


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, autoincrement=True)
    username = Column(String(50), unique=True, nullable=False)
    password_hash = Column(String(128), nullable=False)
    role = Column(String(10), default="child")
    avatar = Column(String(10), default="smiley")
    grade = Column(Integer, default=1)
    created_at = Column(DateTime, default=func.now())


class CheckIn(Base):
    __tablename__ = "checkins"

    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    poem_id = Column(Integer, ForeignKey("poems.id"), nullable=False)
    checkin_date = Column(Date, nullable=False)
    status = Column(String(20), default="completed")
    created_at = Column(DateTime, default=func.now())

    __table_args__ = (
        UniqueConstraint("user_id", "poem_id", "checkin_date", name="uq_user_poem_date"),
    )


class Writing(Base):
    __tablename__ = "writings"

    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    poem_id = Column(Integer, ForeignKey("poems.id"), nullable=False)
    user_content = Column(Text, nullable=False)
    ai_score = Column(Integer, default=0)
    ai_feedback = Column(Text, default="")
    created_at = Column(DateTime, default=func.now())
