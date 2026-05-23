# 古诗小达人 — Poetry Learning App

## Quick Start

```bash
# Backend
cd backend && pip install -r requirements.txt && PYTHONPATH=. python data/seed.py && PYTHONPATH=. python run.py
# Runs on http://localhost:8001 (avoid port 8000 which may have zombie processes on Windows)

# Frontend
cd frontend && npm install && npm run dev
# Runs on http://localhost:3000 (proxies /api to backend)
```

## Architecture
- Backend: Python FastAPI + SQLite + DeepSeek API (via Anthropic SDK)
- Frontend: React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion
- Mobile-first H5 design, max-width 430px, warm Chinese aesthetic

## Key Files
- `backend/app/services/ai_service.py` — DeepSeek AI integration for poem analysis & writing scoring
- `backend/app/services/checkin_service.py` — Streak algorithm & badge logic
- `backend/data/poems.json` — 95 poems master data (target: 155)
- `backend/app/prompts/analysis_prompt.py` — AI system prompt for child-friendly poem analysis
- `backend/app/prompts/scoring_prompt.py` — AI system prompt for kids' writing scoring
- `frontend/src/pages/Analysis.tsx` — Most complex page: poem display + AI analysis + check-in
- `frontend/src/pages/Writing.tsx` — Imitation writing + AI scoring UI

## Environment Variables (already set system-wide)
- ANTHROPIC_BASE_URL / ANTHROPIC_AUTH_TOKEN / ANTHROPIC_MODEL
