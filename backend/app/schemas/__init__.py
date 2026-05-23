from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import date, datetime


# ----- Poem -----
class PoemSummary(BaseModel):
    id: int
    title: str
    author: str
    dynasty: str
    difficulty: int
    category: str
    content_preview: str = ""

    model_config = {"from_attributes": True}


class PoemDetail(BaseModel):
    id: int
    title: str
    author: str
    dynasty: str
    content: str
    annotation: str
    difficulty: int
    category: str
    source_book: str

    model_config = {"from_attributes": True}


class PoemListResponse(BaseModel):
    items: List[PoemSummary]
    total: int
    page: int
    pages: int


# ----- Analysis -----
class AnalysisRequest(BaseModel):
    poem_id: int
    refresh: bool = False


class LineAnalysis(BaseModel):
    line: str
    pinyin: str = ""
    interpretation: str
    visual_cue: str = ""


class KeyWord(BaseModel):
    word: str
    pinyin: str = ""
    explanation: str
    example: str = ""


class FunFact(BaseModel):
    title: str
    content: str


class AnalysisResponse(BaseModel):
    poem_id: int
    title: str
    author: str
    dynasty: str
    content: str
    line_by_line: List[LineAnalysis] = []
    key_words: List[KeyWord] = []
    fun_facts: List[FunFact] = []
    modern_connection: str = ""


# ----- Writing / Scoring -----
class ScoreWritingRequest(BaseModel):
    poem_id: int
    user_content: str


class ScoreWritingResponse(BaseModel):
    score: int
    feedback: str
    good_points: List[str] = []
    suggestions: List[str] = []
    improved_version: str = ""


# ----- Auth -----
class AuthRegisterRequest(BaseModel):
    username: str = Field(min_length=2, max_length=20)
    password: str = Field(min_length=4, max_length=50)
    role: str = "child"
    grade: int = 1


class AuthLoginRequest(BaseModel):
    username: str
    password: str


class AuthResponse(BaseModel):
    user_id: int
    username: str
    token: str


# ----- CheckIn -----
class CheckInRequest(BaseModel):
    user_id: int
    poem_id: int


class CheckInResponse(BaseModel):
    streak: int
    total: int
    today_checked: bool


# ----- User Stats -----
class UserStatsResponse(BaseModel):
    total_checkins: int
    current_streak: int
    longest_streak: int
    total_writings: int
    avg_score: float
    badges: List[str]
    monthly_data: List[dict] = []


class UserCheckInData(BaseModel):
    date: date
    poem_title: str
    status: str


class UserWritingData(BaseModel):
    id: int
    poem_title: str
    score: int
    created_at: datetime
