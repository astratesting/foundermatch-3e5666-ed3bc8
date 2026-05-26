# FounderMatch

FounderMatch is a lean MVP for real-time co-founder matching. It includes a Next.js 14 frontend, Clerk-authenticated dashboard, FastAPI backend, compatibility scoring, swipe-style matching data, and message APIs.

## Stack

- Frontend: Next.js 14, TypeScript, Tailwind CSS, Clerk, Supabase client, Framer Motion
- Backend: FastAPI, Pydantic, JWT auth, in-memory MVP data store
- Deploy target: Vercel for frontend, Vercel-compatible Python API or any ASGI host for backend

## Features

- Email/password signup and login through Clerk UI on frontend
- Backend `/auth/register`, `/auth/login`, and `/auth/me` for API auth demos
- Profile model with skills, personality type, location, goals, and desired co-founder skills
- Compatibility scoring from skill complementarity, personality difference, location, and goal overlap
- Swipe endpoints for liked, passed, and matched statuses
- Dashboard with match queue, current profile, matches, and message previews
- Message create/list APIs ready for Socket.io or WebSocket integration in later rounds

## Local setup

```bash
cp .env.example .env
cd frontend
npm install
npm run dev
```

In another terminal:

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

Frontend runs on `http://localhost:3000`. Backend runs on `http://localhost:8000`.

## Docker

```bash
docker compose up --build
```

## Backend API

- `GET /health`
- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`
- `GET /api/profiles`
- `PUT /api/profiles/me`
- `GET /api/matches/recommendations`
- `POST /api/matches`
- `POST /api/matches/swipe`
- `GET /api/matches`
- `POST /api/messages`
- `GET /api/messages`

Authenticated backend requests use `Authorization: Bearer <access_token>` from `/auth/register` or `/auth/login`.

## Database schema target

```sql
users(id, email, hashed_password, profile_data, created_at)
matches(id, user1_id, user2_id, compatibility_score, status, created_at)
messages(id, sender_id, receiver_id, content, timestamp)
```

This MVP uses an in-memory store so demo setup stays fast. Supabase credentials are included for frontend integration and can replace the backend store with Postgres in next iteration.
